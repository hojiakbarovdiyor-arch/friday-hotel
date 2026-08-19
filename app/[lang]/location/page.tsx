import type { Metadata } from "next";
import { ExternalLink, MapPin } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InteriorFooter } from "@/components/interior-footer";
import { InteriorHeader } from "@/components/interior-header";
import { InteriorHero } from "@/components/interior-hero";
import { getDictionary } from "@/i18n";
import { isLocale, localeAlternates, localePath } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { lang } = await params; if (!isLocale(lang)) return {}; const page = getDictionary(lang).locationPage; return { title: page.metaTitle, description: page.metaDescription, alternates: localeAlternates(lang, "/location") }; }

const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Friday+Old+City+Hotel%2C+223+Sag%27bon+Street%2C+Olmazor+District%2C+Tashkent%2C+Uzbekistan";

export default async function LocationPage({ params }: Props) {
  const { lang } = await params; if (!isLocale(lang)) notFound(); const dictionary = getDictionary(lang); const page = dictionary.locationPage;
  return (
    <main>
      <InteriorHeader locale={lang} />
      <InteriorHero eyebrow={page.eyebrow} title={page.title} description={page.heroText} image="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=2400&q=88" />

      <section className="bg-[#F6F1E7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-stretch lg:gap-20">
          <div className="flex flex-col justify-center">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]"><span className="h-px w-8 bg-[#DAB56C]" />{page.find}</p>
            <h2 className="font-serif text-4xl leading-[1.08] text-[#073D37] sm:text-5xl">Friday Old City Hotel</h2>
            <address className="mt-7 whitespace-pre-line not-italic text-[15px] leading-8 text-[#151515]/64">{dictionary.common.addressFull}</address>
            <a href={mapsUrl} target="_blank" rel="noreferrer" className="mt-9 inline-flex min-h-14 w-fit items-center justify-center gap-3 bg-[#DAB56C] px-7 text-[10px] font-bold uppercase tracking-[0.2em] text-[#073D37]">{page.maps} <ExternalLink size={14} /></a>
          </div>
          <div className="map-placeholder relative flex min-h-[580px] items-center justify-center overflow-hidden bg-[#E8E2D6]">
            <div className="absolute inset-0 opacity-75" aria-hidden="true" />
            <div className="relative z-10 flex max-w-xs flex-col items-center bg-[#073D37] px-9 py-10 text-center text-white"><MapPin size={30} strokeWidth={1.2} className="text-[#DAB56C]" /><p className="mt-5 font-serif text-2xl">Friday Old City Hotel</p><p className="mt-3 text-[9px] leading-5 uppercase tracking-[0.16em] text-white/55">{page.mapPlaceholder}<br />{dictionary.common.addressShort}</p></div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF7] px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-8 border-y border-[#073D37]/15 py-12 md:grid-cols-2 md:items-center md:gap-20">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]">{page.arrival}</p><h2 className="mt-4 font-serif text-4xl text-[#073D37]">{page.arrivalTitle}</h2></div>
          <div><p className="text-[15px] leading-7 text-[#151515]/62">{page.arrivalText}</p><Link href={localePath(lang, "/contact")} className="text-link mt-7 w-fit">{dictionary.common.contactHotel}</Link></div>
        </div>
      </section>
      <InteriorFooter locale={lang} />
    </main>
  );
}
