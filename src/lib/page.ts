import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, locales, type Locale } from "@/i18n";
import { getContent, getDict, getSite } from "@/content";

export type LangParams = { params: Promise<{ lang: string }> };

/** Adresteki dili doğrular; o dilin metinlerini ve site ayarlarını getirir. */
export async function load(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [d, content] = await Promise.all([getDict(lang), getContent()]);
  return { lang: lang as Locale, d, ...content };
}

/** Sayfa başlığı, açıklaması ve dil alternatifleri. */
export async function pageMeta(lang: Locale, path: string, title: string, description: string): Promise<Metadata> {
  const site = await getSite();
  const canonical = `/${lang}${path}`;
  const fullTitle = path ? `${title} | ${site.brand}` : title;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/tr${path}`,
      },
    },
    openGraph: {
      title: fullTitle, description, type: "website", locale: lang, siteName: site.brand,
      url: canonical, images: [{ url: "/img/logo.png", alt: site.brand }],
    },
  };
}
