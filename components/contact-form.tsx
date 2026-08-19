"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Send, X } from "lucide-react";
import { useState } from "react";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

export function ContactForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const { form } = getDictionary(locale).contactPage;
  const dictionary = getDictionary(locale);

  return (
    <>
      <form className="grid gap-6" onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); setSent(true); }}>
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="contact-field"><span>{form.name}</span><input name="name" type="text" autoComplete="name" required placeholder={form.namePlaceholder} /></label>
          <label className="contact-field"><span>{form.contact}</span><input name="contact" type="text" autoComplete="email" required placeholder={form.contactPlaceholder} /></label>
        </div>
        <label className="contact-field"><span>{form.subject}</span><input name="subject" type="text" required placeholder={form.subjectPlaceholder} /></label>
        <label className="contact-field"><span>{form.message}</span><textarea name="message" rows={7} required placeholder={form.messagePlaceholder} /></label>
        <button type="submit" className="inline-flex min-h-14 w-full items-center justify-center gap-3 bg-[#DAB56C] px-8 text-[10px] font-bold uppercase tracking-[0.2em] text-[#073D37] transition-colors hover:bg-[#E8CC91] sm:w-fit">{form.send} <Send size={14} /></button>
      </form>

      <AnimatePresence>
        {sent && (
          <motion.div className="fixed bottom-5 left-5 right-5 z-[90] mx-auto flex max-w-lg items-start gap-4 border border-[#DAB56C]/50 bg-[#073D37] p-5 text-white shadow-[0_16px_50px_rgba(0,0,0,0.18)] sm:bottom-8 sm:left-auto sm:right-8" role="status" aria-live="polite" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}>
            <span className="grid size-9 shrink-0 place-items-center border border-[#DAB56C] text-[#E8CC91]"><Check size={17} /></span>
            <div className="pr-7"><p className="font-serif text-xl">{form.successTitle}</p><p className="mt-1 text-xs leading-5 text-white/60">{form.successText}</p></div>
            <button type="button" className="absolute right-3 top-3 text-white/55 transition-colors hover:text-white" aria-label={dictionary.a11y.dismiss} onClick={() => setSent(false)}><X size={17} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
