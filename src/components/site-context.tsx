"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Images, Site } from "@/content/model";

export type SiteValue = { site: Site; images: Images; photos: Record<string, string | null> };
const Ctx = createContext<SiteValue | null>(null);

/** Tarayıcıda çalışan bileşenlere güncel site ayarlarını taşır. */
export function SiteProvider({ value, children }: { value: SiteValue; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useSite() {
  const v = useContext(Ctx);
  if (!v) throw new Error("SiteProvider eksik");
  return v;
}
