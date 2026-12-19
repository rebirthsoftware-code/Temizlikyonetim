import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { baseDict, locales } from "@/i18n";
import { baseLegal } from "@/i18n/legal";
import { CONTENT_TAG } from "@/content";
import { cleanImages, cleanServices, cleanSite, cleanTheme, conform, defaultImages, defaultServices, defaultTheme, diff, mergeDict, pickLocales, siteDefaults, type Overrides } from "@/content/model";
import { readStore, storeKind, writeStore } from "@/content/store";
import { isAdmin, sameOrigin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";
const MAX_BODY = 600_000;

const bases = async () => ({
  dict: Object.fromEntries(await Promise.all(locales.map(async (l) => [l, await baseDict(l)]))),
  legal: Object.fromEntries(await Promise.all(locales.map(async (l) => [l, await baseLegal(l)]))),
});

/** Panelin düzenleme ekranı için: varsayılanlar ve kayıtlı değişiklikler. */
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "auth" }, { status: 401 });
  const b = await bases();
  return NextResponse.json(
    { base: { site: siteDefaults, images: defaultImages, theme: defaultTheme, services: defaultServices, ...b }, overrides: await readStore() },
    { headers: { "Cache-Control": "no-store" } },
  );
}

/** Gelen veriyi alan alan doğrular, yalnızca varsayılandan farklı olanları saklar ve siteyi yeniler. */
export async function PUT(req: Request) {
  if (!(await sameOrigin())) return NextResponse.json({ error: "origin" }, { status: 403 });
  if (!(await isAdmin())) return NextResponse.json({ error: "auth" }, { status: 401 });
  if (!storeKind()) return NextResponse.json({ error: "setup" }, { status: 503 });
  const text = await req.text();
  if (text.length > MAX_BODY) return NextResponse.json({ error: "size" }, { status: 413 });
  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "json" }, { status: 400 });
  }
  if (typeof raw !== "object" || raw === null) return NextResponse.json({ error: "json" }, { status: 400 });

  const b = await bases();
  const rawDict = pickLocales(raw.dict);
  const rawLegal = pickLocales(raw.legal);
  const services = cleanServices(raw.services);
  const out: Overrides = {
    site: diff(siteDefaults, cleanSite(raw.site)) as Overrides["site"],
    images: diff(defaultImages, cleanImages(raw.images)) as Overrides["images"],
    theme: diff(defaultTheme, cleanTheme(raw.theme)) as Overrides["theme"],
    services: diff(defaultServices, services) ? services : undefined,
    dict: {},
    legal: {},
  };
  const keep = new Set(services.map((s) => s.slug));
  for (const l of locales) {
    const merged = mergeDict(b.dict[l], rawDict[l]);
    for (const k of Object.keys(merged.services)) if (!(k in b.dict[l].services) && !keep.has(k)) delete merged.services[k];
    const d = diff(b.dict[l], merged);
    if (d) out.dict![l] = d as Record<string, unknown>;
    const g = diff(b.legal[l], conform(b.legal[l], rawLegal[l]));
    if (g) out.legal![l] = g as Record<string, unknown>;
  }
  try {
    await writeStore(JSON.parse(JSON.stringify(out)));
  } catch {
    return NextResponse.json({ error: "store" }, { status: 502 });
  }
  revalidateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, overrides: out });
}
