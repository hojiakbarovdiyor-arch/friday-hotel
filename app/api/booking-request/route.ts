import { createHash } from "node:crypto";
import { tripleOccupancyKey, type BookingRequestPayload } from "@/data/booking-request";
import { rooms } from "@/data/rooms";
import { nightlyRates } from "@/data/tariffs";
import { isLocale } from "@/i18n/config";
import { deliverBookingNotifications, type BookingNotification } from "@/lib/booking-notifications";
import { bookingStorageFailureReason, bookingStorageMode, saveBookingRequest } from "@/lib/booking-store";

export const runtime = "nodejs";

const recentIps = new Map<string, number>();
const recentRequests = new Map<string, number>();
const phonePattern = /^\+?[0-9][0-9\s().-]{6,24}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;
const contactMethods = new Set(["whatsapp", "telegram", "phone", "email"]);
const transferChoices = new Set(["", "yes", "no"]);

function clean(value: unknown, max = 240) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function integer(value: unknown, fallback = 0) {
  const parsed = Number(value);
  return Number.isInteger(parsed) ? parsed : fallback;
}

function calendarDate(value: string) {
  if (!datePattern.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? date : null;
}

function formatAmount(amount: number) {
  return `${amount.toLocaleString("en-US").replaceAll(",", " ")} UZS`;
}

function sanitizePayload(input: Record<string, unknown>): BookingRequestPayload {
  const locale = clean(input.locale, 2);
  return {
    locale: isLocale(locale) ? locale : "en",
    fullName: clean(input.fullName, 100),
    phone: clean(input.phone, 32),
    email: clean(input.email, 160),
    arrivalFrom: clean(input.arrivalFrom, 160),
    expectedArrivalTime: clean(input.expectedArrivalTime, 5),
    preferredContact: clean(input.preferredContact, 20),
    guests: integer(input.guests),
    selectedRoomKey: clean(input.selectedRoomKey, 60),
    checkin: clean(input.checkin, 10),
    checkout: clean(input.checkout, 10),
    rooms: integer(input.rooms),
    transferNeeded: clean(input.transferNeeded, 8),
    additionalInformation: clean(input.additionalInformation, 2000),
    consent: input.consent === true,
    website: clean(input.website, 100),
  };
}

function validate(payload: BookingRequestPayload) {
  if (!payload.fullName || !payload.phone || !payload.arrivalFrom || !payload.expectedArrivalTime || !payload.preferredContact || !payload.selectedRoomKey || !payload.checkin || !payload.checkout || !payload.consent) return "REQUIRED";

  const digits = payload.phone.replace(/\D/g, "");
  if (!phonePattern.test(payload.phone) || digits.length < 7 || digits.length > 15) return "PHONE";
  if (payload.email && !emailPattern.test(payload.email)) return "EMAIL";
  if (!timePattern.test(payload.expectedArrivalTime)) return "REQUIRED";
  if (!contactMethods.has(payload.preferredContact) || !transferChoices.has(payload.transferNeeded)) return "INVALID";
  if (payload.guests < 1 || payload.guests > 12 || payload.rooms < 1 || payload.rooms > 6) return "GUESTS";

  const checkin = calendarDate(payload.checkin);
  const checkout = calendarDate(payload.checkout);
  const today = new Date();
  const todayUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  if (!checkin || !checkout || checkout <= checkin || checkin.getTime() < todayUtc) return "DATES";

  const permanentRoom = rooms.find((room) => room.slug === payload.selectedRoomKey);
  const requiredCapacity = Math.ceil(payload.guests / payload.rooms);
  if (payload.selectedRoomKey === tripleOccupancyKey) {
    if (requiredCapacity !== 3) return "CAPACITY";
  } else if (!permanentRoom || permanentRoom.maxGuests < requiredCapacity) {
    return "CAPACITY";
  }

  return null;
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 30_000) return Response.json({ ok: false, code: "TOO_LARGE" }, { status: 413 });

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return Response.json({ ok: false, code: "INVALID" }, { status: 400 });
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) return Response.json({ ok: false, code: "INVALID" }, { status: 400 });

  const payload = sanitizePayload(input as Record<string, unknown>);
  if (payload.website) return Response.json({ ok: true });
  const validationError = validate(payload);
  if (validationError) return Response.json({ ok: false, code: validationError }, { status: 400 });

  const now = Date.now();
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "local";
  if (now - (recentIps.get(ip) ?? 0) < 10_000) return Response.json({ ok: false, code: "RATE_LIMIT" }, { status: 429 });

  const fingerprint = createHash("sha256").update(`${payload.fullName}|${payload.phone}|${payload.checkin}|${payload.checkout}|${payload.selectedRoomKey}`).digest("hex");
  if (now - (recentRequests.get(fingerprint) ?? 0) < 300_000) return Response.json({ ok: false, code: "DUPLICATE" }, { status: 429 });

  recentIps.set(ip, now);

  const room = rooms.find((item) => item.slug === payload.selectedRoomKey);
  const isTriple = payload.selectedRoomKey === tripleOccupancyKey;
  const roomName = isTriple ? "Triple occupancy on request" : room?.name ?? "—";
  const rate = isTriple ? nightlyRates.tripleOnRequest : room ? nightlyRates[room.tariffKey] : 0;
  const checkin = calendarDate(payload.checkin)!;
  const checkout = calendarDate(payload.checkout)!;
  const nights = Math.round((checkout.getTime() - checkin.getTime()) / 86_400_000);
  const total = rate * nights * payload.rooms;
  const storedBooking = {
    name: payload.fullName,
    phone: payload.phone,
    email: payload.email,
    arrivalLocation: payload.arrivalFrom,
    arrivalTime: payload.expectedArrivalTime,
    contactMethod: payload.preferredContact,
    room: `${roomName}${isTriple ? " (on request; not permanent inventory)" : ""}`,
    checkIn: payload.checkin,
    checkOut: payload.checkout,
    nights,
    guests: payload.guests,
    pricePerNight: rate,
    estimatedTotal: total,
    breakfastIncluded: true,
    transfer: payload.transferNeeded,
    notes: payload.additionalInformation,
    language: payload.locale,
  };
  const notification: BookingNotification = {
    fullName: payload.fullName,
    phone: payload.phone,
    email: payload.email,
    arrivalFrom: payload.arrivalFrom,
    expectedArrivalTime: payload.expectedArrivalTime,
    preferredContact: payload.preferredContact,
    roomName: `${roomName}${isTriple ? " (on request; not permanent inventory)" : ""}`,
    checkin: payload.checkin,
    checkout: payload.checkout,
    nights,
    guests: payload.guests,
    pricePerNight: formatAmount(rate),
    estimatedTotal: formatAmount(total),
    breakfastIncluded: true,
    transferNeeded: payload.transferNeeded,
    additionalInformation: payload.additionalInformation,
    locale: payload.locale,
  };

  const [stored, delivery] = await Promise.all([
    saveBookingRequest(storedBooking).then(() => true).catch((error: unknown) => {
      console.error(`[booking-request] storage save failed (${bookingStorageFailureReason(error)}; mode=${bookingStorageMode()})`);
      return false;
    }),
    deliverBookingNotifications(notification),
  ]);

  if (!stored && !delivery.delivered) {
    if (recentIps.get(ip) === now) recentIps.delete(ip);
    return Response.json({ ok: false, code: "DELIVERY" }, { status: 502 });
  }

  recentRequests.set(fingerprint, now);
  if (recentRequests.size > 500) {
    for (const [key, timestamp] of recentRequests) if (now - timestamp > 300_000) recentRequests.delete(key);
  }
  return Response.json({
    ok: true,
    partial: !stored || !delivery.gmailDelivered || !delivery.telegramDelivered,
    ...(process.env.NODE_ENV === "development" ? {
      diagnostics: {
        stored,
        storageMode: bookingStorageMode(),
        telegramDelivered: delivery.telegramDelivered,
        gmailDelivered: delivery.gmailDelivered,
      },
    } : {}),
  });
}
