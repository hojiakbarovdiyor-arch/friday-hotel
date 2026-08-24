"use client";

import { LockKeyhole, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: formData.get("username"), password: formData.get("password") }),
      });
      const result = await response.json() as { ok?: boolean; code?: string };
      if (!response.ok || !result.ok) {
        if (result.code === "NOT_CONFIGURED") setError("Admin kirish ma’lumotlari hali sozlanmagan.");
        else if (result.code === "RATE_LIMIT") setError("Juda ko‘p urinish. 15 daqiqadan keyin qayta urinib ko‘ring.");
        else setError("Login yoki parol noto‘g‘ri.");
        return;
      }
      router.replace("/admin/bookings");
      router.refresh();
    } catch {
      setError("Kirish amalga oshmadi. Qayta urinib ko‘ring.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5">
      <label className="block text-sm font-semibold text-[#073D37]">Login<span className="relative mt-2 block"><UserRound size={18} strokeWidth={1.5} className="pointer-events-none absolute left-4 top-4 text-[#A57E34]" /><input name="username" autoComplete="username" required className="min-h-13 w-full rounded-[10px] border border-[#073D37]/15 bg-[#FCFAF5] pl-12 pr-4 text-base text-[#073D37] outline-none transition focus:border-[#DAB56C] focus:bg-white" /></span></label>
      <label className="block text-sm font-semibold text-[#073D37]">Parol<span className="relative mt-2 block"><LockKeyhole size={18} strokeWidth={1.5} className="pointer-events-none absolute left-4 top-4 text-[#A57E34]" /><input name="password" type="password" autoComplete="current-password" required className="min-h-13 w-full rounded-[10px] border border-[#073D37]/15 bg-[#FCFAF5] pl-12 pr-4 text-base text-[#073D37] outline-none transition focus:border-[#DAB56C] focus:bg-white" /></span></label>
      {error && <p role="alert" className="border-l-2 border-[#DAB56C] bg-[#073D37] px-4 py-3 text-sm leading-6 text-white">{error}</p>}
      <button type="submit" disabled={submitting} className="min-h-12 w-full rounded-[10px] bg-[#DAB56C] px-6 text-sm font-semibold uppercase tracking-[0.06em] text-[#073D37] transition-colors hover:bg-[#E8CC91] disabled:opacity-60">{submitting ? "Kirilmoqda..." : "Kirish"}</button>
    </form>
  );
}
