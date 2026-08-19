"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { getDictionary } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";

export function HotelWordmark() {
  return (
    <span className="flex items-center gap-3">
      <span className="grid size-9 place-items-center border border-[#DAB56C]/70 text-[11px] font-semibold tracking-[0.16em] text-[#E8CC91]">
        F
      </span>
      <span className="hidden sm:block">
        <span className="block font-serif text-[17px] leading-none tracking-[0.04em] text-white">Friday</span>
        <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.3em] text-[#E8CC91]">Old City Hotel</span>
      </span>
    </span>
  );
}

export function InteriorHeader({ locale }: { locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const dictionary = getDictionary(locale);
  const links = [
    [dictionary.nav.home, localePath(locale)],
    [dictionary.nav.rooms, localePath(locale, "/rooms")],
    [dictionary.nav.restaurant, localePath(locale, "/restaurant")],
    [dictionary.nav.amenities, localePath(locale, "/amenities")],
    [dictionary.nav.gallery, localePath(locale, "/gallery")],
    [dictionary.nav.about, localePath(locale, "/about")],
    [dictionary.nav.location, localePath(locale, "/location")],
    [dictionary.nav.contact, localePath(locale, "/contact")],
  ];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#073D37] py-3">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href={localePath(locale)} aria-label={dictionary.a11y.hotelHome}><HotelWordmark /></Link>
          <nav className="hidden items-center gap-4 xl:flex" aria-label={dictionary.a11y.primaryNavigation}>
            {links.map(([label, href]) => (
              <Link key={label} href={href} className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/80 transition-colors hover:text-[#E8CC91]">
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitcher locale={locale} />
            <Link href={localePath(locale, "#booking")} className="hidden bg-[#DAB56C] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#073D37] transition-colors hover:bg-[#E8CC91] md:inline-flex">
              {dictionary.nav.bookNow}
            </Link>
            <button type="button" className="grid size-11 place-items-center border border-white/30 text-white xl:hidden" aria-label={menuOpen ? dictionary.a11y.closeNavigation : dictionary.a11y.openNavigation} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="fixed inset-0 z-40 flex bg-[#073D37] px-6 pb-10 pt-28 xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <nav className="flex w-full flex-col justify-center" aria-label={dictionary.a11y.mobileNavigation}>
              {links.map(([label, href], index) => (
                <motion.div key={label} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.035 }}>
                  <Link href={href} className="block border-b border-white/10 py-3 font-serif text-3xl text-white sm:text-4xl" onClick={() => setMenuOpen(false)}>{label}</Link>
                </motion.div>
              ))}
              <LanguageSwitcher locale={locale} mobile />
              <Link href={localePath(locale, "#booking")} className="mt-8 inline-flex w-full items-center justify-center bg-[#DAB56C] px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-[#073D37]" onClick={() => setMenuOpen(false)}>
                {dictionary.hero.bookStay}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
