import nodemailer from "nodemailer";

export type BookingNotification = {
  fullName: string;
  phone: string;
  email: string;
  arrivalFrom: string;
  expectedArrivalTime: string;
  preferredContact: string;
  roomName: string;
  checkin: string;
  checkout: string;
  nights: number;
  guests: number;
  pricePerNight: string;
  estimatedTotal: string;
  breakfastIncluded: boolean;
  transferNeeded: string;
  additionalInformation: string;
  locale: string;
};

type DeliveryChannel = "telegram" | "gmail";
type NotificationSender = (notification: BookingNotification) => Promise<void>;

type DeliveryOptions = {
  sendTelegram?: NotificationSender;
  sendGmail?: NotificationSender;
  logFailure?: (channel: DeliveryChannel, reason: string) => void;
};

export type BookingDeliveryResult = {
  telegramDelivered: boolean;
  gmailDelivered: boolean;
  delivered: boolean;
  partial: boolean;
};

class BookingDeliveryError extends Error {
  channel: DeliveryChannel;
  reason: string;

  constructor(channel: DeliveryChannel, reason: string) {
    super(`${channel}:${reason}`);
    this.name = "BookingDeliveryError";
    this.channel = channel;
    this.reason = reason;
  }
}

const contactLabels: Record<string, string> = {
  whatsapp: "WhatsApp",
  telegram: "Telegram",
  phone: "Phone",
  email: "Email",
};

function transferLabel(value: string) {
  if (value === "yes") return "Ha";
  if (value === "no") return "Yo‘q";
  return "Ko‘rsatilmagan";
}

function emailTransferLabel(value: string) {
  if (value === "yes") return "Yes — requested; confirmation pending";
  if (value === "no") return "No";
  return "Not specified";
}

function escapeHtml(value: string | number) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeFailureReason(error: unknown) {
  return error instanceof BookingDeliveryError ? error.reason : "unexpected-error";
}

export function buildTelegramMessage(notification: BookingNotification) {
  return [
    "🏨 YANGI BRON SO‘ROVI",
    "FRIDAY OLD CITY HOTEL",
    "",
    "👤 Mehmon:",
    notification.fullName,
    "",
    "📞 Telefon:",
    notification.phone,
    "",
    "📧 Email:",
    notification.email || "—",
    "",
    "🌍 Qayerdan:",
    notification.arrivalFrom,
    "",
    "🕒 Taxminiy kelish:",
    notification.expectedArrivalTime,
    "",
    "💬 Aloqa:",
    contactLabels[notification.preferredContact] ?? notification.preferredContact,
    "",
    "🛏 Xona:",
    notification.roomName,
    "",
    "📅 Check-in:",
    notification.checkin,
    "",
    "📅 Check-out:",
    notification.checkout,
    "",
    "🌙 Kechalar:",
    String(notification.nights),
    "",
    "👥 Mehmonlar:",
    String(notification.guests),
    "",
    "💰 Narx / kecha:",
    notification.pricePerNight,
    "",
    "💵 Taxminiy jami:",
    notification.estimatedTotal,
    "",
    "🍳 Nonushta:",
    notification.breakfastIncluded ? "Narxga kiritilgan" : "—",
    "",
    "🚗 Transfer:",
    transferLabel(notification.transferNeeded),
    "",
    "📝 Qo‘shimcha:",
    notification.additionalInformation || "—",
    "",
    "🌐 Sayt tili:",
    notification.locale.toUpperCase(),
    "",
    "⚠️ Bu faqat bron so‘rovi. Bron hali tasdiqlanmagan.",
  ].join("\n");
}

export function buildEmailText(notification: BookingNotification) {
  return [
    "FRIDAY OLD CITY HOTEL — NEW BOOKING REQUEST",
    "",
    `Guest full name: ${notification.fullName}`,
    `Phone: ${notification.phone}`,
    `Email: ${notification.email || "—"}`,
    `Country / City of arrival: ${notification.arrivalFrom}`,
    `Expected arrival time: ${notification.expectedArrivalTime}`,
    `Preferred contact method: ${contactLabels[notification.preferredContact] ?? notification.preferredContact}`,
    "",
    `Selected room: ${notification.roomName}`,
    `Check-in: ${notification.checkin}`,
    `Check-out: ${notification.checkout}`,
    `Number of nights: ${notification.nights}`,
    `Guests: ${notification.guests}`,
    "",
    `Price per night: ${notification.pricePerNight}`,
    `Estimated total: ${notification.estimatedTotal}`,
    `Breakfast included: ${notification.breakfastIncluded ? "Yes" : "No"}`,
    `Transfer request: ${emailTransferLabel(notification.transferNeeded)}`,
    "",
    "Additional information / requests:",
    notification.additionalInformation || "—",
    "",
    `Website language: ${notification.locale.toUpperCase()}`,
    "",
    "This is a booking request only. Availability has not yet been confirmed.",
  ].join("\n");
}

export function buildEmailHtml(notification: BookingNotification) {
  const rows: Array<[string, string | number]> = [
    ["Guest full name", notification.fullName],
    ["Phone", notification.phone],
    ["Email", notification.email || "—"],
    ["Country / City of arrival", notification.arrivalFrom],
    ["Expected arrival time", notification.expectedArrivalTime],
    ["Preferred contact method", contactLabels[notification.preferredContact] ?? notification.preferredContact],
    ["Selected room", notification.roomName],
    ["Check-in", notification.checkin],
    ["Check-out", notification.checkout],
    ["Number of nights", notification.nights],
    ["Guests", notification.guests],
    ["Price per night", notification.pricePerNight],
    ["Estimated total", notification.estimatedTotal],
    ["Breakfast included", notification.breakfastIncluded ? "Yes" : "No"],
    ["Transfer request", emailTransferLabel(notification.transferNeeded)],
    ["Website language", notification.locale.toUpperCase()],
  ];
  const tableRows = rows.map(([label, value]) => `<tr><td style="padding:10px 14px;border-bottom:1px solid #e8e0d1;color:#6b655c;font-size:13px;vertical-align:top;width:38%">${escapeHtml(label)}</td><td style="padding:10px 14px;border-bottom:1px solid #e8e0d1;color:#073d37;font-size:14px;font-weight:600;vertical-align:top">${escapeHtml(value)}</td></tr>`).join("");
  const notes = escapeHtml(notification.additionalInformation || "—").replaceAll("\n", "<br>");

  return `<!doctype html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,sans-serif;color:#151515"><div style="max-width:680px;margin:0 auto;padding:28px 16px"><div style="background:#073d37;padding:24px 28px"><div style="color:#dab56c;font-size:12px;letter-spacing:2px;text-transform:uppercase">Friday Old City Hotel</div><h1 style="margin:8px 0 0;color:#fafaf7;font-family:Georgia,serif;font-size:28px;font-weight:500">New Booking Request</h1></div><div style="background:#fafaf7;padding:22px"><table role="presentation" style="width:100%;border-collapse:collapse;border:1px solid #e8e0d1">${tableRows}</table><div style="margin-top:22px;border-left:3px solid #dab56c;background:#f6f1e7;padding:16px 18px"><div style="color:#6b655c;font-size:12px;letter-spacing:1px;text-transform:uppercase">Additional information / requests</div><div style="margin-top:8px;color:#073d37;font-size:14px;line-height:1.6">${notes}</div></div><div style="margin-top:22px;border:1px solid #dab56c;padding:14px 16px;color:#073d37;font-size:13px;line-height:1.5"><strong>This is a booking request only.</strong> Availability has not yet been confirmed.</div></div></div></body></html>`;
}

export async function sendTelegramBooking(notification: BookingNotification) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) throw new BookingDeliveryError("telegram", "not-configured");

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: buildTelegramMessage(notification) }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!response.ok) throw new BookingDeliveryError("telegram", "provider-rejected");
  } catch (error) {
    if (error instanceof BookingDeliveryError) throw error;
    throw new BookingDeliveryError("telegram", "network-failure");
  }
}

export async function sendGmailBooking(notification: BookingNotification) {
  const user = process.env.GMAIL_USER?.trim();
  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const receiver = process.env.BOOKING_RECEIVER_EMAIL?.trim();
  if (!user || !password || !receiver) throw new BookingDeliveryError("gmail", "not-configured");

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass: password },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    await transporter.sendMail({
      from: `"Friday Old City Hotel" <${user}>`,
      to: receiver,
      replyTo: notification.email || undefined,
      subject: "Friday Old City Hotel — New Booking Request",
      text: buildEmailText(notification),
      html: buildEmailHtml(notification),
    });
  } catch {
    throw new BookingDeliveryError("gmail", "smtp-failure");
  }
}

export async function deliverBookingNotifications(notification: BookingNotification, options: DeliveryOptions = {}): Promise<BookingDeliveryResult> {
  const telegramSender = options.sendTelegram ?? sendTelegramBooking;
  const gmailSender = options.sendGmail ?? sendGmailBooking;
  const logFailure = options.logFailure ?? ((channel: DeliveryChannel, reason: string) => console.error(`[booking-request] ${channel} delivery failed (${reason})`));
  const [telegram, gmail] = await Promise.allSettled([telegramSender(notification), gmailSender(notification)]);

  if (telegram.status === "rejected") logFailure("telegram", safeFailureReason(telegram.reason));
  if (gmail.status === "rejected") logFailure("gmail", safeFailureReason(gmail.reason));

  const telegramDelivered = telegram.status === "fulfilled";
  const gmailDelivered = gmail.status === "fulfilled";
  return {
    telegramDelivered,
    gmailDelivered,
    delivered: telegramDelivered || gmailDelivered,
    partial: telegramDelivered !== gmailDelivered,
  };
}
