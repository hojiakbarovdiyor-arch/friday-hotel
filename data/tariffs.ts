import type { Locale } from "@/i18n/config";

export const nightlyRates = {
  smallDouble: 800_000,
  standardDouble: 950_000,
  standardTwin: 950_000,
  deluxeDouble: 1_100_000,
  deluxeTwin: 1_100_000,
  luxeTwin: 1_200_000,
  tripleOnRequest: 1_250_000,
} as const;

export type TariffKey = keyof typeof nightlyRates;

export function formatNightlyRate(amount: number, locale: Locale) {
  const separators = amount.toLocaleString("en-US");
  const value = locale === "en" ? separators : separators.replaceAll(",", " ");
  const unit = { en: "night", uz: "kecha", ru: "ночь" }[locale];
  return `${value} UZS / ${unit}`;
}

export function getNightlyRate(tariffKey: TariffKey, locale: Locale) {
  return formatNightlyRate(nightlyRates[tariffKey], locale);
}

export function formatStayTotal(amount: number, nights: number, locale: Locale) {
  const separators = amount.toLocaleString("en-US");
  const value = locale === "en" ? separators : separators.replaceAll(",", " ");

  if (locale === "uz") return `${nights} kecha uchun: ${value} UZS`;
  if (locale === "ru") {
    const mod10 = nights % 10;
    const mod100 = nights % 100;
    const unit = mod10 === 1 && mod100 !== 11 ? "ночь" : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? "ночи" : "ночей";
    return `За ${nights} ${unit}: ${value} UZS`;
  }

  return `${nights} ${nights === 1 ? "night" : "nights"} total: ${value} UZS`;
}

export function getStayTotal(tariffKey: TariffKey, nights: number, rooms: number, locale: Locale) {
  return formatStayTotal(nightlyRates[tariffKey] * nights * rooms, nights, locale);
}
