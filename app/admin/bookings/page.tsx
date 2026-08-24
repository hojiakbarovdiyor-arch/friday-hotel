import { redirect } from "next/navigation";
import { AdminBookingsDashboard } from "@/components/admin-bookings-dashboard";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listBookingRequests } from "@/lib/booking-store";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  if (!await isAdminAuthenticated()) redirect("/admin/login");

  let bookings: Awaited<ReturnType<typeof listBookingRequests>> = [];
  let initialError: string | undefined;

  try {
    bookings = await listBookingRequests();
  } catch {
    console.error("[admin-bookings] unable to load booking requests");
    initialError = "Ma’lumotlar bazasiga ulanib bo‘lmadi. DATABASE_URL va migratsiyani tekshiring.";
  }

  return <AdminBookingsDashboard initialBookings={bookings} initialError={initialError} />;
}
