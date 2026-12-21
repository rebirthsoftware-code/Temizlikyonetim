/* İçerik deposu: Vercel'e bağlanan Upstash Redis (REST) ya da yerel geliştirmede bir JSON dosyası. */
import { promises as fs } from "node:fs";
import type { Overrides } from "./model";

const KEY = "ecora:content";
/* Vercel, depoyu bağlarken değişken adlarının başına özel bir önek koyabilir (ör. STORAGE_KV_REST_API_URL);
   bu yüzden adın sonuna bakılır. */
export const envBySuffix = (...suffixes: string[]) => {
  for (const s of suffixes) {
    if (process.env[s]) return process.env[s] as string;
    const k = Object.keys(process.env).find((n) => n.endsWith(`_${s}`) && process.env[n]);
    if (k) return process.env[k] as string;
  }
  return "";
};
const url = () => envBySuffix("KV_REST_API_URL", "UPSTASH_REDIS_REST_URL");
const token = () => envBySuffix("KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_TOKEN");
/** Yalnızca redis:// adresi tanımlıysa yanlış ürün bağlanmıştır (panel REST adresi ister). */
export const redisUrlOnly = () => !url() && Object.keys(process.env).some((n) => /(^|_)REDIS_URL$/.test(n) && process.env[n]);
const file = () => (process.env.NODE_ENV !== "production" || process.env.ECORA_LOCAL === "1" ? process.env.CONTENT_FILE || "" : "");

export const storeKind = (): "redis" | "file" | null => (url() && token() ? "redis" : file() ? "file" : null);

export async function redis<T = unknown>(command: (string | number)[]): Promise<T> {
  const res = await fetch(url(), {
    method: "POST",
    headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`store ${res.status}`);
  return ((await res.json()) as { result: T }).result;
}

export async function readStore(): Promise<Overrides> {
  try {
    const kind = storeKind();
    if (kind === "redis") {
      const raw = await redis<string | null>(["GET", KEY]);
      return raw ? (JSON.parse(raw) as Overrides) : {};
    }
    if (kind === "file") return JSON.parse(await fs.readFile(file(), "utf8")) as Overrides;
  } catch {
    /* Depo okunamazsa site varsayılan içerikle açılır. */
  }
  return {};
}

export async function writeStore(data: Overrides): Promise<void> {
  const kind = storeKind();
  const json = JSON.stringify(data);
  if (kind === "redis") await redis(["SET", KEY, json]);
  else if (kind === "file") await fs.writeFile(file(), json, "utf8");
  else throw new Error("no-store");
}
