import type { Metadata } from "next";
import { Clock3, MapPin, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { InteriorFooter } from "@/components/interior-footer";
import { InteriorHeader } from "@/components/interior-header";
import { InteriorHero } from "@/components/interior-hero";
import { getDictionary } from "@/i18n";
import { isLocale, localeAlternates } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { lang } = await params; if (!isLocale(lang)) return {}; const page = getDictionary(lang).contactPage; return { title: page.metaTitle, description: page.metaDescription, alternates: localeAlternates(lang, "/contact") }; }

export default async function ContactPage({ params }: Props) {
  const { lang } = await params; if (!isLocale(lang)) notFound(); const dictionary = getDictionary(lang); const page = dictionary.contactPage;
  return (
    <main>
      <InteriorHeader locale={lang} />
      <InteriorHero eyebrow={page.eyebrow} title={page.title} description={page.heroText} image="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=2400&q=88" />

      <section className="bg-[#F6F1E7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]"><span className="h-px w-8 bg-[#DAB56C]" />{page.info}</p>
            <h2 className="font-serif text-4xl leading-[1.08] text-[#073D37] sm:text-5xl">{page.begin}</h2>
            <p className="mt-6 text-sm leading-7 text-[#151515]/60">{page.intro}</p>
            <div className="mt-10 divide-y divide-[#073D37]/12 border-y border-[#073D37]/12">
              <div className="flex gap-4 py-6"><MapPin size={19} strokeWidth={1.35} className="mt-1 shrink-0 text-[#0D5B50]" /><div><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#151515]/42">{page.address}</p><address className="mt-2 whitespace-pre-line not-italic text-sm leading-6 text-[#151515]/65">{dictionary.common.brand}{"\n"}{dictionary.common.addressFull}</address></div></div>
              <div className="flex gap-4 py-6"><Phone size={19} strokeWidth={1.35} className="mt-1 shrink-0 text-[#0D5B50]" /><div><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#151515]/42">{page.contact}</p><p className="mt-2 text-sm leading-6 text-[#151515]/65">{dictionary.common.phoneSoon}<br />{dictionary.common.emailSoon}</p></div></div>
              <div className="flex gap-4 py-6"><Clock3 size={19} strokeWidth={1.35} className="mt-1 shrink-0 text-[#0D5B50]" /><div><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#151515]/42">{page.reception}</p><p className="mt-2 text-sm text-[#151515]/65">{dictionary.common.open24}</p></div></div>
            </div>
          </div>
          <div className="border border-[#073D37]/15 bg-[#FAFAF7] p-6 sm:p-9 lg:p-12">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#0D5B50]">{page.send}</p>
            <h2 className="mt-4 font-serif text-3xl text-[#073D37] sm:text-4xl">{page.help}</h2>
            <div className="mt-9"><ContactForm locale={lang} /></div>
          </div>
        </div>
      </section>
      <InteriorFooter locale={lang} />
    </main>
  );
}
