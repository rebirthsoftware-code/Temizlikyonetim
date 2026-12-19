/* GitHub Pages için statik dışa aktarım: GITHUB_PAGES=true ile derlenir (.github/workflows/pages.yml).
   Vercel'de bu değişken yoktur; site olağan Next.js olarak çalışır. */
const pages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"], unoptimized: pages },
  ...(pages
    ? { output: "export", trailingSlash: true, basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined }
    : {}),
};
export default nextConfig;
