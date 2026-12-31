import type { MetadataRoute } from "next";
import { getSite } from "@/content";

export const revalidate = 3600;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSite();
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }, sitemap: [`${site.url}/sitemap.xml`, `${site.url}/tr/sitemap.xml`] };
}
