import type { Locale } from "@/i18n/config";

export type BookingSearch = {
  checkin: string;
  checkout: string;
  guests: number;
  rooms: number;
  nights: number;
};

type SearchValue = string | string[] | undefined;

export type BookingSearchParams = Record<string, SearchValue>;

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function singleValue(value: SearchValue) {
  return typeof value === "string" ? value : undefined;
}

function parseCalendarDate(value: string) {
  if (!datePattern.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

export function parseBookingSearch(params: BookingSearchParams): BookingSearch | null {
  const checkin = singleValue(params.checkin);
  const checkout = singleValue(params.checkout);
  const guests = Number(singleValue(params.guests));
  const rooms = Number(singleValue(params.rooms));

  if (!checkin || !checkout || !Number.isInteger(guests) || !Number.isInteger(rooms)) return null;

  const checkinDate = parseCalendarDate(checkin);
  const checkoutDate = parseCalendarDate(checkout);
  if (!checkinDate || !checkoutDate || checkoutDate <= checkinDate) return null;
  if (guests < 1 || guests > 4 || rooms < 1 || rooms > 3) return null;

  const nights = Math.round((checkoutDate.getTime() - checkinDate.getTime()) / 86_400_000);
  return { checkin, checkout, guests, rooms, nights };
}

export function buildBookingQuery(search: BookingSearch) {
  return new URLSearchParams({
    checkin: search.checkin,
    checkout: search.checkout,
    guests: String(search.guests),
    rooms: String(search.rooms),
  }).toString();
}

export function requiredCapacityPerRoom(search: BookingSearch) {
  return Math.ceil(search.guests / search.rooms);
}

export function formatBookingDate(value: string, locale: Locale) {
  const date = parseCalendarDate(value);
  if (!date) return value;

  const language = { en: "en-US", ru: "ru-RU", uz: "uz-UZ" }[locale];
  return new Intl.DateTimeFormat(language, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
