import { NextResponse } from "next/server";
import { isAdmin, sameOrigin } from "@/lib/admin-auth";
import { MAX_BYTES, saveImage, sniff, uploadKind } from "@/lib/upload";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!(await sameOrigin())) return NextResponse.json({ error: "origin" }, { status: 403 });
  if (!(await isAdmin())) return NextResponse.json({ error: "auth" }, { status: 401 });
  if (!uploadKind()) return NextResponse.json({ error: "setup" }, { status: 503 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "file" }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "size" }, { status: 413 });
  const bytes = new Uint8Array(await file.arrayBuffer());
  const kind = sniff(bytes);
  if (!kind) return NextResponse.json({ error: "type" }, { status: 415 });
  try {
    return NextResponse.json({ url: await saveImage(bytes, kind) });
  } catch {
    return NextResponse.json({ error: "store" }, { status: 502 });
  }
}
