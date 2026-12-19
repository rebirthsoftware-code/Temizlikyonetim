import type { Dict } from "./tr";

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

const loaders: Record<Locale, () => Promise<Dict>> = {
  tr: () => import("./tr").then((m) => m.default),
  en: () => import("./en").then((m) => m.default),
  ru: () => import("./ru").then((m) => m.default),
  de: () => import("./de").then((m) => m.default),
  ar: () => import("./ar").then((m) => m.default),
};

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
export const getDict = (l: Locale): Promise<Dict> => loaders[l]();
export type { Dict };
