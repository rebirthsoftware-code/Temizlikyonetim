/* İçerik deposu: Vercel'e bağlanan Upstash Redis (REST) ya da yerel geliştirmede bir JSON dosyası. */
import { promises as fs } from "node:fs";
import type { Overrides } from "./model";

const KEY = "ecora:content";
const url = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const token = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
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
