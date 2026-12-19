import type { MetadataRoute } from "next";
import { locales } from "@/i18n";
import { getContent } from "@/content";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { site, services } = await getContent();
  const paths = ["", "/services", ...services.map((s) => `/services/${s.slug}`), "/eco", "/about", "/process", "/contact", "/privacy", "/legal"];
  return locales.flatMap((l) => paths.map((p) => ({ url: `${site.url}/${l}${p}`, changeFrequency: "monthly" as const })));
}
