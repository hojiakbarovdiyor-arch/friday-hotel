import { Camera, Clock3, MessageCircle, Phone, Send } from "lucide-react";
import Link from "next/link";
import { FooterMap } from "@/components/footer-map";
import { HotelWordmark } from "@/components/interior-header";
import { getDictionary } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";

export function InteriorFooter({ locale, showLocationMap = true }: { locale: Locale; showLocationMap?: boolean }) {
  const dictionary = getDictionary(locale);
  const links = [
    [dictionary.nav.home, localePath(locale)], [dictionary.nav.rooms, localePath(locale, "/rooms")],
    [dictionary.nav.restaurant, localePath(locale, "/restaurant")], [dictionary.nav.amenities, localePath(locale, "/amenities")],
    [dictionary.nav.gallery, localePath(locale, "/gallery")], [dictionary.nav.about, localePath(locale, "/about")],
    [dictionary.nav.location, localePath(locale, "/location")], [dictionary.nav.contact, localePath(locale, "/contact")],
  ];
  return (
    <footer className="footer-pattern relative bg-[#073D37] px-5 pb-8 pt-20 text-white sm:px-8 lg:px-12">
      <div className="relative z-10 mx-auto max-w-[1240px]">
        {showLocationMap && <FooterMap locale={locale} />}
        <div className="grid gap-12 border-b border-white/12 py-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_1fr]">
          <div>
            <HotelWordmark />
            <p className="mt-7 max-w-sm text-sm leading-6 text-white/55">{dictionary.common.footerText}</p>
          </div>
          <div>
            <h3 className="footer-heading">{dictionary.common.explore}</h3>
            <nav className="mt-5 grid grid-cols-2 gap-3 text-sm text-white/60" aria-label={dictionary.a11y.footerNavigation}>
              {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          </div>
          <div>
            <h3 className="footer-heading">{dictionary.common.contact}</h3>
            <div className="mt-5 space-y-4 text-sm leading-6 text-white/60">
              <p className="flex items-center gap-3"><Phone className="shrink-0 text-[#DAB56C]" size={15} />{dictionary.common.phoneSoon}</p>
              <p className="flex items-center gap-3"><Clock3 className="shrink-0 text-[#DAB56C]" size={15} />{dictionary.common.open24}</p>
            </div>
            <div className="mt-6 flex gap-3">
              {[["Instagram", Camera], ["Telegram", Send], ["WhatsApp", MessageCircle]].map(([label, Icon]) => {
                const SocialIcon = Icon;
                return <a key={label as string} href="#" aria-label={label as string} className="grid size-10 place-items-center border border-white/20 text-white/70 transition-colors hover:border-[#DAB56C] hover:text-[#E8CC91]"><SocialIcon size={17} strokeWidth={1.5} /></a>;
              })}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 py-7 text-[9px] uppercase tracking-[0.18em] text-white/38 sm:flex-row sm:items-center sm:justify-between">
          <p>{dictionary.common.rights}</p>
          <p>{dictionary.common.tashkent}, {dictionary.common.uzbekistan}</p>
        </div>
      </div>
    </footer>
  );
}
