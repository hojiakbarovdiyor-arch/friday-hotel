import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { getGalleryImages } from "@/data/gallery";
import { getDictionary } from "@/i18n";
import { isLocale, localeAlternates } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dictionary = getDictionary(lang);
  return { title: dictionary.common.brand, description: dictionary.hero.description, alternates: localeAlternates(lang) };
}

export default async function LocalizedHomePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const galleryImages = (await getGalleryImages()).slice(0, 5);
  return <HomePage galleryImages={galleryImages} locale={lang} />;
}
