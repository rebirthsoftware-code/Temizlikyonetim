import { asset } from "@/lib/asset";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/onest";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/500.css";
import "@fontsource/tajawal/700.css";
import "@fontsource/amiri/400.css";
import "../globals.css";
import { dirOf, locales } from "@/i18n";
import { site } from "@/config/site";
import { load, type LangParams } from "@/lib/page";
import { navItems } from "@/lib/nav";
import { waLink } from "@/lib/wa";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/components/motion";
import { WhatsAppIcon } from "@/components/icons";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));
export const viewport: Viewport = { themeColor: "#2b3418" };

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { d } = await load(params);
  return {
    metadataBase: new URL(site.url),
    title: { default: d.meta.title, template: `%s | ${site.brand}` },
    description: d.meta.description,
    icons: { icon: asset("/img/logo-mark.png") },
  };
}

export default async function RootLayout({ children, params }: { children: ReactNode } & LangParams) {
  const { lang, d } = await load(params);
  const items = navItems(lang, d);
  return (
    <html lang={lang} dir={dirOf(lang)}>
      <body>
        <Providers>
          <ScrollProgress />
          <Header
            lang={lang}
            items={items}
            waMessage={d.wa.general}
            labels={{ menu: d.nav.menu, close: d.nav.close, language: d.nav.language, whatsapp: d.common.whatsappShort }}
          />
          <main>{children}</main>
          <Footer lang={lang} dict={d} items={items} />
          <a
            href={waLink(d.wa.general)}
            target="_blank"
            rel="noopener"
            aria-label={d.common.whatsapp}
            className="fixed bottom-5 end-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-deep text-paper shadow-[0_10px_30px_rgba(31,36,22,.35)] transition-transform duration-300 hover:scale-110 md:hidden"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </a>
        </Providers>
      </body>
    </html>
  );
}
