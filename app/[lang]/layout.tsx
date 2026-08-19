import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDictionary } from "@/i18n";
import { isLocale, locales } from "@/i18n/config";

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#073D37",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dictionary = getDictionary(lang);
  return {
    title: { default: dictionary.common.brand, template: `%s | ${dictionary.common.brand}` },
    description: dictionary.hero.description,
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = (await params) as { lang: string };
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
