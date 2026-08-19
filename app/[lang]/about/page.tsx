import type { Metadata } from "next";
import { HeartHandshake, Landmark, MapPinned } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InteriorFooter } from "@/components/interior-footer";
import { InteriorHeader } from "@/components/interior-header";
import { InteriorHero } from "@/components/interior-hero";
import { getDictionary } from "@/i18n";
import { isLocale, localeAlternates, localePath } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params; if (!isLocale(lang)) return {};
  const page = getDictionary(lang).aboutPage; return { title: page.metaTitle, description: page.metaDescription, alternates: localeAlternates(lang, "/about") };
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params; if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang); const page = dictionary.aboutPage;
  const cardIcons = [MapPinned, Landmark, HeartHandshake];
  return (
    <main>
      <InteriorHeader locale={lang} />
      <InteriorHero eyebrow={page.eyebrow} title={page.title} description={page.heroText} image="https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=2400&q=88" />

      <section className="bg-[#F6F1E7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-24">
          <div className="relative">
            <div className="aspect-[4/5] bg-cover bg-center" role="img" aria-label={`${dictionary.common.tashkent} ${dictionary.common.placeholder}`} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1548018560-c7196548e84d?auto=format&fit=crop&w=1700&q=86')" }} />
            <div className="absolute -bottom-5 -right-1 bg-[#073D37] px-6 py-5 text-white sm:-right-6"><p className="font-serif text-xl">{dictionary.common.tashkent}</p><p className="mt-1 text-[8px] font-bold uppercase tracking-[0.22em] text-[#E8CC91]">{page.oldCity}</p></div>
          </div>
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]"><span className="h-px w-8 bg-[#DAB56C]" />Friday Old City Hotel</p>
            <h2 className="font-serif text-4xl leading-[1.08] text-[#073D37] sm:text-5xl lg:text-6xl">{page.placeTitle}</h2>
            <p className="mt-7 text-[15px] leading-8 text-[#151515]/64">{page.place1}</p>
            <p className="mt-5 text-[15px] leading-8 text-[#151515]/64">{page.place2}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="mx-auto max-w-3xl text-center"><p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]">{page.foundations}</p><h2 className="mt-5 font-serif text-4xl text-[#073D37] sm:text-5xl">{page.tradition}</h2></div>
          <div className="mt-14 grid border-l border-t border-[#073D37]/15 md:grid-cols-3">
            {page.cards.map(({ title, text }, index) => {
              const Icon = cardIcons[index]; return (
              <article key={title} className="min-h-80 border-b border-r border-[#073D37]/15 p-8 sm:p-10"><Icon size={28} strokeWidth={1.2} className="text-[#0D5B50]" /><h3 className="mt-12 font-serif text-3xl text-[#073D37]">{title}</h3><p className="mt-5 text-sm leading-7 text-[#151515]/60">{text}</p></article>
            )})}
          </div>
        </div>
      </section>

      <section className="restaurant-pattern relative bg-[#073D37] px-5 py-24 text-white sm:px-8 md:py-32 lg:px-12">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#E8CC91]">{page.philosophy}</p>
          <blockquote className="mt-7 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">{page.quote}</blockquote>
          <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-7 text-white/62">{page.philosophyText}</p>
          <Link href={localePath(lang, "/rooms")} className="mt-10 inline-flex min-h-14 items-center justify-center bg-[#DAB56C] px-8 text-[10px] font-bold uppercase tracking-[0.2em] text-[#073D37]">{dictionary.common.exploreRooms}</Link>
        </div>
      </section>
      <InteriorFooter locale={lang} />
    </main>
  );
}
