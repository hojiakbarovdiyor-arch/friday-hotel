"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Car, Check, Clock, Mail, MapPin, MessageCircle, MessageSquare, Phone, Send, User, X } from "lucide-react";
import { useEffect, useMemo, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { tripleOccupancyKey, type BookingRequestPayload } from "@/data/booking-request";
import { formatBookingDate } from "@/data/booking-search";
import { getLocalizedRooms } from "@/data/localized-rooms";
import { nightlyRates } from "@/data/tariffs";
import { getDictionary } from "@/i18n";
import { bookingRequestDictionaries } from "@/i18n/booking-request";
import type { Locale } from "@/i18n/config";

type BookingRequestButtonProps = {
  locale: Locale;
  roomKey: string;
  searchQuery?: string;
  className?: string;
  children?: ReactNode;
};

type FormState = Omit<BookingRequestPayload, "locale">;

const inputClass = "mt-2 min-h-[52px] w-full rounded-[10px] border border-[#073D37]/15 bg-[#FCFAF5] px-4 text-base font-normal leading-[1.4] text-[#073D37] outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[#151515]/35 focus:border-[#0D5B50]/55 focus:bg-white focus:shadow-[inset_3px_0_0_#DAB56C]";
const iconInputClass = `${inputClass} pl-12`;
const textareaClass = `${inputClass} min-h-[176px] resize-y py-4`;
const subscribeToCalendarDate = () => () => undefined;
const getServerCalendarDate = () => "";
const contactMethods = ["WhatsApp", "Telegram", "Phone", "Email"] as const;

function localDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const getClientCalendarDate = () => localDate(new Date());

function nextDate(value: string) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00`);
  date.setDate(date.getDate() + 1);
  return localDate(date);
}

function calculateNights(checkin: string, checkout: string) {
  if (!checkin || !checkout) return 0;
  const start = new Date(`${checkin}T00:00:00Z`).getTime();
  const end = new Date(`${checkout}T00:00:00Z`).getTime();
  return end > start ? Math.round((end - start) / 86_400_000) : 0;
}

function validPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return /^\+?[0-9][0-9\s().-]{6,24}$/.test(value) && digits.length >= 7 && digits.length <= 15;
}

function formatAmount(amount: number, locale: Locale) {
  const separators = amount.toLocaleString("en-US");
  return `${locale === "en" ? separators : separators.replaceAll(",", " ")} UZS`;
}

function createInitialState(roomKey: string, searchQuery?: string): FormState {
  const query = new URLSearchParams(searchQuery ?? "");
  return {
    fullName: "",
    phone: "",
    email: "",
    arrivalFrom: "",
    expectedArrivalTime: "",
    preferredContact: "",
    guests: Number(query.get("guests") || 1),
    selectedRoomKey: roomKey,
    checkin: query.get("checkin") ?? "",
    checkout: query.get("checkout") ?? "",
    rooms: Number(query.get("rooms") || 1),
    transferNeeded: "",
    additionalInformation: "",
    consent: false,
    website: "",
  };
}

function Field({ label, optional, icon, children }: { label: string; optional?: string; icon?: ReactNode; children: ReactNode }) {
  return <label className="block text-[13px] font-semibold leading-[1.4] tracking-[0.025em] text-[#073D37]">{label}{optional ? <span className="ml-2 font-normal tracking-normal text-[#151515]/58">({optional})</span> : null}<span className="relative block">{icon ? <span className="pointer-events-none absolute left-4 top-[26px] z-10 text-[#A57E34]">{icon}</span> : null}{children}</span></label>;
}

function Surface({ title, accent, children }: { title: string; accent?: ReactNode; children: ReactNode }) {
  return <section className="relative border border-[#B79A61]/22 bg-[#FAF8F2] p-5 sm:p-7"><span className="absolute left-0 top-7 h-7 w-0.5 bg-[#DAB56C]" /><div className="flex items-center gap-3 text-[#073D37]">{accent}<h3 className="font-serif text-xl font-medium leading-tight sm:text-[22px]">{title}</h3></div>{children}</section>;
}

function SummaryItem({ label, value, wide, total }: { label: string; value: ReactNode; wide?: boolean; total?: boolean }) {
  return <div className={`${wide ? "col-span-2" : ""} ${total ? "border-t border-[#DAB56C]/55 bg-[#F6F1E7] px-4 py-4" : "border-t border-[#073D37]/10 py-4"}`}><dt className="text-[11px] font-semibold uppercase leading-[1.35] tracking-[0.12em] text-[#151515]/58">{label}</dt><dd className={`mt-1.5 font-medium leading-tight text-[#073D37] ${total ? "font-serif text-[24px] text-[#A57E34] sm:text-[26px]" : "text-[16px] sm:text-[17px]"}`}>{value || "—"}</dd></div>;
}

export function BookingRequestButton({ locale, roomKey, searchQuery, className, children }: BookingRequestButtonProps) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<0 | 1>(0);
  const [form, setForm] = useState<FormState>(() => createInitialState(roomKey, searchQuery));
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const today = useSyncExternalStore(subscribeToCalendarDate, getClientCalendarDate, getServerCalendarDate);
  const dictionary = bookingRequestDictionaries[locale];
  const siteDictionary = getDictionary(locale);
  const localizedRooms = useMemo(() => getLocalizedRooms(locale), [locale]);
  const hasPrefilledStay = useMemo(() => {
    const query = new URLSearchParams(searchQuery ?? "");
    return Boolean(query.get("checkin") && query.get("checkout") && query.get("guests") && query.get("rooms"));
  }, [searchQuery]);
  const selectedRoom = localizedRooms.find((room) => room.slug === form.selectedRoomKey);
  const isTriple = form.selectedRoomKey === tripleOccupancyKey;
  const selectedRoomName = isTriple ? siteDictionary.pricing.tripleTitle : selectedRoom?.name ?? "—";
  const rate = isTriple ? nightlyRates.tripleOnRequest : selectedRoom ? nightlyRates[selectedRoom.tariffKey] : 0;
  const nights = calculateNights(form.checkin, form.checkout);
  const total = rate * nights * form.rooms;
  const requiredCapacity = Math.ceil(form.guests / Math.max(form.rooms, 1));

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape" && !submitting) setOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [open, submitting]);

  const validateGuest = () => {
    setError("");
    if (!form.fullName || !form.phone || !form.arrivalFrom || !form.expectedArrivalTime || !form.preferredContact) { setError(dictionary.requiredError); return false; }
    if (!validPhone(form.phone)) { setError(dictionary.phoneError); return false; }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError(dictionary.emailError); return false; }
    return true;
  };

  const validateStay = () => {
    setError("");
    if (!form.selectedRoomKey || !form.checkin || !form.checkout || form.guests < 1) { setError(dictionary.requiredError); return false; }
    if (!nights || form.checkin < today) { setError(dictionary.dateError); return false; }
    if ((isTriple && requiredCapacity !== 3) || (!isTriple && (!selectedRoom || selectedRoom.maxGuests < requiredCapacity))) { setError(dictionary.capacityError); return false; }
    if (!form.consent) { setError(dictionary.consentError); return false; }
    return true;
  };

  const continueToStay = () => {
    if (validateGuest()) setStep(1);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateGuest() || !validateStay()) return;
    setSubmitting(true);
    try {
      const response = await fetch("/api/booking-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, locale }) });
      const result = await response.json() as { ok?: boolean; code?: string };
      if (!response.ok || !result.ok) {
        const messageByCode: Record<string, string> = { REQUIRED: dictionary.requiredError, PHONE: dictionary.phoneError, EMAIL: dictionary.emailError, DATES: dictionary.dateError, CAPACITY: dictionary.capacityError, NOT_CONFIGURED: dictionary.configurationError };
        setError(messageByCode[result.code ?? ""] ?? dictionary.submitError);
        return;
      }
      setSent(true);
    } catch {
      setError(dictionary.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const bookingSummary = (
    <aside className="h-fit border border-[#B79A61]/25 bg-[#FCFAF5] p-5 sm:p-7 lg:sticky lg:top-0">
      <div className="flex items-center justify-between gap-4"><h3 className="font-serif text-xl font-medium text-[#073D37] sm:text-[22px]">{dictionary.summarySection}</h3><span className="h-px w-10 bg-[#DAB56C]" /></div>
      <dl className="mt-5 grid grid-cols-2 gap-x-5">
        <SummaryItem label={dictionary.selectedRoom} value={selectedRoomName} wide />
        <SummaryItem label={dictionary.checkIn} value={form.checkin ? formatBookingDate(form.checkin, locale) : "—"} />
        <SummaryItem label={dictionary.checkOut} value={form.checkout ? formatBookingDate(form.checkout, locale) : "—"} />
        <SummaryItem label={dictionary.nights} value={nights || "—"} />
        <SummaryItem label={dictionary.guests} value={form.guests || "—"} />
        <SummaryItem label={dictionary.pricePerNight} value={rate ? formatAmount(rate, locale) : "—"} wide />
        <SummaryItem label={dictionary.estimatedTotal} value={total ? formatAmount(total, locale) : "—"} wide total />
      </dl>
      <div className="mt-5 flex gap-3 border-l-2 border-[#DAB56C] pl-4"><Check size={17} strokeWidth={1.6} className="mt-0.5 shrink-0 text-[#0D5B50]" /><div><p className="text-[13px] font-semibold leading-5 text-[#0D5B50]">{dictionary.breakfastIncluded}</p><p className="mt-1 text-[13px] leading-5 text-[#151515]/65">{dictionary.otherMeals}</p></div></div>
    </aside>
  );

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>{children ?? siteDictionary.common.checkAvailability}</button>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[100] bg-[#021C19]/82 md:p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div role="dialog" aria-modal="true" aria-labelledby="booking-request-title" className="flex h-full w-full flex-col overflow-hidden bg-[#F6F1E7] md:mx-auto md:max-w-6xl md:border md:border-[#DAB56C]/45" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.24 }}>
              <header className="relative shrink-0 bg-[#073D37] px-5 py-5 pr-16 text-white sm:px-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#E8CC91]">Friday Old City Hotel</p>
                <h2 id="booking-request-title" className="mt-2 font-serif text-[30px] font-medium leading-[1.15] sm:text-[36px]">{dictionary.title}</h2>
                <p className="mt-2 max-w-2xl text-sm leading-[1.5] text-white/75">{dictionary.subtitle}</p>
                <button type="button" aria-label={dictionary.close} className="absolute right-4 top-4 grid size-11 place-items-center rounded-[10px] border border-white/25 text-white transition-colors hover:border-[#DAB56C] hover:text-[#E8CC91]" onClick={() => !submitting && setOpen(false)}><X size={19} /></button>
              </header>

              {!sent && <nav aria-label={dictionary.title} className="shrink-0 border-b border-[#073D37]/12 bg-[#FCFAF5] px-5 sm:px-8"><div className="mx-auto grid max-w-5xl grid-cols-2 gap-5 sm:gap-10">{dictionary.steps.map((label, index) => {
                const active = step === index;
                return <button key={label} type="button" className={`relative min-h-[66px] border-b-2 text-left text-[13px] font-semibold leading-5 transition-colors sm:text-sm ${active ? "border-[#DAB56C] text-[#073D37]" : "border-transparent text-[#073D37]/55 hover:text-[#073D37]"}`} onClick={() => index === 0 ? (setError(""), setStep(0)) : continueToStay()}><span className={`mr-2 font-serif text-lg ${active ? "text-[#A57E34]" : "text-[#073D37]/40"}`}>0{index + 1}</span><span aria-hidden="true" className="mr-2 text-[#DAB56C]">—</span>{label}</button>;
              })}</div></nav>}

              <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
                <div className="min-h-0 flex-1 overflow-y-auto px-5 py-7 sm:px-8 sm:py-9">
                  {sent ? (
                    <div className="mx-auto flex min-h-full max-w-xl flex-col items-center justify-center py-12 text-center"><span className="grid size-14 place-items-center rounded-full border border-[#DAB56C] text-[#0D5B50]"><Check size={25} /></span><h3 className="mt-6 font-serif text-[30px] font-medium leading-tight text-[#073D37] sm:text-[34px]">{dictionary.successTitle}</h3><p className="mt-4 text-sm leading-7 text-[#151515]/75">{dictionary.successText}</p><button type="button" className="mt-8 min-h-12 rounded-[10px] bg-[#073D37] px-7 text-sm font-semibold uppercase tracking-[0.06em] text-white" onClick={() => setOpen(false)}>{dictionary.close}</button></div>
                  ) : (
                    <div className="mx-auto max-w-5xl">
                      <AnimatePresence mode="wait" initial={false}>
                        {step === 0 ? (
                          <motion.div key="guest" className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.18 }}>
                            <div className="space-y-8">
                              <Surface title={dictionary.guestSection} accent={<User size={19} strokeWidth={1.5} className="text-[#A57E34]" />}><div className="mt-6 grid gap-6 sm:grid-cols-2"><Field label={dictionary.fullName} icon={<User size={17} strokeWidth={1.5} />}><input className={iconInputClass} value={form.fullName} autoComplete="name" required onChange={(event) => update("fullName", event.target.value)} /></Field><Field label={dictionary.phone} icon={<Phone size={17} strokeWidth={1.5} />}><input className={iconInputClass} value={form.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="+998 90 123 45 67" required onChange={(event) => update("phone", event.target.value)} /></Field><div className="sm:col-span-2"><Field label={dictionary.email} optional={dictionary.optional} icon={<Mail size={17} strokeWidth={1.5} />}><input className={iconInputClass} value={form.email} type="email" autoComplete="email" onChange={(event) => update("email", event.target.value)} /></Field></div></div></Surface>
                              <Surface title={dictionary.arrivalSection} accent={<MapPin size={19} strokeWidth={1.5} className="text-[#A57E34]" />}><div className="mt-6 grid gap-6 sm:grid-cols-2"><Field label={dictionary.arrivalFrom} icon={<MapPin size={17} strokeWidth={1.5} />}><input className={iconInputClass} value={form.arrivalFrom} autoComplete="country-name" placeholder={dictionary.arrivalFromPlaceholder} required onChange={(event) => update("arrivalFrom", event.target.value)} /></Field><Field label={dictionary.expectedArrivalTime} icon={<Clock size={17} strokeWidth={1.5} />}><input className={iconInputClass} type="time" value={form.expectedArrivalTime} required onChange={(event) => update("expectedArrivalTime", event.target.value)} /></Field><div className="sm:col-span-2"><p className="flex items-center gap-2 text-[13px] font-semibold leading-[1.4] tracking-[0.025em] text-[#073D37]"><MessageCircle size={17} strokeWidth={1.5} className="text-[#A57E34]" />{dictionary.preferredContact}</p><div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">{contactMethods.map((method) => { const selected = form.preferredContact === method.toLowerCase(); return <button key={method} type="button" aria-pressed={selected} onClick={() => update("preferredContact", method.toLowerCase())} className={`min-h-[48px] rounded-[10px] border px-3 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] ${selected ? "border-[#073D37] bg-[#073D37] text-[#FAFAF7]" : "border-[#073D37]/15 bg-[#FCFAF5] text-[#073D37] hover:border-[#DAB56C]"}`}>{method}</button>; })}</div></div></div></Surface>
                            </div>
                            {bookingSummary}
                          </motion.div>
                        ) : (
                          <motion.div key="stay" className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.18 }}>
                            <div className="space-y-8">
                              {!hasPrefilledStay && <Surface title={dictionary.selectDates}><div className="mt-6 grid gap-6 sm:grid-cols-2"><Field label={dictionary.checkIn}><input className={inputClass} type="date" min={today} value={form.checkin} required onChange={(event) => update("checkin", event.target.value)} /></Field><Field label={dictionary.checkOut}><input className={inputClass} type="date" min={nextDate(form.checkin) || today} value={form.checkout} required onChange={(event) => update("checkout", event.target.value)} /></Field><div className="sm:col-span-2"><Field label={dictionary.guests}><input className={inputClass} type="number" min="1" max="12" value={form.guests} required onChange={(event) => update("guests", Math.max(1, Number(event.target.value)))} /></Field></div></div></Surface>}
                              <Surface title={dictionary.additionalSection} accent={<MessageSquare size={19} strokeWidth={1.5} className="text-[#A57E34]" />}><div className="mt-6"><div><p className="flex items-center gap-2 text-[13px] font-semibold leading-[1.4] tracking-[0.025em] text-[#073D37]"><Car size={17} strokeWidth={1.5} className="text-[#A57E34]" />{dictionary.transferNeeded}<span className="font-normal text-[#151515]/55">({dictionary.optional})</span></p><div className="mt-3 inline-grid grid-cols-2 rounded-[10px] border border-[#073D37]/15 bg-[#FCFAF5] p-1"><button type="button" aria-pressed={form.transferNeeded === "yes"} onClick={() => update("transferNeeded", "yes")} className={`min-h-[44px] min-w-24 rounded-[8px] px-5 text-sm font-semibold transition-colors ${form.transferNeeded === "yes" ? "bg-[#073D37] text-[#FAFAF7]" : "text-[#073D37] hover:bg-[#F0EBE1]"}`}>{dictionary.yes}</button><button type="button" aria-pressed={form.transferNeeded === "no"} onClick={() => update("transferNeeded", "no")} className={`min-h-[44px] min-w-24 rounded-[8px] px-5 text-sm font-semibold transition-colors ${form.transferNeeded === "no" ? "bg-[#073D37] text-[#FAFAF7]" : "text-[#073D37] hover:bg-[#F0EBE1]"}`}>{dictionary.no}</button></div><p className="mt-2 text-[13px] leading-5 text-[#151515]/60">{dictionary.transferNotice}</p></div><div className="mt-7"><Field label={dictionary.additionalInformation} optional={dictionary.optional}><textarea className={textareaClass} rows={7} value={form.additionalInformation} placeholder={dictionary.additionalInformationPlaceholder} onChange={(event) => update("additionalInformation", event.target.value)} /></Field></div></div></Surface>
                              {isTriple && <div className="border border-[#DAB56C]/55 bg-[#FAFAF7] p-5"><h4 className="font-serif text-xl font-medium leading-tight text-[#073D37]">{dictionary.tripleTitle}</h4><p className="mt-2 text-[15px] leading-6 text-[#151515]/75">{dictionary.tripleText}</p><p className="mt-2 text-[15px] font-medium text-[#A57E34]">{dictionary.tripleRate}</p></div>}
                              <label className="flex items-start gap-3 border-l-2 border-[#DAB56C] bg-[#FAFAF7] p-5 text-sm leading-6 text-[#151515]/80"><input type="checkbox" className="mt-1 size-4 shrink-0 accent-[#0D5B50]" checked={form.consent} required onChange={(event) => update("consent", event.target.checked)} />{dictionary.consent}</label>
                              <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" value={form.website} onChange={(event) => update("website", event.target.value)} />
                            </div>
                            {bookingSummary}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      {error && <p role="alert" className="mt-6 border-l-2 border-[#DAB56C] bg-[#073D37] px-5 py-4 text-[13px] font-medium leading-[1.45] text-white">{error}</p>}
                    </div>
                  )}
                </div>

                {!sent && <footer className="shrink-0 border-t border-[#073D37]/12 bg-[#FCFAF5] px-5 py-4 sm:px-8"><div className={`mx-auto flex max-w-5xl gap-3 ${step === 0 ? "justify-end" : "justify-between"}`}>{step === 1 && <button type="button" disabled={submitting} onClick={() => { setError(""); setStep(0); }} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[10px] border border-[#073D37] px-5 text-sm font-semibold uppercase tracking-[0.05em] text-[#073D37] sm:flex-none"><ArrowLeft size={15} />{dictionary.back}</button>}{step === 0 ? <button type="button" onClick={continueToStay} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#DAB56C] px-6 text-sm font-semibold uppercase tracking-[0.05em] text-[#073D37] transition-colors hover:bg-[#E8CC91] sm:w-auto">{dictionary.continue}<ArrowRight size={15} /></button> : <button type="submit" disabled={submitting} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[10px] bg-[#DAB56C] px-6 text-sm font-semibold uppercase tracking-[0.05em] text-[#073D37] transition-colors hover:bg-[#E8CC91] disabled:opacity-60 sm:flex-none">{submitting ? dictionary.sending : dictionary.send}<Send size={15} /></button>}</div></footer>}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
