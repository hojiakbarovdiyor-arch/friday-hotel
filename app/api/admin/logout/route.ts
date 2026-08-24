import { clearAdminSession, isSameOriginRequest } from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return Response.json({ ok: false }, { status: 403 });
  await clearAdminSession();
  return Response.json({ ok: true });
}
