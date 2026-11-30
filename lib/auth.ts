import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "cove_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

interface SessionPayload {
  u: string;
  exp: number;
  jti: string;
}

// In-memory brute-force rate limiter (per IP: max 5 failures per 15 min)
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const attemptStore = new Map<string, { count: number; resetAt: number }>();

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET is not securely configured.");
  }
  return secret;
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) {
    // Burn comparable time before returning false
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(
  username: string,
  password: string
): boolean {
  const expectedUser = process.env.ADMIN_USERNAME;
  const storedHash = process.env.ADMIN_PASSWORD_HASH;
  if (!expectedUser || !storedHash || !storedHash.includes(":")) {
    return false;
  }

  const [salt, expectedHex] = storedHash.split(":");
  if (!salt || !expectedHex) return false;

  const userOk = safeEqual(username.trim(), expectedUser);
  const derived = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHex, "hex");
  const passOk =
    derived.length === expectedBuf.length &&
    crypto.timingSafeEqual(derived, expectedBuf);

  return userOk && passOk;
}

export function createSessionToken(username: string): string {
  const payload: SessionPayload = {
    u: username,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    jti: crypto.randomBytes(16).toString("hex"),
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, providedSig] = parts;

  try {
    const expectedSig = crypto
      .createHmac("sha256", getAuthSecret())
      .update(encoded)
      .digest("base64url");

    if (!safeEqual(providedSig, expectedSig)) return null;

    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;

    if (
      !payload.u ||
      typeof payload.exp !== "number" ||
      payload.exp < Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    const expectedUser = process.env.ADMIN_USERNAME;
    if (!expectedUser || !safeEqual(payload.u, expectedUser)) return null;

    return payload;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

/**
 * Verifies same-origin header (CSRF defense) + valid signed HttpOnly session cookie.
 */
export async function requireAdminApiAuth(
  request: Request
): Promise<SessionPayload | null> {
  const origin = request.headers.get("origin");
  const candidateHosts = [
    request.headers.get("x-forwarded-host"),
    request.headers.get("host"),
  ]
    .filter((h): h is string => Boolean(h))
    .map((h) => h.split(",")[0].trim().toLowerCase());

  if (origin && candidateHosts.length > 0) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      if (!candidateHosts.includes(originHost)) {
        return null;
      }
    } catch {
      return null;
    }
  }

  return getAdminSession();
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "local";
}

export function checkLoginRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const entry = attemptStore.get(ip);
  if (!entry || entry.resetAt <= now) {
    attemptStore.delete(ip);
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (entry.count >= MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordFailedLogin(ip: string): void {
  const now = Date.now();
  const entry = attemptStore.get(ip);
  if (!entry || entry.resetAt <= now) {
    attemptStore.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    attemptStore.set(ip, { count: entry.count + 1, resetAt: entry.resetAt });
  }
}

export function clearLoginFailures(ip: string): void {
  attemptStore.delete(ip);
}

export function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return request.url.startsWith("https://");
}

export const SESSION_MAX_AGE = SESSION_TTL_SECONDS;
