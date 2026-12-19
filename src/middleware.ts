import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale } from "@/i18n";

/* Dil öneki olmayan adresleri ziyaretçinin tarayıcı diline göre yönlendirir. */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const saved = req.cookies.get("lang")?.value;
  const accepted = (req.headers.get("accept-language") ?? "")
    .split(",")
    .map((p) => p.split(";")[0].trim().slice(0, 2).toLowerCase());
  const lang =
    locales.find((l) => l === saved) ?? accepted.find((a) => (locales as readonly string[]).includes(a)) ?? defaultLocale;
  const url = req.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|img|favicon|robots.txt|sitemap.xml|.*\\..*).*)"] };
