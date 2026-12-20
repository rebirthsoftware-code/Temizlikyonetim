/* GitHub Pages için statik dışa aktarım: GITHUB_PAGES=true ile derlenir (.github/workflows/pages.yml).
   Vercel'de bu değişken yoktur; site olağan Next.js olarak çalışır. */
const pages = process.env.GITHUB_PAGES === "true";
const dev = process.env.NODE_ENV === "development";

/* Güvenlik başlıkları (Vercel ve kendi sunucunuzda geçerlidir; GitHub Pages başlık gönderemez,
   orada yalnızca layout içindeki <meta> politikası çalışır). */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com",
  "font-src 'self' data:",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  /* Eski telefon tarayıcıları için: bu paketler de hedef tarayıcı listesine göre dönüştürülür. */
  transpilePackages: ["motion", "framer-motion", "motion-dom", "motion-utils", "lenis"],
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: pages,
    /* Panelden yüklenen görseller Vercel Blob üzerinde durur. */
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  ...(pages
    ? { output: "export", trailingSlash: true, basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined }
    : {
        headers: async () => [
          { source: "/:path*", headers: securityHeaders },
          { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
        ],
      }),
};
export default nextConfig;
