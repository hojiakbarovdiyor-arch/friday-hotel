import type { Locale } from "@/i18n/config";

export const nightlyRates = {
  standardSingle: 800_000,
  standardDouble: 950_000,
  deluxeSingle: 950_000,
  deluxeDouble: 1_100_000,
  luxSingle: 1_050_000,
  luxDouble: 1_200_000,
  tripleOnRequest: 1_250_000,
} as const;

export type TariffKey = keyof typeof nightlyRates;

export const tariffGroups = [
  {
    key: "standard",
    rates: [
      { occupancy: "single", tariffKey: "standardSingle" },
      { occupancy: "double", tariffKey: "standardDouble" },
    ],
  },
  {
    key: "deluxe",
    rates: [
      { occupancy: "single", tariffKey: "deluxeSingle" },
      { occupancy: "double", tariffKey: "deluxeDouble" },
    ],
  },
  {
    key: "lux",
    rates: [
      { occupancy: "single", tariffKey: "luxSingle" },
      { occupancy: "double", tariffKey: "luxDouble" },
    ],
  },
] as const;

export function formatNightlyRate(amount: number, locale: Locale) {
  const separators = amount.toLocaleString("en-US");
  const value = locale === "en" ? separators : separators.replaceAll(",", " ");
  const unit = { en: "night", uz: "kecha", ru: "ночь" }[locale];

  return `${value} UZS / ${unit}`;
}

export function getNightlyRate(tariffKey: TariffKey, locale: Locale) {
  return formatNightlyRate(nightlyRates[tariffKey], locale);
}
