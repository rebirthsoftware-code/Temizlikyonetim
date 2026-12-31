import Image from "next/image";
import Link from "next/link";
import { load, pageMeta, type LangParams } from "@/lib/page";
import Bubbles from "@/components/Bubbles";
import Gallery from "@/components/Gallery";
import Liquid from "@/components/Liquid";
import VelocityMarquee from "@/components/VelocityMarquee";
import WaButton from "@/components/WaButton";
import { Arrow } from "@/components/icons";
import { Lines, Magnetic, Parallax, Reveal, Stagger, StaggerItem, Unveil } from "@/components/motion";
import { FinalCta } from "@/components/sections";

export async function generateMetadata({ params }: LangParams) {
  const { lang, d } = await load(params);
  return pageMeta(lang, "", d.meta.title, d.meta.description);
}

export default async function Home({ params }: LangParams) {
  const { lang, d, site, images, services } = await load(params);
  const h = d.home;
  const rows = services.map(({ slug }) => ({
    slug,
    name: d.services[slug].name,
    short: d.services[slug].short,
    href: `/${lang}/services/${slug}`,
  }));

  const business = {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.brand,
    url: `${site.url}/tr`,
    logo: `${site.url}/ecora.png`,
    areaServed: site.area || "Bodrum",
    ...(site.instagram && { sameAs: [site.instagram] }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: d.nav.services,
      itemListElement: rows.map(({ name, href }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, url: site.url + href },
      })),
    },
  };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [business, {
      "@type": "WebSite",
      name: site.brand,
      url: `${site.url}/`,
      publisher: { "@id": business["@id"] },
    }],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      {/* Açılış */}
      <section className="relative overflow-hidden pt-[112px] md:pt-[130px]">
        <Liquid />
        <Bubbles count={4} leaves={2} />
        <div className="wrap relative grid items-center gap-12 pb-16 md:pb-24 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <Reveal y={12} hero>
              <p className="eyebrow">{h.hero.eyebrow}</p>
            </Reveal>
            <h1 className="mt-6 text-[clamp(36px,5vw,76px)] !font-bold leading-[1.04] rtl:leading-[1.4]">
              <Lines lines={h.hero.title} delay={0.25} hero />
            </h1>
            <Reveal delay={0.75} hero>
              <p className="mt-8 max-w-[48ch] text-lg text-muted md:text-xl">{h.hero.sub}</p>
            </Reveal>
            <Reveal delay={0.9} hero className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <WaButton message={d.wa.general}>{h.hero.cta}</WaButton>
              </Magnetic>
              <Link href={`/${lang}/services`} className="btn btn-ghost">
                <span>{h.hero.cta2}</span>
                <Arrow />
              </Link>
            </Reveal>
          </div>

          <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
            <Unveil delay={0.35} hero className="arch relative aspect-[4/5] overflow-hidden bg-sage">
              <Parallax amount={40} className="absolute -inset-y-[12%] inset-x-0">
                <Image src={images.hero} alt="" fill priority sizes="(min-width: 1024px) 460px, 90vw" className="object-cover" />
              </Parallax>
            </Unveil>
            <div aria-hidden className="absolute -bottom-8 -start-6 grid h-[136px] w-[136px] place-items-center rounded-full bg-paper shadow-xl md:-start-12 md:h-[160px] md:w-[160px]">
              <svg viewBox="0 0 200 200" direction="ltr" style={{ direction: "ltr" }} className="spin-slow absolute inset-0 h-full w-full text-deep">
                <defs>
                  <path id="badge" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
                </defs>
                <text fontSize="15.5" letterSpacing="4.6" fill="currentColor" style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}>
                  <textPath href="#badge">{`${site.brand} · ${site.tagline.replace(/\s*&\s*/g, " · ")} · `.toUpperCase()}</textPath>
                </text>
              </svg>
              <Image src={images.logoMark} alt="" width={300} height={178} className="h-auto w-[58px]" />
            </div>
          </div>
        </div>
      </section>

      <VelocityMarquee words={rows.map((r) => r.name)} />

      {/* Tanıtım */}
      <section className="wrap py-24 md:py-36">
        <Reveal y={12}>
          <p className="eyebrow">{h.intro.eyebrow}</p>
        </Reveal>
        <h2 className="mt-8 max-w-[18ch] text-[clamp(40px,6vw,88px)] !font-semibold leading-[1.02] rtl:leading-[1.4]">
          <Lines lines={[h.intro.title]} onView />
        </h2>
        <Reveal y={16} delay={0.15}>
          <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-muted md:text-xl">{h.intro.text}</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-x-16 gap-y-10 border-t border-line pt-10 sm:grid-cols-2">
          <StaggerItem>
            <h3 className="font-display text-[clamp(26px,2.6vw,38px)] font-medium leading-tight">{h.options.std.t}</h3>
            <p className="mt-3 max-w-[38ch] text-[16px] leading-relaxed text-muted">{h.options.std.d}</p>
          </StaggerItem>
          <StaggerItem>
            <h3 className="flex items-center gap-3 font-display text-[clamp(26px,2.6vw,38px)] font-medium leading-tight">
              {h.options.eco.t}
              <svg viewBox="0 0 24 24" aria-hidden className="h-[0.8em] w-[0.8em] flex-none text-olive" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 4C10 4 5 9 5 15c0 1.6.5 3 1.2 4C13 19 20 14 20 4z" fill="currentColor" fillOpacity=".18" />
                <path d="M4 20c2.5-5 6.5-9 12-12" />
              </svg>
            </h3>
            <p className="mt-3 max-w-[38ch] text-[16px] leading-relaxed text-muted">{h.options.eco.d}</p>
          </StaggerItem>
        </Stagger>
      </section>

      {/* Hizmetler: yatay akan galeri */}
      <Gallery
        cards={rows}
        cursor={d.common.details}
        head={
          <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
            <div>
              <Reveal y={12}>
                <p className="eyebrow">{h.services.eyebrow}</p>
              </Reveal>
              <h2 className="mt-4 max-w-[20ch] text-[clamp(30px,3.5vw,54px)] leading-[1.05] rtl:leading-[1.4]">
                <Lines lines={[h.services.title]} onView />
              </h2>
            </div>
            <Reveal delay={0.1} className="grid justify-items-start gap-5">
              <p className="max-w-[52ch] text-muted">{h.services.text}</p>
              <Link href={`/${lang}/services`} className="btn btn-ghost">
                <span>{d.common.allServices}</span>
                <Arrow />
              </Link>
            </Reveal>
          </div>
        }
      />

      <FinalCta title={h.final.title} sub={h.final.sub} cta={h.final.cta} message={d.wa.general} />
    </>
  );
}
