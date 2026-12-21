/* Görsel yükleme: Vercel Blob ya da yerel geliştirmede public/uploads klasörü. */
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { put } from "@vercel/blob";
import { envBySuffix } from "@/content/store";

const blobToken = () => envBySuffix("BLOB_READ_WRITE_TOKEN");

const local = () => (process.env.NODE_ENV !== "production" || process.env.ECORA_LOCAL === "1") && process.env.UPLOAD_LOCAL === "1";
export const uploadKind = (): "blob" | "local" | null => (blobToken() ? "blob" : local() ? "local" : null);

export const MAX_BYTES = 4 * 1024 * 1024;

/** Dosya uzantısına değil içeriğin ilk baytlarına bakar; yalnızca JPEG, PNG ve WebP kabul edilir (SVG betik taşıyabildiği için yok). */
export function sniff(b: Uint8Array): { ext: string; type: string } | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", type: "image/jpeg" };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: "png", type: "image/png" };
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50)
    return { ext: "webp", type: "image/webp" };
  return null;
}

export async function saveImage(bytes: Uint8Array, kind: { ext: string; type: string }): Promise<string> {
  const name = `${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.${kind.ext}`;
  if (uploadKind() === "blob") {
    const blob = await put(`site/${name}`, Buffer.from(bytes), { access: "public", contentType: kind.type, addRandomSuffix: false, token: blobToken() });
    return blob.url;
  }
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), bytes);
  return `/uploads/${name}`;
}
