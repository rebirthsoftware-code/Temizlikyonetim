/* Görsellerin adresi.
   - GitHub Pages'te site bir alt klasörde yayınlanır; yollara o önek eklenir.
   - Vercel'de depodaki görseller (public/img) Vercel'in kotasını harcamamak için GitHub Pages yayınından çekilir.
     Adres NEXT_PUBLIC_IMAGE_BASE değişkeniyle değiştirilebilir; boş bırakılırsa ("") görseller yine Vercel'den gelir. */
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const IMAGE_HOST = "https://rebirthsoftware-code.github.io";
const remote = process.env.NEXT_PUBLIC_IMAGE_BASE ?? (process.env.VERCEL ? `${IMAGE_HOST}/Temizlikyonetim` : "");

export const asset = (path: string) => (!base && remote && path.startsWith("/img/") ? `${remote}${path}` : `${base}${path}`);
