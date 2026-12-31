import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/onest";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/500.css";
import "@fontsource/tajawal/700.css";
import "@fontsource/amiri/400.css";
import "../globals.css";
import { dirOf, locales } from "@/i18n";
import { load, type LangParams } from "@/lib/page";
import { navItems } from "@/lib/nav";
import { waLink } from "@/lib/wa";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import { getLegal } from "@/content";
import { ScrollProgress } from "@/components/motion";
import { InstagramIcon, WhatsAppLogo } from "@/components/icons";

/* Geçersiz dil adresleri load() içinde 404 olur. */
export const dynamicParams = true;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));
/* İçerik güvenlik politikası. GitHub Pages yanıt başlığı gönderemediği için <meta> olarak da yazılır;
   Vercel'de aynı politika next.config.mjs içindeki başlıklarla gelir. */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com https://rebirthsoftware-code.github.io",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");

const failsafe =
  "(function(){try{if(window.top!==window.self)window.top.location=window.self.location}catch(e){}var d=document.documentElement;function f(){if(!window.__ecoraReady&&d.className.indexOf('fallback')<0)d.className+=' fallback'}" +
  "window.addEventListener('error',function(e){if(e&&e.message)f()});setTimeout(f,6000)})()";
const noJs =
  ".preloader,.curtain{display:none!important}[style*=\"opacity:0\"]{opacity:1!important}" +
  "[style*=\"translateY\"],[style*=\"scale\"]{transform:none!important}[style*=\"clip-path\"]{clip-path:none!important}";

export const viewport: Viewport = { themeColor: "#2b3418" };

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { d, site } = await load(params);
  return {
    metadataBase: new URL(site.url),
    title: { default: d.meta.title, template: `%s | ${site.brand}` },
    description: d.meta.description,
    icons: {
      icon: { url: "/ecora.png", sizes: "288x288", type: "image/png" },
      apple: "/ecora.png",
    },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
    referrer: "strict-origin-when-cross-origin",
  };
}

export default async function RootLayout({ children, params }: { children: ReactNode } & LangParams) {
  const { lang, d, site, images, services, theme } = await load(params);
  const items = navItems(lang, d);
  const photos = Object.fromEntries(services.map((s) => [s.slug, s.photo]));
  /* Panelden değiştirilen renkler tema değişkenlerinin üzerine yazılır. */
  const colors = Object.fromEntries(Object.entries(theme).map(([k, v]) => [`--color-${k}`, v])) as React.CSSProperties;
  const legal = await getLegal(lang);
  return (
    <html lang={lang} dir={dirOf(lang)} style={colors}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={csp} />
        {/* Betikler yüklenemez ya da eski bir tarayıcıda hata verirse sayfa açılış perdesinde takılı kalmasın:
            birkaç saniye içinde çalışmadıysa içerik animasyonsuz gösterilir (kurallar globals.css içinde).
            İlk satır, sitenin başka bir sayfanın içine gömülmesini (clickjacking) engeller. */}
        <script dangerouslySetInnerHTML={{ __html: failsafe }} />
        <noscript>
          <style>{noJs}</style>
        </noscript>
      </head>
      <body>
        <Providers value={{ site, images, photos }}>
          <Preloader />
          <Cursor />
          <ScrollProgress />
          <Header
            lang={lang}
            items={items}
            waMessage={d.wa.general}
            labels={{ menu: d.nav.menu, close: d.nav.close, language: d.nav.language, whatsapp: d.common.whatsappShort }}
          />
          <main>{children}</main>
          <Footer lang={lang} dict={d} items={items} legal={legal.nav} />
          {site.instagram && (
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="fixed bottom-[88px] end-5 z-30 md:bottom-[100px] md:end-8 grid h-14 w-14 place-items-center rounded-full bg-deep text-paper shadow-[0_10px_30px_rgba(31,36,22,.35)] transition-transform duration-300 hover:scale-110"
            >
              <InstagramIcon className="h-7 w-7" />
            </a>
          )}
          <a
            href={waLink(site.whatsapp, d.wa.general)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={d.common.whatsapp}
            className="fixed bottom-5 end-5 z-30 md:bottom-8 md:end-8 grid h-14 w-14 place-items-center rounded-full bg-deep text-paper shadow-[0_10px_30px_rgba(31,36,22,.35)] transition-transform duration-300 hover:scale-110"
          >
            <WhatsAppLogo className="h-7 w-7" />
          </a>
        </Providers>
      </body>
    </html>
  );
}
