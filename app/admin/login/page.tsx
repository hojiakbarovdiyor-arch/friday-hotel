import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin-login-form";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) redirect("/admin/bookings");

  return (
    <main className="min-h-screen bg-[#073D37] px-5 py-10 sm:grid sm:place-items-center sm:px-8">
      <section className="mx-auto w-full max-w-md border border-[#DAB56C]/40 bg-[#F6F1E7] p-6 sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A57E34]">Friday Old City Hotel</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-[#073D37]">Admin kirish</h1>
        <p className="mt-3 text-sm leading-6 text-[#151515]/65">Bron so‘rovlarini ko‘rish uchun administrator hisobiga kiring.</p>
        <AdminLoginForm />
      </section>
    </main>
  );
}
