import { ExternalLink, MapPin } from "lucide-react";
import { hotelMapsEmbedUrl, hotelMapsUrl } from "@/data/hotel-location";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

export function FooterMap({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);

  return (
    <section className="grid gap-8 border-b border-white/12 pb-14 md:grid-cols-[0.72fr_1.28fr] md:items-stretch lg:gap-12 lg:pb-16">
      <div className="flex flex-col justify-center md:py-5">
        <p className="footer-heading">{dictionary.nav.location}</p>
        <h2 className="mt-5 max-w-md font-serif text-3xl leading-tight text-[#FAFAF7] sm:text-4xl">
          {dictionary.common.brand}
        </h2>
        <address className="mt-5 flex max-w-sm gap-3 whitespace-pre-line not-italic text-sm leading-7 text-white/65">
          <MapPin className="mt-1 shrink-0 text-[#DAB56C]" size={17} strokeWidth={1.5} />
          {dictionary.common.addressFull}
        </address>
        <a
          href={hotelMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex min-h-12 w-fit items-center justify-center gap-3 border border-[#DAB56C]/70 px-5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E8CC91] transition-colors hover:border-[#E8CC91] hover:bg-[#DAB56C] hover:text-[#073D37]"
        >
          {dictionary.common.openGoogleMaps}
          <ExternalLink size={14} strokeWidth={1.6} />
        </a>
      </div>

      <div className="relative min-h-[280px] overflow-hidden border border-white/15 bg-[#052f2b] sm:min-h-[330px] md:min-h-[350px]">
        <iframe
          src={hotelMapsEmbedUrl}
          title={dictionary.common.mapTitle}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
