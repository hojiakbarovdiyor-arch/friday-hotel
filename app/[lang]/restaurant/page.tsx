import type { Metadata } from "next";
import { ArrowRight, Clock3, Coffee, Hotel, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InteriorFooter } from "@/components/interior-footer";
import { InteriorHeader } from "@/components/interior-header";
import { InteriorHero } from "@/components/interior-hero";
import { getDictionary } from "@/i18n";
import { isLocale, localeAlternates, localePath } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { lang } = await params; if (!isLocale(lang)) return {}; const page = getDictionary(lang).restaurant; return { title: page.metaTitle, description: page.metaDescription, alternates: localeAlternates(lang, "/restaurant") }; }

const diningImages = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=86",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=86",
];

export default async function RestaurantPage({ params }: Props) {
  const { lang } = await params; if (!isLocale(lang)) notFound(); const dictionary = getDictionary(lang); const page = dictionary.restaurant;
  return (
    <main>
      <InteriorHeader locale={lang} />
      <InteriorHero eyebrow={page.heroEyebrow} title="Friday Restaurant" description={page.heroDescription} image={diningImages[0]} />

      <section className="bg-[#F6F1E7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-24">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]"><span className="h-px w-8 bg-[#DAB56C]" />{page.sectionLabel}</p>
            <h2 className="font-serif text-4xl leading-[1.08] text-[#073D37] sm:text-5xl lg:text-6xl">{page.sectionTitle}</h2>
          </div>
          <div>
            <p className="max-w-2xl text-[15px] leading-8 text-[#151515]/64">{page.intro1}</p>
            <p className="mt-5 max-w-2xl text-[15px] leading-8 text-[#151515]/64">{page.intro2}</p>
          </div>
        </div>
      </section>

      <section className="restaurant-pattern relative bg-[#073D37] px-5 py-20 text-white sm:px-8 md:py-28 lg:px-12">
        <div className="relative z-10 mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-24">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#E8CC91]">{page.breakfastLabel}</p>
            <h2 className="mt-5 font-serif text-5xl sm:text-6xl">{page.breakfastTitle}</h2>
            <p className="mt-6 max-w-xl text-[15px] leading-7 text-white/65">{page.breakfastText}</p>
          </div>
          <div className="grid border border-[#DAB56C]/35 bg-[#073D37]/65 sm:grid-cols-2">
            <div className="flex min-h-48 flex-col justify-center p-7 sm:p-9">
              <Clock3 size={24} strokeWidth={1.25} className="text-[#DAB56C]" />
              <p className="mt-6 text-[9px] font-bold uppercase tracking-[0.22em] text-[#E8CC91]">{page.hours}</p>
              <p className="mt-2 font-serif text-3xl">07:00–10:30</p>
            </div>
            <div className="flex min-h-48 flex-col justify-center border-t border-[#DAB56C]/35 p-7 sm:border-l sm:border-t-0 sm:p-9">
              <Coffee size={24} strokeWidth={1.25} className="text-[#DAB56C]" />
              <p className="mt-6 text-[9px] font-bold uppercase tracking-[0.22em] text-[#E8CC91]">{page.service}</p>
              <p className="mt-2 font-serif text-3xl">{page.buffet}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]">{page.galleryLabel}</p>
            <h2 className="mt-4 font-serif text-4xl text-[#073D37] sm:text-5xl">{page.galleryTitle}</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-12">
            {diningImages.map((image, index) => (
              <div key={image} className={`${index === 0 ? "md:col-span-7" : "md:col-span-5"} min-h-[360px] overflow-hidden ${index === 2 ? "md:col-start-8" : ""}`}>
                <div className="h-full min-h-[360px] bg-cover bg-center transition-transform duration-700 hover:scale-[1.02]" role="img" aria-label={`Friday Restaurant ${dictionary.common.placeholder} ${index + 1}`} style={{ backgroundImage: `url('${image}')` }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F1E7] px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-9 border-y border-[#073D37]/15 py-12 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-20">
          <div className="flex items-center gap-5"><span className="grid size-14 shrink-0 place-items-center border border-[#DAB56C]"><Hotel size={23} strokeWidth={1.3} className="text-[#0D5B50]" /></span><div><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#0D5B50]">{page.guestsLabel}</p><p className="mt-2 font-serif text-2xl text-[#073D37]">{page.guestsTitle}</p></div></div>
          <p className="text-[15px] leading-7 text-[#151515]/62">{page.guestsText}</p>
        </div>
      </section>

      <section className="bg-[#073D37] px-5 py-20 text-center text-white sm:px-8 md:py-24 lg:px-12">
        <UtensilsCrossed size={25} strokeWidth={1.2} className="mx-auto text-[#DAB56C]" />
        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl sm:text-5xl">{page.cta}</h2>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={localePath(lang, "/rooms")} className="inline-flex min-h-14 items-center justify-center gap-2 bg-[#DAB56C] px-7 text-[10px] font-bold uppercase tracking-[0.2em] text-[#073D37]">{dictionary.common.exploreRooms} <ArrowRight size={14} /></Link>
          <Link href={localePath(lang, "/contact")} className="inline-flex min-h-14 items-center justify-center border border-white/35 px-7 text-[10px] font-bold uppercase tracking-[0.2em] text-white">{dictionary.common.contactHotel}</Link>
        </div>
      </section>
      <InteriorFooter locale={lang} />
    </main>
  );
}
