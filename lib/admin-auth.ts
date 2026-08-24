import { createHmac, createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "friday_hotel_admin_session";
const SESSION_DURATION_SECONDS = 8 * 60 * 60;

type SessionPayload = {
  username: string;
  expiresAt: number;
};

function config() {
  return {
    username: process.env.ADMIN_USERNAME?.trim() ?? "",
    password: process.env.ADMIN_PASSWORD ?? "",
    secret: process.env.ADMIN_SESSION_SECRET ?? "",
  };
}

function constantTimeEqual(left: string, right: string) {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function createSessionToken(username: string, secret: string) {
  const payload: SessionPayload = {
    username,
    expiresAt: Date.now() + SESSION_DURATION_SECONDS * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${encoded}.${sign(encoded, secret)}`;
}

function verifySessionToken(token: string, expectedUsername: string, secret: string) {
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature || !constantTimeEqual(signature, sign(encoded, secret))) return false;

  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Partial<SessionPayload>;
    return payload.username === expectedUsername && typeof payload.expiresAt === "number" && payload.expiresAt > Date.now();
  } catch {
    return false;
  }
}

export function isAdminAuthConfigured() {
  const { username, password, secret } = config();
  return Boolean(username && password && secret);
}

export function validateAdminCredentials(username: string, password: string) {
  const admin = config();
  if (!isAdminAuthConfigured()) return false;
  return constantTimeEqual(username, admin.username) && constantTimeEqual(password, admin.password);
}

export async function createAdminSession() {
  const admin = config();
  if (!isAdminAuthConfigured()) throw new Error("admin-auth:not-configured");
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, createSessionToken(admin.username, admin.secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
    priority: "high",
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
}

export async function isAdminAuthenticated() {
  const admin = config();
  if (!isAdminAuthConfigured()) return false;
  const token = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  return token ? verifySessionToken(token, admin.username, admin.secret) : false;
}

export function isSameOriginRequest(request: Request) {
  const origin = request.headers.get("origin");
  return !origin || origin === new URL(request.url).origin;
}
