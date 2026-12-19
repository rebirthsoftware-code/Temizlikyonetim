import { NextResponse } from "next/server";
import { allowAttempt, checkPassword, COOKIE, cookieOptions, newToken, passwordReady, sameOrigin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!(await sameOrigin())) return NextResponse.json({ error: "origin" }, { status: 403 });
  if (!passwordReady()) return NextResponse.json({ error: "setup" }, { status: 503 });
  if (!(await allowAttempt())) return NextResponse.json({ error: "rate" }, { status: 429 });
  const body = (await req.json().catch(() => null)) as { password?: unknown } | null;
  const given = typeof body?.password === "string" ? body.password.slice(0, 200) : "";
  if (!checkPassword(given)) return NextResponse.json({ error: "wrong" }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, newToken(), cookieOptions);
  return res;
}
