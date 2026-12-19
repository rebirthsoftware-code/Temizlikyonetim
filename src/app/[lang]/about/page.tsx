import { asset } from "@/lib/asset";
import Image from "next/image";
import type { Metadata } from "next";
import { localeNames, locales } from "@/i18n";
import { site } from "@/config/site";
import { load, pageMeta, type LangParams } from "@/lib/page";
import { Lines, Parallax, Reveal, Stagger, StaggerItem, Unveil } from "@/components/motion";
import { FinalCta, PageHero } from "@/components/sections";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await load(params);
  return pageMeta(lang, "/about", d.aboutPage.title, d.aboutPage.text);
}

export default async function About({ params }: LangParams) {
  const { d } = await load(params);
  const p = d.aboutPage;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} />

      <section className="wrap grid gap-12 pb-24 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:pb-36">
        <div className="md:sticky md:top-28 md:self-start">
          <Unveil className="arch relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden bg-sage">
            <Parallax amount={36} className="absolute -inset-y-[12%] inset-x-0">
              <Image src={asset("/img/s2.jpg")} alt="" fill sizes="(min-width: 768px) 420px, 90vw" className="object-cover" />
            </Parallax>
          </Unveil>
        </div>
        <div>
          <Reveal y={12}>
            <p className="eyebrow">{p.storyTitle}</p>
          </Reveal>
          <div className="mt-8 grid gap-8">
            {p.story.map((t, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className={i === 0 ? "font-display text-[clamp(28px,3.4vw,46px)] font-medium leading-[1.12] rtl:leading-[1.5]" : "max-w-[58ch] text-lg text-muted"}>{t}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 flex justify-start">
            <Image src={asset("/img/logo.png")} alt={`${site.brand}, ${site.tagline}`} width={900} height={394} className="h-auto w-[280px]" />
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-36">
        <div className="wrap">
          <h2 className="text-[clamp(38px,6vw,84px)]">
            <Lines lines={[p.valuesTitle]} onView />
          </h2>
          <Stagger className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {p.values.map((v, i) => (
              <StaggerItem key={v.t} className="border-t border-ink/30 pt-6">
                <span className="text-sm text-gold [font-variant-numeric:tabular-nums]">0{i + 1}</span>
                <h3 className="mt-4 text-[34px]">{v.t}</h3>
                <p className="mt-3 text-[15px] text-muted">{v.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="wrap grid gap-10 py-24 md:grid-cols-2 md:items-center md:gap-20 md:py-36">
        <div>
          <h2 className="text-[clamp(36px,5vw,68px)]">
            <Lines lines={[p.langTitle]} onView />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-[44ch] text-muted">{p.langText}</p>
          </Reveal>
        </div>
        <Stagger className="flex flex-wrap gap-3">
          {locales.map((l) => (
            <StaggerItem key={l}>
              <span lang={l} className="block rounded-full border border-line px-7 py-4 font-display text-[clamp(24px,3vw,38px)] leading-none">
                {localeNames[l]}
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <FinalCta title={d.home.final.title} sub={d.home.final.sub} cta={d.common.whatsapp} message={d.wa.general} />
    </>
  );
}
