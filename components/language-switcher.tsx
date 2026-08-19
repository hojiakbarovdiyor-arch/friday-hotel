"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n";
import { locales, switchLocalePath, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ locale, mobile = false }: { locale: Locale; mobile?: boolean }) {
  const pathname = usePathname();
  const dictionary = getDictionary(locale);

  return (
    <div
      className={mobile ? "flex items-center gap-1 border-y border-white/10 py-4" : "hidden items-center border border-white/20 xl:flex"}
      aria-label={dictionary.a11y.language}
    >
      {locales.map((item) => (
        <Link
          key={item}
          href={switchLocalePath(pathname, item)}
          hrefLang={item}
          lang={item}
          aria-current={item === locale ? "page" : undefined}
          className={`${mobile ? "min-w-14 px-4 py-3" : "px-3 py-2.5"} text-center text-[9px] font-bold uppercase tracking-[0.16em] transition-colors ${
            item === locale ? "bg-[#DAB56C] text-[#073D37]" : "text-white/65 hover:text-[#E8CC91]"
          }`}
        >
          {item.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
