import type { Dict as Base } from "./tr";

export type ServiceText = Base["services"]["home"];
/** Hizmet metinleri panelden eklenebildiği için anahtarları serbesttir. */
export type Dict = Omit<Base, "services"> & { services: Record<string, ServiceText> };

export const locales = ["tr", "en", "ru", "de", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";

export const localeNames: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
  ru: "Русский",
  de: "Deutsch",
  ar: "العربية",
};

const loaders: Record<Locale, () => Promise<Base>> = {
  tr: () => import("./tr").then((m) => m.default),
  en: () => import("./en").then((m) => m.default),
  ru: () => import("./ru").then((m) => m.default),
  de: () => import("./de").then((m) => m.default),
  ar: () => import("./ar").then((m) => m.default),
};

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
/** Koddaki varsayılan metinler. Sayfalar birleştirilmiş hâlini @/content üzerinden okur. */
export const baseDict = (l: Locale): Promise<Dict> => loaders[l]();
