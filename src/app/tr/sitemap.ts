import type { MetadataRoute } from "next";
import sitemap from "../sitemap";

export const dynamic = "force-static";
export const revalidate = 3600;

export default async function turkishSitemap(): Promise<MetadataRoute.Sitemap> {
  // /tr ana sayfası, /tr/ URL ön ekinin dışında kalır ve kök haritada yer alır.
  return (await sitemap()).filter(({ url }) => new URL(url).pathname.startsWith("/tr/"));
}
