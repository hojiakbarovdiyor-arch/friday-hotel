export const locales = ["uz", "ru", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "uz";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localePath(locale: Locale, path = "") {
  if (!path || path === "/") return `/${locale}`;
  if (path.startsWith("#")) return `/${locale}${path}`;
  return `/${locale}${path.startsWith("/") ? path : `/${path}`}`;
}

export function switchLocalePath(pathname: string, locale: Locale) {
  const segments = pathname.split("/");
  if (segments.length > 1 && isLocale(segments[1])) segments[1] = locale;
  else segments.splice(1, 0, locale);
  return segments.join("/") || `/${locale}`;
}

export function localeAlternates(locale: Locale, path = "") {
  return {
    canonical: localePath(locale, path),
    languages: {
      uz: localePath("uz", path),
      ru: localePath("ru", path),
      en: localePath("en", path),
      "x-default": localePath(defaultLocale, path),
    },
  };
}
