import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { authenticated: false },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
  return NextResponse.json(
    { authenticated: true, username: session.u },
    { headers: { "Cache-Control": "no-store" } }
  );
}
