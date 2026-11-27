import { NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE,
  checkLoginRateLimit,
  clearLoginFailures,
  createSessionToken,
  getClientIp,
  isHttpsRequest,
  recordFailedLogin,
  verifyAdminCredentials,
} from "@/lib/auth";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkLoginRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many login attempts. Try again in ${Math.ceil(rate.retryAfterSeconds / 60)} min.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  try {
    const body = (await request.json()) as {
      username?: string;
      password?: string;
    };

    const username = typeof body.username === "string" ? body.username : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!username.trim() || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const valid = verifyAdminCredentials(username, password);
    if (!valid) {
      recordFailedLogin(ip);
      // Slight fixed delay to further slow brute-force guesses
      await new Promise((r) => setTimeout(r, 300));
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    clearLoginFailures(ip);
    const token = createSessionToken(username.trim());
    const response = NextResponse.json(
      { authenticated: true, username: username.trim() },
      { headers: { "Cache-Control": "no-store" } }
    );

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "strict",
      secure: isHttpsRequest(request),
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Authentication service error." },
      { status: 500 }
    );
  }
}
