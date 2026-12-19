/* Yönetim paneli oturumu: şifre ortam değişkeninde durur, oturum imzalı ve yalnızca sunucunun okuyabildiği bir çerezdedir. */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redis, storeKind } from "@/content/store";

export const COOKIE = "ecora_admin";
const HOURS = 8;
const MIN_PASSWORD = 10;
const MAX_TRIES = 5;
const WINDOW_SECONDS = 15 * 60;

const password = () => process.env.ADMIN_PASSWORD ?? "";
export const passwordReady = () => password().length >= MIN_PASSWORD;
const sha = (v: string) => createHash("sha256").update(v).digest();
const key = () => sha(`ecora-session:${password()}:${process.env.ADMIN_SECRET ?? ""}`);
const sign = (v: string) => createHmac("sha256", key()).update(v).digest("hex");
const same = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

export const checkPassword = (given: string) => passwordReady() && same(sha(given), sha(password()));

export function newToken() {
  const exp = String(Date.now() + HOURS * 3600_000);
  return `${exp}.${sign(exp)}`;
}
function validToken(token: string | undefined) {
  if (!token || !passwordReady()) return false;
  const [exp, mac] = token.split(".");
  if (!exp || !mac || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  return same(Buffer.from(mac), Buffer.from(sign(exp)));
}

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: HOURS * 3600,
};

export async function isAdmin() {
  return validToken((await cookies()).get(COOKIE)?.value);
}

/** Değişiklik yapan isteklerin panelin kendi adresinden geldiğini doğrular (CSRF önlemi). */
export async function sameOrigin() {
  const h = await headers();
  const origin = h.get("origin");
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const memory = new Map<string, { n: number; until: number }>();
/** Aynı adresten 15 dakikada en çok 5 şifre denemesi. */
export async function allowAttempt() {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const id = `ecora:login:${createHash("sha256").update(ip).digest("hex").slice(0, 32)}`;
  if (storeKind() === "redis") {
    try {
      const n = await redis<number>(["INCR", id]);
      if (n === 1) await redis(["EXPIRE", id, WINDOW_SECONDS]);
      return n <= MAX_TRIES;
    } catch {
      /* depo yanıt vermezse bellekteki sayaca düşülür */
    }
  }
  const now = Date.now();
  const cur = memory.get(id);
  if (!cur || cur.until < now) {
    memory.set(id, { n: 1, until: now + WINDOW_SECONDS * 1000 });
    return true;
  }
  cur.n += 1;
  return cur.n <= MAX_TRIES;
}
