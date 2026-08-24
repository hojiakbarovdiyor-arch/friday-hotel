import { bookingStatuses, type BookingStatus } from "@/data/booking-record";
import { isAdminAuthenticated, isSameOriginRequest } from "@/lib/admin-auth";
import { listBookingRequests, updateBookingStatus } from "@/lib/booking-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const statusSet = new Set<string>(bookingStatuses);
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function GET() {
  if (!await isAdminAuthenticated()) return Response.json({ ok: false }, { status: 401 });
  try {
    const bookings = await listBookingRequests();
    return Response.json({ ok: true, bookings }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("[admin-bookings] unable to load booking requests");
    return Response.json({ ok: false, code: "STORAGE" }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  if (!isSameOriginRequest(request)) return Response.json({ ok: false }, { status: 403 });
  if (!await isAdminAuthenticated()) return Response.json({ ok: false }, { status: 401 });

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) return Response.json({ ok: false }, { status: 400 });
  const body = input as Record<string, unknown>;
  const id = typeof body.id === "string" ? body.id : "";
  const status = typeof body.status === "string" ? body.status : "";
  if (!uuidPattern.test(id) || !statusSet.has(status)) return Response.json({ ok: false }, { status: 400 });

  try {
    const booking = await updateBookingStatus(id, status as BookingStatus);
    return booking ? Response.json({ ok: true, booking }) : Response.json({ ok: false }, { status: 404 });
  } catch {
    console.error("[admin-bookings] unable to update booking status");
    return Response.json({ ok: false, code: "STORAGE" }, { status: 503 });
  }
}
