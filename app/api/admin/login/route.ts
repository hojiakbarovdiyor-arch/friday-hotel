import { createAdminSession, isAdminAuthConfigured, isSameOriginRequest, validateAdminCredentials } from "@/lib/admin-auth";

export const runtime = "nodejs";

const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function requestIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return Response.json({ ok: false, code: "ORIGIN" }, { status: 403 });
  if (!isAdminAuthConfigured()) return Response.json({ ok: false, code: "NOT_CONFIGURED" }, { status: 503 });

  const ip = requestIp(request);
  const now = Date.now();
  const current = attempts.get(ip);
  if (current && current.resetAt > now && current.count >= MAX_ATTEMPTS) return Response.json({ ok: false, code: "RATE_LIMIT" }, { status: 429 });

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return Response.json({ ok: false, code: "INVALID" }, { status: 400 });
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) return Response.json({ ok: false, code: "INVALID" }, { status: 400 });

  const body = input as Record<string, unknown>;
  const username = typeof body.username === "string" ? body.username.trim().slice(0, 100) : "";
  const password = typeof body.password === "string" ? body.password.slice(0, 200) : "";
  if (!validateAdminCredentials(username, password)) {
    const next = current && current.resetAt > now ? { count: current.count + 1, resetAt: current.resetAt } : { count: 1, resetAt: now + WINDOW_MS };
    attempts.set(ip, next);
    return Response.json({ ok: false, code: "INVALID_CREDENTIALS" }, { status: 401 });
  }

  attempts.delete(ip);
  await createAdminSession();
  return Response.json({ ok: true });
}
