import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InteriorFooter } from "@/components/interior-footer";
import { InteriorHeader } from "@/components/interior-header";
import { RoomsGrid } from "@/components/rooms-grid";
import { getLocalizedRooms } from "@/data/localized-rooms";
import { getNightlyRate, tariffGroups } from "@/data/tariffs";
import { getDictionary } from "@/i18n";
import { isLocale, localeAlternates, localePath } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { lang } = await params; if (!isLocale(lang)) return {}; const page = getDictionary(lang).roomsPage; return { title: page.metaTitle, description: page.metaDescription, alternates: localeAlternates(lang, "/rooms") }; }

export default async function RoomsPage({ params }: Props) {
  const { lang } = await params; if (!isLocale(lang)) notFound(); const dictionary = getDictionary(lang); const page = dictionary.roomsPage; const rooms = getLocalizedRooms(lang);
  return (
    <main>
      <InteriorHeader locale={lang} />
      <section className="rooms-hero relative flex min-h-[560px] items-end bg-[#073D37] px-5 pb-20 pt-32 text-white sm:px-8 md:min-h-[620px] md:pb-24 lg:px-12">
        <div className="absolute inset-0 bg-cover bg-center" role="img" aria-label={`${dictionary.common.room} ${dictionary.common.placeholder}`} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=2400&q=90')" }} />
        <div className="rooms-hero-overlay absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-[1240px]">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8CC91]"><span className="h-px w-8 bg-[#DAB56C]" />{page.eyebrow}</p>
          <h1 className="max-w-4xl font-serif text-5xl leading-none tracking-[-0.03em] sm:text-7xl lg:text-[88px]">{page.title}</h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-white/68 sm:text-base">{page.description}</p>
        </div>
      </section>

      <section className="bg-[#F6F1E7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-8 border-b border-[#073D37]/15 pb-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]">{page.collection}</p>
            <p className="mt-4 font-serif text-5xl text-[#073D37]">45</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#151515]/45">{dictionary.pricing.permanentRooms}</p>
          </div>
          <div>
            <h2 className="font-serif text-3xl leading-tight text-[#073D37] sm:text-4xl">{page.introTitle}</h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[#151515]/62">{page.introText}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid gap-8 border-b border-[#073D37]/15 pb-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]"><span className="h-px w-8 bg-[#DAB56C]" />{dictionary.pricing.eyebrow}</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight text-[#073D37] sm:text-5xl">{dictionary.pricing.title}</h2>
            </div>
            <p className="max-w-2xl text-[15px] leading-7 text-[#151515]/62 lg:pt-9">{dictionary.pricing.description}</p>
          </div>

          <div className="mt-10 grid border-l border-t border-[#073D37]/15 lg:grid-cols-3">
            {tariffGroups.map((group) => (
              <article key={group.key} className="border-b border-r border-[#073D37]/15 p-6 sm:p-8">
                <h3 className="font-serif text-2xl text-[#073D37]">{dictionary.pricing[group.key]}</h3>
                <dl className="mt-6 divide-y divide-[#073D37]/10 border-y border-[#073D37]/10">
                  {group.rates.map((rate) => (
                    <div key={rate.tariffKey} className="py-4">
                      <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#151515]/45">{dictionary.pricing[rate.occupancy]}</dt>
                      <dd className="mt-1 font-serif text-xl text-[#073D37]">{getNightlyRate(rate.tariffKey, lang)}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <article className="mt-8 grid gap-7 border border-[#DAB56C]/55 bg-[#F6F1E7] p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#0D5B50]">{dictionary.pricing.tripleBadge}</p>
              <h3 className="mt-3 font-serif text-3xl text-[#073D37]">{dictionary.pricing.tripleTitle}</h3>
              <p className="mt-3 font-serif text-2xl text-[#073D37]">{getNightlyRate("tripleOnRequest", lang)}</p>
            </div>
            <div className="space-y-3 text-sm leading-7 text-[#151515]/64">
              <p>{dictionary.pricing.tripleIntro}</p>
              <p>{dictionary.pricing.tripleExplanation}</p>
              <p className="text-xs font-semibold text-[#073D37]">{dictionary.pricing.tripleInventoryNote}</p>
            </div>
          </article>

          <div className="mt-8 border-l-2 border-[#DAB56C] pl-5">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#0D5B50]">{dictionary.pricing.diningLabel}</p>
            <p className="mt-2 max-w-4xl text-sm leading-6 text-[#151515]/62">{dictionary.pricing.mealsText}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F1E7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <RoomsGrid rooms={rooms} locale={lang} />
        </div>
      </section>

      <section className="restaurant-pattern relative bg-[#073D37] px-5 py-20 text-white sm:px-8 md:py-24 lg:px-12">
        <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#E8CC91]">{page.plan}</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">{page.planTitle}</h2>
          </div>
          <Link href={localePath(lang, "#booking")} className="inline-flex min-h-14 w-fit items-center justify-center bg-[#DAB56C] px-7 text-[10px] font-bold uppercase tracking-[0.2em] text-[#073D37] transition-colors hover:bg-[#E8CC91]">{dictionary.common.checkAvailability}</Link>
        </div>
      </section>
      <InteriorFooter locale={lang} />
    </main>
  );
}
