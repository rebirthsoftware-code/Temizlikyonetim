/* Sayfaların okuduğu içerik: varsayılanlar + yönetim panelinden kaydedilen değişiklikler. */
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { baseDict, type Dict, type Locale } from "@/i18n";
import { baseLegal, type LegalDict } from "@/i18n/legal";
import { blankService, cleanImages, cleanServices, cleanSite, cleanTheme, conform, img, mergeDict, type Overrides } from "./model";
import { readStore, storeKind } from "./store";

export const CONTENT_TAG = "content";
const cached = unstable_cache(readStore, ["ecora-content"], { tags: [CONTENT_TAG] });
/** Depo bağlı değilse (ör. GitHub Pages) doğrudan varsayılanlar kullanılır. */
export const getOverrides = cache(async (): Promise<Overrides> => (storeKind() ? cached() : {}));

export const getContent = cache(async () => {
  const ov = await getOverrides();
  const images = cleanImages(ov.images);
  const all = cleanServices(ov.services);
  return {
    site: cleanSite(ov.site),
    theme: cleanTheme(ov.theme),
    images: Object.fromEntries(Object.entries(images).map(([k, v]) => [k, img(v)])) as typeof images,
    /** Sitede görünen hizmetler, sırasıyla */
    services: all.filter((s) => !s.hidden).map((s) => ({ slug: s.slug, photo: s.photo ? img(s.photo) : null })),
  };
});
export type Content = Awaited<ReturnType<typeof getContent>>;
export const getSite = async () => (await getContent()).site;

export const getDict = cache(async (lang: Locale): Promise<Dict> => {
  const [ov, { services }] = await Promise.all([getOverrides(), getContent()]);
  const d = mergeDict(await baseDict(lang), ov.dict?.[lang]);
  const tr = lang === "tr" ? d : mergeDict(await baseDict("tr"), ov.dict?.tr);
  /* Panelden eklenen hizmetin bu dilde metni yoksa Türkçesi gösterilir. */
  for (const { slug } of services) {
    const t = d.services[slug];
    if (!t || !t.name) d.services[slug] = tr.services[slug]?.name ? tr.services[slug] : { ...blankService, name: slug };
  }
  return d;
});

export const getLegal = cache(async (lang: Locale): Promise<LegalDict> => conform(await baseLegal(lang), (await getOverrides()).legal?.[lang]));
