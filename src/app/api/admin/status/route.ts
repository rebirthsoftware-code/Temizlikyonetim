import { NextResponse } from "next/server";
import { isAdmin, passwordReady } from "@/lib/admin-auth";
import { redisUrlOnly, storeKind } from "@/content/store";
import { uploadKind } from "@/lib/upload";

export const dynamic = "force-dynamic";

/** Panelin açılışta sorduğu durum: kurulum tamam mı, oturum açık mı? Gizli bilgi döndürmez. */
export async function GET() {
  return NextResponse.json(
    { password: passwordReady(), store: storeKind() !== null, uploads: uploadKind() !== null, redisUrlOnly: redisUrlOnly(), loggedIn: await isAdmin() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
