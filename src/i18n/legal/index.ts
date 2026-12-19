import type { Locale } from "@/i18n";
import type { LegalDict } from "./tr";

const loaders: Record<Locale, () => Promise<LegalDict>> = {
  tr: () => import("./tr").then((m) => m.default),
  en: () => import("./en").then((m) => m.default),
  ru: () => import("./ru").then((m) => m.default),
  de: () => import("./de").then((m) => m.default),
  ar: () => import("./ar").then((m) => m.default),
};

export const baseLegal = (l: Locale): Promise<LegalDict> => loaders[l]();
export type { LegalDict };
