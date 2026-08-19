import type { Metadata } from "next";
import {
  AirVent,
  Bell,
  Car,
  CircleParking,
  Coffee,
  ConciergeBell,
  Luggage,
  Plane,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InteriorFooter } from "@/components/interior-footer";
import { InteriorHeader } from "@/components/interior-header";
import { InteriorHero } from "@/components/interior-hero";
import { getDictionary } from "@/i18n";
import { isLocale, localeAlternates, localePath } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { lang } = await params; if (!isLocale(lang)) return {}; const page = getDictionary(lang).amenitiesPage; return { title: page.metaTitle, description: page.metaDescription, alternates: localeAlternates(lang, "/amenities") }; }

const amenities: { key: string; icon: LucideIcon }[] = [
  { key: "Free Wi-Fi", icon: Wifi }, { key: "Restaurant", icon: UtensilsCrossed }, { key: "Lobby Bar", icon: Coffee },
  { key: "Free Parking", icon: CircleParking }, { key: "Airport Transfer", icon: Plane }, { key: "24/7 Reception", icon: Bell },
  { key: "Luggage Storage", icon: Luggage }, { key: "Taxi Service", icon: Car }, { key: "Room Service", icon: ConciergeBell }, { key: "Air Conditioning", icon: AirVent },
];

export default async function AmenitiesPage({ params }: Props) {
  const { lang } = await params; if (!isLocale(lang)) notFound(); const dictionary = getDictionary(lang); const page = dictionary.amenitiesPage;
  return (
    <main>
      <InteriorHeader locale={lang} />
      <InteriorHero eyebrow={page.eyebrow} title={page.title} description={page.heroText} image="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=2400&q=88" />

      <section className="bg-[#F6F1E7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]"><span className="h-px w-8 bg-[#DAB56C]" />{page.label}</p>
            <h2 className="font-serif text-4xl leading-[1.08] text-[#073D37] sm:text-5xl lg:text-6xl">{page.introTitle}</h2>
          </div>
          <p className="max-w-2xl text-[15px] leading-8 text-[#151515]/64 lg:pt-9">{page.introText}</p>
        </div>
      </section>

      <section className="bg-[#FAFAF7] px-5 pb-24 sm:px-8 md:pb-32 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] border-l border-t border-[#073D37]/15 md:grid-cols-2 xl:grid-cols-3">
          {amenities.map(({ key, icon: Icon }, index) => {
            const name = dictionary.amenityNames[key as keyof typeof dictionary.amenityNames]; const description = page.descriptions[index]; return (
            <article key={name} className="group min-h-72 border-b border-r border-[#073D37]/15 p-7 transition-colors hover:bg-[#F6F1E7] sm:p-9">
              <div className="flex items-start justify-between">
                <Icon size={28} strokeWidth={1.25} className="text-[#0D5B50]" />
                <span className="font-serif text-lg text-[#DAB56C]">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h2 className="mt-12 font-serif text-3xl text-[#073D37]">{name}</h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-[#151515]/58">{description}</p>
            </article>
          )})}
        </div>
      </section>

      <section className="restaurant-pattern relative bg-[#073D37] px-5 py-20 text-white sm:px-8 md:py-24 lg:px-12">
        <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#E8CC91]">{page.question}</p><h2 className="mt-4 max-w-2xl font-serif text-4xl sm:text-5xl">{page.ctaTitle}</h2></div>
          <Link href={localePath(lang, "/contact")} className="inline-flex min-h-14 w-fit items-center justify-center bg-[#DAB56C] px-8 text-[10px] font-bold uppercase tracking-[0.2em] text-[#073D37]">{dictionary.common.contactHotel}</Link>
        </div>
      </section>
      <InteriorFooter locale={lang} />
    </main>
  );
}
