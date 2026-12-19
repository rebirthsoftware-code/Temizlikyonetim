/** GitHub Pages'te site bir alt klasörde yayınlanır; görsel yollarına o önek eklenir. Vercel'de önek boştur. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
