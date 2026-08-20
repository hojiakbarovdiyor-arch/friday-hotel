import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryExperience } from "@/components/gallery-experience";
import { InteriorFooter } from "@/components/interior-footer";
import { InteriorHeader } from "@/components/interior-header";
import { InteriorHero } from "@/components/interior-hero";
import { getGalleryImages } from "@/data/gallery";
import { getDictionary } from "@/i18n";
import { isLocale, localeAlternates } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { lang } = await params; if (!isLocale(lang)) return {}; const page = getDictionary(lang).galleryPage; return { title: page.metaTitle, description: page.metaDescription, alternates: localeAlternates(lang, "/gallery") }; }

export default async function GalleryPage({ params }: Props) {
  const { lang } = await params; if (!isLocale(lang)) notFound(); const dictionary = getDictionary(lang); const page = dictionary.galleryPage;
  const images = await getGalleryImages();
  return (
    <main>
      <InteriorHeader locale={lang} />
      <InteriorHero eyebrow={page.eyebrow} title={page.title} description={page.heroText} image={images[0]?.src ?? "/images/hotel/hero.png"} />
      <section className="bg-[#FAFAF7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div><p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]">{page.categoryLabel}</p><h2 className="mt-4 font-serif text-4xl text-[#073D37] sm:text-5xl">{page.closer}</h2></div>
            <p className="max-w-2xl text-sm leading-7 text-[#151515]/58">{page.intro}</p>
          </div>
          <GalleryExperience images={images} locale={lang} />
        </div>
      </section>
      <InteriorFooter locale={lang} />
    </main>
  );
}
