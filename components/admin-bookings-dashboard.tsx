"use client";

import { Check, ChevronRight, Clipboard, ExternalLink, LogOut, Mail, Phone, RefreshCw, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { bookingStatuses, type BookingRecord, type BookingStatus } from "@/data/booking-record";
import { formatAdminBookingDate } from "@/lib/admin-booking-date";

const statusLabels: Record<BookingStatus, string> = { new: "Yangi", contacted: "Bog‘lanildi", confirmed: "Tasdiqlandi", declined: "Rad etildi" };
const statusStyles: Record<BookingStatus, string> = {
  new: "bg-[#E8CC91]/45 text-[#694D19]",
  contacted: "bg-[#D9E7E4] text-[#0D5B50]",
  confirmed: "bg-[#0D5B50] text-white",
  declined: "bg-[#F1DDDA] text-[#8C352B]",
};

function formatAmount(value: number) {
  return `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} UZS`;
}

function StatusSelect({ booking, onChange, disabled }: { booking: BookingRecord; onChange: (status: BookingStatus) => void; disabled: boolean }) {
  return <select aria-label="Bron holati" value={booking.status} disabled={disabled} onClick={(event) => event.stopPropagation()} onChange={(event) => onChange(event.target.value as BookingStatus)} className={`min-h-10 rounded-[8px] border-0 px-3 text-sm font-semibold outline-none ${statusStyles[booking.status]}`}>{bookingStatuses.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}</select>;
}

function DetailItem({ label, value, wide = false }: { label: string; value: string | number; wide?: boolean }) {
  return <div className={`${wide ? "sm:col-span-2" : ""} border-t border-[#073D37]/10 py-4`}><dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#151515]/55">{label}</dt><dd className="mt-1.5 break-words text-[15px] font-medium leading-6 text-[#073D37]">{value || "—"}</dd></div>;
}

export function AdminBookingsDashboard({ initialBookings, initialError = "" }: { initialBookings: BookingRecord[]; initialError?: string }) {
  const router = useRouter();
  const [bookings, setBookings] = useState(initialBookings);
  const [selected, setSelected] = useState<BookingRecord | null>(null);
  const [nameSearch, setNameSearch] = useState("");
  const [phoneSearch, setPhoneSearch] = useState("");
  const [roomFilter, setRoomFilter] = useState("");
  const [checkInFilter, setCheckInFilter] = useState("");
  const [error, setError] = useState(initialError);
  const [updatingId, setUpdatingId] = useState("");
  const [copied, setCopied] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const rooms = useMemo(() => Array.from(new Set(bookings.map((booking) => booking.room))).sort(), [bookings]);
  const filtered = useMemo(() => {
    const name = nameSearch.trim().toLocaleLowerCase();
    const phone = phoneSearch.replace(/\s/g, "");
    return bookings.filter((booking) => (!name || booking.name.toLocaleLowerCase().includes(name)) && (!phone || booking.phone.replace(/\s/g, "").includes(phone)) && (!roomFilter || booking.room === roomFilter) && (!checkInFilter || booking.checkIn === checkInFilter));
  }, [bookings, nameSearch, phoneSearch, roomFilter, checkInFilter]);

  async function refresh() {
    setRefreshing(true);
    setError("");
    try {
      const response = await fetch("/api/admin/bookings", { cache: "no-store" });
      if (response.status === 401) { router.replace("/admin/login"); return; }
      const result = await response.json() as { ok?: boolean; bookings?: BookingRecord[] };
      if (!response.ok || !result.bookings) throw new Error();
      setBookings(result.bookings);
      if (selected) setSelected(result.bookings.find((booking) => booking.id === selected.id) ?? null);
    } catch {
      setError("Bron so‘rovlarini yangilab bo‘lmadi.");
    } finally {
      setRefreshing(false);
    }
  }

  async function updateStatus(booking: BookingRecord, status: BookingStatus) {
    setUpdatingId(booking.id);
    setError("");
    try {
      const response = await fetch("/api/admin/bookings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: booking.id, status }) });
      if (response.status === 401) { router.replace("/admin/login"); return; }
      const result = await response.json() as { ok?: boolean; booking?: BookingRecord };
      if (!response.ok || !result.booking) throw new Error();
      setBookings((current) => current.map((item) => item.id === booking.id ? result.booking! : item));
      if (selected?.id === booking.id) setSelected(result.booking);
    } catch {
      setError("Bron holatini o‘zgartirib bo‘lmadi.");
    } finally {
      setUpdatingId("");
    }
  }

  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setError("Nusxalash amalga oshmadi.");
    }
  }

  function summary(booking: BookingRecord) {
    return [`Friday Old City Hotel — Bron so‘rovi`, `ID: ${booking.id}`, `Mehmon: ${booking.name}`, `Telefon: ${booking.phone}`, `Email: ${booking.email || "—"}`, `Xona: ${booking.room}`, `Check-in: ${booking.checkIn}`, `Check-out: ${booking.checkOut}`, `Kechalar: ${booking.nights}`, `Mehmonlar: ${booking.guests}`, `Jami: ${formatAmount(booking.estimatedTotal)}`, `Transfer: ${booking.transfer || "Ko‘rsatilmagan"}`, `Qo‘shimcha: ${booking.notes || "—"}`].join("\n");
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[#F6F1E7] text-[#151515]">
      <header className="bg-[#073D37] px-5 py-5 text-white sm:px-8 lg:px-10"><div className="mx-auto flex max-w-[1500px] items-center justify-between gap-5"><div><p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#E8CC91]">Friday Old City Hotel</p><h1 className="mt-1 font-serif text-2xl sm:text-3xl">Bron so‘rovlari</h1></div><button type="button" onClick={logout} className="inline-flex min-h-11 items-center gap-2 rounded-[8px] border border-white/25 px-4 text-sm font-semibold transition hover:border-[#DAB56C] hover:text-[#E8CC91]"><LogOut size={16} />Chiqish</button></div></header>

      <div className="mx-auto max-w-[1500px] px-5 py-7 sm:px-8 lg:px-10 lg:py-10">
        <section className="border border-[#073D37]/12 bg-[#FAFAF7] p-5 sm:p-6"><div className="flex flex-col gap-4 lg:flex-row lg:items-end"><label className="min-w-0 flex-1 text-sm font-semibold text-[#073D37]">Mehmon ismi<span className="relative mt-2 block"><Search size={17} className="absolute left-4 top-3.5 text-[#A57E34]" /><input value={nameSearch} onChange={(event) => setNameSearch(event.target.value)} placeholder="Ism bo‘yicha qidirish" className="min-h-11 w-full rounded-[8px] border border-[#073D37]/15 bg-[#FCFAF5] pl-11 pr-3 text-base outline-none focus:border-[#DAB56C]" /></span></label><label className="min-w-0 flex-1 text-sm font-semibold text-[#073D37]">Telefon<span className="relative mt-2 block"><Phone size={17} className="absolute left-4 top-3.5 text-[#A57E34]" /><input value={phoneSearch} onChange={(event) => setPhoneSearch(event.target.value)} placeholder="Telefon bo‘yicha qidirish" className="min-h-11 w-full rounded-[8px] border border-[#073D37]/15 bg-[#FCFAF5] pl-11 pr-3 text-base outline-none focus:border-[#DAB56C]" /></span></label><label className="min-w-0 flex-1 text-sm font-semibold text-[#073D37]">Xona<select value={roomFilter} onChange={(event) => setRoomFilter(event.target.value)} className="mt-2 min-h-11 w-full rounded-[8px] border border-[#073D37]/15 bg-[#FCFAF5] px-3 text-base outline-none focus:border-[#DAB56C]"><option value="">Barcha xonalar</option>{rooms.map((room) => <option key={room} value={room}>{room}</option>)}</select></label><label className="min-w-0 flex-1 text-sm font-semibold text-[#073D37]">Check-in<input type="date" value={checkInFilter} onChange={(event) => setCheckInFilter(event.target.value)} className="mt-2 min-h-11 w-full rounded-[8px] border border-[#073D37]/15 bg-[#FCFAF5] px-3 text-base outline-none focus:border-[#DAB56C]" /></label><button type="button" onClick={refresh} disabled={refreshing} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] bg-[#073D37] px-5 text-sm font-semibold text-white disabled:opacity-60"><RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />Yangilash</button></div></section>

        <div className="mt-6 flex items-center justify-between"><p className="text-sm text-[#151515]/60"><strong className="font-semibold text-[#073D37]">{filtered.length}</strong> ta so‘rov</p>{(nameSearch || phoneSearch || roomFilter || checkInFilter) && <button type="button" onClick={() => { setNameSearch(""); setPhoneSearch(""); setRoomFilter(""); setCheckInFilter(""); }} className="text-sm font-semibold text-[#0D5B50]">Filtrlarni tozalash</button>}</div>
        {error && <p role="alert" className="mt-5 border-l-2 border-[#DAB56C] bg-[#073D37] px-5 py-4 text-sm text-white">{error}</p>}

        <section className="mt-5 hidden overflow-auto border border-[#073D37]/12 bg-[#FAFAF7] lg:block"><table className="w-full min-w-[1150px] border-collapse"><thead className="sticky top-0 z-10 bg-[#073D37] text-left text-xs uppercase tracking-[0.08em] text-[#E8CC91]"><tr><th className="px-4 py-4">Sana / ID</th><th className="px-4 py-4">Mehmon</th><th className="px-4 py-4">Xona</th><th className="px-4 py-4">Tashrif</th><th className="px-4 py-4">Mehmonlar</th><th className="px-4 py-4">Jami</th><th className="px-4 py-4">Holat</th><th className="w-12 px-3 py-4" /></tr></thead><tbody>{filtered.map((booking) => <tr key={booking.id} tabIndex={0} onClick={() => setSelected(booking)} onKeyDown={(event) => { if (event.key === "Enter") setSelected(booking); }} className="cursor-pointer border-b border-[#073D37]/10 text-sm transition-colors hover:bg-[#F6F1E7] focus:bg-[#F6F1E7] focus:outline-none"><td className="px-4 py-4"><p className="font-medium text-[#073D37]">{formatAdminBookingDate(booking.createdAt, "createdAt")}</p><p className="mt-1 font-mono text-xs text-[#151515]/45">{booking.id.slice(0, 8)}</p></td><td className="px-4 py-4"><p className="font-semibold text-[#073D37]">{booking.name}</p><p className="mt-1 text-[#151515]/60">{booking.phone}</p></td><td className="max-w-[220px] px-4 py-4 leading-5">{booking.room}</td><td className="px-4 py-4"><p>{formatAdminBookingDate(booking.checkIn, "calendar")}</p><p className="mt-1 text-[#151515]/50">{booking.nights} kecha</p></td><td className="px-4 py-4">{booking.guests}</td><td className="whitespace-nowrap px-4 py-4 font-semibold text-[#073D37]">{formatAmount(booking.estimatedTotal)}</td><td className="px-4 py-4"><StatusSelect booking={booking} disabled={updatingId === booking.id} onChange={(status) => updateStatus(booking, status)} /></td><td className="px-3 py-4 text-[#A57E34]"><ChevronRight size={18} /></td></tr>)}</tbody></table>{filtered.length === 0 && <p className="px-6 py-12 text-center text-sm text-[#151515]/55">Mos bron so‘rovi topilmadi.</p>}</section>

        <section className="mt-5 grid gap-4 lg:hidden">{filtered.map((booking) => <article key={booking.id} className="border border-[#073D37]/12 bg-[#FAFAF7] p-5"><button type="button" onClick={() => setSelected(booking)} className="w-full text-left"><div className="flex items-start justify-between gap-4"><div><p className="text-xs text-[#151515]/50">{formatAdminBookingDate(booking.createdAt, "createdAt")}</p><h2 className="mt-2 font-serif text-xl text-[#073D37]">{booking.name}</h2><p className="mt-1 text-sm text-[#151515]/65">{booking.phone}</p></div><ChevronRight size={18} className="mt-1 shrink-0 text-[#A57E34]" /></div><div className="mt-4 grid grid-cols-2 gap-4 border-t border-[#073D37]/10 pt-4 text-sm"><div><p className="text-xs uppercase tracking-[0.08em] text-[#151515]/45">Xona</p><p className="mt-1 leading-5 text-[#073D37]">{booking.room}</p></div><div><p className="text-xs uppercase tracking-[0.08em] text-[#151515]/45">Check-in</p><p className="mt-1 text-[#073D37]">{formatAdminBookingDate(booking.checkIn, "calendar")}</p></div><div><p className="text-xs uppercase tracking-[0.08em] text-[#151515]/45">Jami</p><p className="mt-1 font-semibold text-[#073D37]">{formatAmount(booking.estimatedTotal)}</p></div><div><p className="text-xs uppercase tracking-[0.08em] text-[#151515]/45">Mehmonlar</p><p className="mt-1 text-[#073D37]">{booking.guests}</p></div></div></button><div className="mt-4 border-t border-[#073D37]/10 pt-4"><StatusSelect booking={booking} disabled={updatingId === booking.id} onChange={(status) => updateStatus(booking, status)} /></div></article>)}{filtered.length === 0 && <p className="border border-[#073D37]/12 bg-[#FAFAF7] px-5 py-12 text-center text-sm text-[#151515]/55">Mos bron so‘rovi topilmadi.</p>}</section>
      </div>

      {selected && <div className="fixed inset-0 z-50 bg-[#021C19]/65" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><aside role="dialog" aria-modal="true" aria-labelledby="booking-detail-title" className="ml-auto flex h-full w-full max-w-2xl flex-col bg-[#F6F1E7] shadow-[-20px_0_60px_rgba(0,0,0,0.18)]"><header className="flex items-start justify-between gap-5 bg-[#073D37] px-5 py-5 text-white sm:px-7"><div><p className="text-xs uppercase tracking-[0.12em] text-[#E8CC91]">Bron tafsilotlari</p><h2 id="booking-detail-title" className="mt-2 font-serif text-2xl sm:text-3xl">{selected.name}</h2><p className="mt-1 font-mono text-xs text-white/50">{selected.id}</p></div><button type="button" aria-label="Yopish" onClick={() => setSelected(null)} className="grid size-11 shrink-0 place-items-center rounded-[8px] border border-white/25 hover:border-[#DAB56C]"><X size={19} /></button></header><div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-7"><div className="flex flex-wrap gap-2"><button type="button" onClick={() => copy("phone", selected.phone)} className="inline-flex min-h-10 items-center gap-2 rounded-[8px] border border-[#073D37]/20 bg-[#FAFAF7] px-3 text-sm font-semibold text-[#073D37]">{copied === "phone" ? <Check size={15} /> : <Phone size={15} />}Telefon</button>{selected.email && <button type="button" onClick={() => copy("email", selected.email)} className="inline-flex min-h-10 items-center gap-2 rounded-[8px] border border-[#073D37]/20 bg-[#FAFAF7] px-3 text-sm font-semibold text-[#073D37]">{copied === "email" ? <Check size={15} /> : <Mail size={15} />}Email</button>}<button type="button" onClick={() => copy("summary", summary(selected))} className="inline-flex min-h-10 items-center gap-2 rounded-[8px] border border-[#073D37]/20 bg-[#FAFAF7] px-3 text-sm font-semibold text-[#073D37]">{copied === "summary" ? <Check size={15} /> : <Clipboard size={15} />}Bron xulosasi</button><a href={`https://wa.me/${selected.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-[8px] bg-[#0D5B50] px-3 text-sm font-semibold text-white"><ExternalLink size={15} />WhatsApp</a></div><div className="mt-6"><StatusSelect booking={selected} disabled={updatingId === selected.id} onChange={(status) => updateStatus(selected, status)} /></div><dl className="mt-6 grid gap-x-6 sm:grid-cols-2"><DetailItem label="Yuborilgan vaqt" value={formatAdminBookingDate(selected.createdAt, "createdAt")} /><DetailItem label="So‘rov ID" value={selected.id} /><DetailItem label="To‘liq ism" value={selected.name} /><DetailItem label="Telefon" value={selected.phone} /><DetailItem label="Email" value={selected.email} /><DetailItem label="Davlat / shahar" value={selected.arrivalLocation} /><DetailItem label="Taxminiy kelish" value={selected.arrivalTime} /><DetailItem label="Afzal aloqa" value={selected.contactMethod} /><DetailItem label="Tanlangan xona" value={selected.room} wide /><DetailItem label="Check-in" value={formatAdminBookingDate(selected.checkIn, "calendar")} /><DetailItem label="Check-out" value={formatAdminBookingDate(selected.checkOut, "calendar")} /><DetailItem label="Kechalar" value={selected.nights} /><DetailItem label="Mehmonlar" value={selected.guests} /><DetailItem label="Bir kecha narxi" value={formatAmount(selected.pricePerNight)} /><DetailItem label="Taxminiy jami" value={formatAmount(selected.estimatedTotal)} /><DetailItem label="Nonushta" value={selected.breakfastIncluded ? "Narxga kiritilgan" : "—"} /><DetailItem label="Transfer" value={selected.transfer || "Ko‘rsatilmagan"} /><DetailItem label="Sayt tili" value={selected.language.toUpperCase()} /><DetailItem label="Qo‘shimcha ma’lumot" value={selected.notes} wide /></dl></div></aside></div>}
    </main>
  );
}
