import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, isHttpsRequest } from "@/lib/auth";

export async function POST(request: Request) {
  const response = NextResponse.json(
    { authenticated: false },
    { headers: { "Cache-Control": "no-store" } }
  );

  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 0,
  });

  return response;
}
