import { NextResponse } from "next/server";
import { COOKIE, cookieOptions, sameOrigin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST() {
  if (!(await sameOrigin())) return NextResponse.json({ error: "origin" }, { status: 403 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "", { ...cookieOptions, maxAge: 0 });
  return res;
}
