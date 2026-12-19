import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDict, isLocale, locales, type Locale } from "@/i18n";
import { site } from "@/config/site";

export type LangParams = { params: Promise<{ lang: string }> };

/** Adresteki dili doğrular ve o dilin metinlerini getirir. */
export async function load(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang: lang as Locale, d: await getDict(lang) };
}

/** Sayfa başlığı, açıklaması ve dil alternatifleri. */
export function pageMeta(lang: Locale, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
    },
    openGraph: { title: `${title} | ${site.brand}`, description, type: "website", locale: lang, siteName: site.brand },
  };
}
