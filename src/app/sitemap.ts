import type { MetadataRoute } from "next";
import { locales } from "@/i18n";
import { serviceSlugs, site } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", ...serviceSlugs.map((s) => `/services/${s}`), "/eco", "/about", "/process", "/contact", "/privacy", "/legal"];
  return locales.flatMap((l) => paths.map((p) => ({ url: `${site.url}/${l}${p}`, changeFrequency: "monthly" as const })));
}
