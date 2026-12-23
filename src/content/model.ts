/* Sitenin düzenlenebilir içeriğinin varsayılanları ve doğrulama kuralları.
   Yönetim panelinden kaydedilen değişiklikler bu varsayılanların üzerine yazılır. */
import { asset } from "@/lib/asset";
import { locales, type Locale } from "@/i18n";

export const siteDefaults = {
  brand: "ECORA",
  tagline: "Clean Home & Green Living",
  /** WhatsApp numarası: ülke koduyla, + ve boşluk olmadan */
  whatsapp: "905000000000",
  /** Sayfada görünecek yazılışı */
  phoneText: "+90 5XX XXX XX XX",
  area: "",
  hours: "",
  /** Instagram kullanıcı adı ya da profil adresi. Boşsa sitede görünmez. */
  instagram: "",
  /** Yasal bilgiler sayfasında gösterilen işletme bilgileri. Boş kalan satır sitede görünmez. */
  legal: { owner: "", address: "", taxOffice: "", taxNo: "", mersis: "", email: "", kep: "" },
  /** Yasal metinlerin son güncellenme tarihi (GG.AA.YYYY) */
  legalUpdated: "20.12.2026",
  /** Sitenin yayındaki adresi (SEO için) */
  url: "https://temizlikyonetim.vercel.app",
};
export type Site = typeof siteDefaults;

export type ServiceMeta = { slug: string; photo: string | null; hidden?: boolean };
export const defaultServices: ServiceMeta[] = [
  { slug: "villa", photo: "/img/villa-v2.jpg" },
  { slug: "home", photo: "/img/s1.jpg" },
  { slug: "yacht", photo: "/img/yacht-v2.jpg" },
  { slug: "hotel", photo: "/img/s4.jpg" },
  { slug: "office", photo: "/img/office.jpg" },
  { slug: "construction", photo: "/img/s5.jpg" },
  { slug: "upholstery", photo: "/img/upholstery-v2.jpg" },
  { slug: "carpet", photo: "/img/s7.jpg" },
  { slug: "window", photo: "/img/window.jpg" },
];

export const defaultImages = {
  hero: "/img/hero.jpg",
  expand: "/img/yacht-v2.jpg",
  about: "/img/villa-v2.jpg",
  logo: "/img/logo.png",
  logoMark: "/img/logo-mark.png",
};
export type Images = typeof defaultImages;

export const defaultTheme = {
  paper: "#faf7ee",
  cream: "#f1edde",
  ink: "#1f2416",
  muted: "#636a55",
  olive: "#5e6e36",
  deep: "#2b3418",
  gold: "#b6955a",
  sage: "#e4ebcb",
  line: "#dcd8c4",
};
export type Theme = typeof defaultTheme;

export type Overrides = {
  site?: Record<string, unknown>;
  images?: Partial<Images>;
  theme?: Partial<Theme>;
  services?: ServiceMeta[];
  dict?: Partial<Record<Locale, Record<string, unknown>>>;
  legal?: Partial<Record<Locale, Record<string, unknown>>>;
};

export const blankService = { name: "", short: "", lead: "", intro: "", includes: [] as string[], suited: "" };

const BLOB_HOST = /^[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/;
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_TEXT = 6000;
const MAX_ITEMS = 60;

/** Yerel dosya yolu ya da panelden yüklenmiş görsel adresi mi? Başka hiçbir adres kabul edilmez. */
export function validImage(v: unknown): v is string {
  if (typeof v !== "string" || v.length > 400) return false;
  if (/^\/(img|uploads)\/[A-Za-z0-9._\-/]+$/.test(v) && !v.includes("..")) return true;
  try {
    const u = new URL(v);
    return u.protocol === "https:" && BLOB_HOST.test(u.hostname);
  } catch {
    return false;
  }
}
/** Sayfada kullanılacak görsel adresi (yerel dosyalara alt dizin öneki eklenir). */
export const img = (v: string) => (v.startsWith("/") ? asset(v) : v);

const plain = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const blank = (t: unknown): unknown =>
  typeof t === "string" ? "" : Array.isArray(t) ? [] : plain(t) ? Object.fromEntries(Object.entries(t).map(([k, v]) => [k, blank(v)])) : t;

/** Değeri şablonun biçimine uydurur: tür uyuşmuyorsa şablondaki değer kalır. Böylece bozuk veri sayfayı kıramaz. */
export function conform<T>(template: T, value: unknown): T {
  if (value === undefined || value === null) return template;
  if (typeof template === "string") return (typeof value === "string" ? value.slice(0, MAX_TEXT) : template) as T;
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) return template;
    const el = template[0];
    const out: unknown[] = [];
    for (const v of value.slice(0, MAX_ITEMS)) {
      if (el === undefined || typeof el === "string") {
        if (typeof v === "string") out.push(v.slice(0, MAX_TEXT));
      } else if (plain(el) && plain(v)) out.push(conform(blank(el), v));
    }
    return out as T;
  }
  if (plain(template)) {
    if (!plain(value)) return template;
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(template)) out[k] = conform((template as Record<string, unknown>)[k], value[k]);
    return out as T;
  }
  return template;
}

/** Sözlük birleştirme: hizmet metinlerinde panelden eklenen yeni hizmetler de kabul edilir. */
export function mergeDict<T extends { services: Record<string, typeof blankService> }>(base: T, ov: unknown): T {
  const out = conform(base, ov);
  const extra = plain(ov) && plain(ov.services) ? ov.services : {};
  const services: Record<string, typeof blankService> = { ...out.services };
  for (const [k, v] of Object.entries(extra)) {
    if (k in base.services || !SLUG.test(k) || k.length > 40) continue;
    services[k] = conform(blankService, v);
  }
  return { ...out, services };
}

/** Varsayılandan farklı olan alanları çıkarır (veritabanında yalnızca değişiklikler tutulur). */
export function diff(base: unknown, cur: unknown): unknown {
  if (plain(base) && plain(cur)) {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(cur)) {
      const d = k in base ? diff(base[k], cur[k]) : cur[k];
      if (d !== undefined) out[k] = d;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return JSON.stringify(base) === JSON.stringify(cur) ? undefined : cur;
}

const line = (v: unknown, max = 300) => (typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : "");
const httpsUrl = (v: unknown) => {
  const s = line(v, 300);
  if (!s) return "";
  try {
    return new URL(s).protocol === "https:" ? s : "";
  } catch {
    return "";
  }
};

/** Instagram: kullanıcı adı (@ecora, ecora) ya da instagram.com adresi kabul edilir; her zaman profil adresine çevrilir. */
export function instagramUrl(v: unknown) {
  let s = line(v, 200);
  if (!s) return "";
  const m = s.match(/^(?:https?:\/\/)?(?:www\.)?instagram\.com\/([^/?#]+)/i);
  if (m) s = m[1];
  else if (/[/:\s]/.test(s)) return "";
  s = s.replace(/^@/, "");
  return /^[A-Za-z0-9._]{1,30}$/.test(s) ? `https://www.instagram.com/${s}/` : "";
}
export const instagramHandle = (url: string) => {
  const m = url.match(/instagram\.com\/([^/?#]+)/i);
  return m ? `@${m[1]}` : "";
};

export function cleanSite(raw: unknown): Site {
  const s = conform(siteDefaults, raw);
  const legal = Object.fromEntries(Object.entries(s.legal).map(([k, v]) => [k, line(v)])) as Site["legal"];
  const whatsapp = s.whatsapp.replace(/\D/g, "");
  return {
    brand: line(s.brand, 40) || siteDefaults.brand,
    tagline: line(s.tagline, 80),
    whatsapp: whatsapp.length >= 8 && whatsapp.length <= 15 ? whatsapp : siteDefaults.whatsapp,
    phoneText: line(s.phoneText, 40) || siteDefaults.phoneText,
    area: line(s.area, 120),
    hours: line(s.hours, 120),
    instagram: instagramUrl(s.instagram),
    legal,
    legalUpdated: line(s.legalUpdated, 20) || siteDefaults.legalUpdated,
    url: httpsUrl(s.url).replace(/\/+$/, "") || siteDefaults.url,
  };
}

export function cleanImages(raw: unknown): Images {
  const out = { ...defaultImages };
  if (plain(raw)) for (const k of Object.keys(out) as (keyof Images)[]) if (validImage(raw[k])) out[k] = raw[k] as string;
  return out;
}

export function cleanTheme(raw: unknown): Theme {
  const out = { ...defaultTheme };
  if (plain(raw))
    for (const k of Object.keys(out) as (keyof Theme)[]) {
      const v = raw[k];
      if (typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v)) out[k] = v.toLowerCase();
    }
  return out;
}

export function cleanServices(raw: unknown): ServiceMeta[] {
  if (!Array.isArray(raw)) return defaultServices;
  const seen = new Set<string>();
  const out: ServiceMeta[] = [];
  for (const r of raw.slice(0, 30)) {
    if (!plain(r) || typeof r.slug !== "string" || !SLUG.test(r.slug) || r.slug.length > 40 || seen.has(r.slug)) continue;
    seen.add(r.slug);
    out.push({ slug: r.slug, photo: validImage(r.photo) ? r.photo : null, ...(r.hidden === true ? { hidden: true } : {}) });
  }
  return out.some((s) => !s.hidden) ? out : defaultServices;
}

export const pickLocales = (raw: unknown): Partial<Record<Locale, unknown>> =>
  plain(raw) ? Object.fromEntries(locales.filter((l) => plain(raw[l])).map((l) => [l, raw[l]])) : {};
