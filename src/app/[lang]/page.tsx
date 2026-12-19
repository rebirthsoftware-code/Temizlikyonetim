import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import { serviceSlugs } from "@/config/site";
import { load, type LangParams } from "@/lib/page";
import { serviceMessage } from "@/lib/wa";
import Bubbles from "@/components/Bubbles";
import Compare from "@/components/Compare";
import ServiceList from "@/components/ServiceList";
import WaButton from "@/components/WaButton";
import { Arrow } from "@/components/icons";
import { Counter, DrawLine, Lines, Magnetic, Parallax, Reveal, ScrollWords, Stagger, StaggerItem, Unveil } from "@/components/motion";
import { FinalCta, Marquee, SectionHead } from "@/components/sections";

export default async function Home({ params }: LangParams) {
  const { lang, d } = await load(params);
  const h = d.home;
  const rows = serviceSlugs.map((slug) => ({
    slug,
    name: d.services[slug].name,
    short: d.services[slug].short,
    href: `/${lang}/services/${slug}`,
  }));

  return (
    <>
      {/* Açılış */}
      <section className="relative overflow-hidden pt-[112px] md:pt-[130px]">
        <Bubbles />
        <div className="wrap relative grid items-center gap-12 pb-16 md:pb-24 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <Reveal y={12}>
              <p className="eyebrow">{h.hero.eyebrow}</p>
            </Reveal>
            <h1 className="mt-6 text-[clamp(54px,11.2vw,158px)] leading-[0.9] rtl:text-[clamp(46px,9vw,120px)]">
              <Lines lines={h.hero.title} delay={0.25} />
            </h1>
            <Reveal delay={0.75}>
              <p className="mt-8 max-w-[48ch] text-lg text-muted md:text-xl">{h.hero.sub}</p>
            </Reveal>
            <Reveal delay={0.9} className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <WaButton message={d.wa.general}>{d.common.whatsapp}</WaButton>
              </Magnetic>
              <Link href={`/${lang}/services`} className="btn btn-ghost">
                <span>{d.common.seeServices}</span>
                <Arrow />
              </Link>
            </Reveal>
            <Reveal delay={1.05}>
              <p className="mt-6 flex items-center gap-3 text-sm text-muted">
                <span className="h-px w-6 bg-gold" />
                {h.hero.note}
              </p>
            </Reveal>
          </div>

          <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
            <Unveil delay={0.35} className="arch relative aspect-[4/5] overflow-hidden bg-sage">
              <Parallax amount={40} className="absolute -inset-y-[12%] inset-x-0">
                <Image src={asset("/img/hero.jpg")} alt="" fill priority sizes="(min-width: 1024px) 460px, 90vw" className="object-cover" />
              </Parallax>
            </Unveil>
            <div aria-hidden className="absolute -bottom-8 -start-6 grid h-[136px] w-[136px] place-items-center rounded-full bg-paper shadow-xl md:-start-12 md:h-[160px] md:w-[160px]">
              <svg viewBox="0 0 200 200" direction="ltr" style={{ direction: "ltr" }} className="spin-slow absolute inset-0 h-full w-full text-deep">
                <defs>
                  <path id="badge" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
                </defs>
                <text fontSize="15.5" letterSpacing="4.6" fill="currentColor" style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}>
                  <textPath href="#badge">ECORA · CLEAN HOME · GREEN LIVING · </textPath>
                </text>
              </svg>
              <Image src={asset("/img/logo-mark.png")} alt="" width={300} height={178} className="h-auto w-[58px]" />
            </div>
          </div>
        </div>
      </section>

      <Marquee words={rows.map((r) => r.name)} />

      {/* Tanıtım */}
      <section className="wrap py-24 md:py-36">
        <Reveal y={12}>
          <p className="eyebrow">{h.intro.eyebrow}</p>
        </Reveal>
        <ScrollWords
          text={`${h.intro.title} ${h.intro.text}`}
          className="mt-8 max-w-[26ch] font-display text-[clamp(30px,4.6vw,68px)] font-medium leading-[1.08] rtl:leading-[1.5] md:max-w-[30ch]"
        />
        <Stagger className="mt-14 grid gap-x-10 gap-y-4 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {h.facts.map((f) => (
            <StaggerItem key={f} className="flex items-center gap-3 text-[15px] text-muted">
              <span className="h-1.5 w-1.5 flex-none rounded-full bg-gold" />
              {f}
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Temizlik seçenekleri */}
      <section className="wrap pb-24 md:pb-36">
        <SectionHead eyebrow={h.types.eyebrow} title={h.types.title} />
        <Reveal className="mt-12 grid gap-5 border-y border-line py-9 md:grid-cols-[1fr_1.3fr_auto] md:items-center md:gap-12">
          <h3 className="text-[clamp(30px,3.6vw,48px)]">{d.common.standard}</h3>
          <p className="max-w-[50ch] text-muted">{h.types.stdText}</p>
          <WaButton variant="ghost" message={serviceMessage(d.wa.service, d.common.standard)}>
            {h.types.stdCta}
          </WaButton>
        </Reveal>
        <Reveal className="on-dark relative mt-8 overflow-hidden rounded-[32px] bg-deep text-paper">
          <Bubbles tone="dark" count={10} />
          <div className="relative grid gap-8 p-8 md:grid-cols-[auto_1fr] md:items-end md:gap-16 md:p-16">
            <p className="flex items-end gap-4 text-sage">
              <Counter from={100} to={0} className="font-display text-[clamp(180px,30vw,400px)] font-medium leading-[0.72] tracking-[-0.04em]" />
              <span className="pb-[0.3em] font-display text-[clamp(26px,3.4vw,46px)] italic leading-none">{h.types.ecoZero}</span>
            </p>
            <div className="grid justify-items-start gap-5">
              <h3 className="text-[clamp(34px,4.4vw,60px)]">{d.common.eco}</h3>
              <p className="max-w-[44ch] text-sage/90">{h.types.ecoText}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <WaButton variant="light" message={serviceMessage(d.wa.service, d.common.eco)}>
                  {h.types.ecoCta}
                </WaButton>
                <Link href={`/${lang}/eco`} className="link-line inline-flex items-center gap-2 text-[15px] font-medium">
                  {d.common.learnEco} <Arrow className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Hizmetler */}
      <section className="bg-cream py-24 md:py-36">
        <div className="wrap">
          <SectionHead eyebrow={h.services.eyebrow} title={h.services.title} text={h.services.text} />
          <div className="mt-12">
            <ServiceList rows={rows} />
          </div>
          <Reveal className="mt-10">
            <Link href={`/${lang}/services`} className="btn btn-ghost">
              <span>{d.common.allServices}</span>
              <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Neden ECORA */}
      <section className="wrap py-24 md:py-36">
        <SectionHead eyebrow={h.why.eyebrow} title={h.why.title} />
        <Stagger className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {h.why.items.map((it, i) => (
            <StaggerItem key={it.t} className="border-t border-line pt-6">
              <span className="font-display text-[64px] leading-none text-gold">{i + 1}</span>
              <h3 className="mt-4 text-[28px]">{it.t}</h3>
              <p className="mt-3 text-[15px] text-muted">{it.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Önce ve sonra */}
      <section className="wrap pb-24 md:pb-36">
        <SectionHead eyebrow={h.compare.eyebrow} title={h.compare.title} text={h.compare.text} />
        <Reveal className="mt-12">
          <Compare src={asset("/img/s1.jpg")} before={h.compare.before} after={h.compare.after} />
          <p className="mt-3 text-xs text-muted">{h.compare.note}</p>
        </Reveal>
      </section>

      {/* Nasıl çalışır */}
      <section className="bg-cream py-24 md:py-36">
        <div className="wrap">
          <SectionHead eyebrow={h.process.eyebrow} title={h.process.title} />
          <DrawLine className="mt-14 h-px w-full bg-line" />
          <Stagger className="grid gap-10 pt-10 md:grid-cols-3">
            {d.steps.map((s, i) => (
              <StaggerItem key={s.t}>
                <span className="font-display text-[88px] leading-none text-olive">{i + 1}</span>
                <h3 className="mt-3 text-[30px]">{s.t}</h3>
                <p className="mt-3 max-w-[34ch] text-muted">{s.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12">
            <Link href={`/${lang}/process`} className="link-line inline-flex items-center gap-2 font-medium">
              {h.process.more} <Arrow className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <FinalCta title={h.final.title} sub={h.final.sub} cta={d.common.whatsapp} message={d.wa.general} />
    </>
  );
}
