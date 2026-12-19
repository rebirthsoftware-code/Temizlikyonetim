import type { Metadata } from "next";
import { load, pageMeta, type LangParams } from "@/lib/page";
import Accordion from "@/components/Accordion";
import WaButton from "@/components/WaButton";
import { Lines, Reveal } from "@/components/motion";
import { FinalCta, PageHero } from "@/components/sections";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await load(params);
  return pageMeta(lang, "/process", d.processPage.title, d.processPage.text);
}

export default async function Process({ params }: LangParams) {
  const { d } = await load(params);
  const p = d.processPage;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text}>
        <WaButton message={d.wa.general}>{d.common.whatsapp}</WaButton>
      </PageHero>

      <section className="wrap pb-24 md:pb-36">
        {d.steps.map((s, i) => (
          <article key={s.t} className="grid gap-6 border-t border-line py-12 md:grid-cols-[0.6fr_1fr_1fr] md:gap-12 md:py-20">
            <Reveal y={50}>
              <span className="block font-display text-[clamp(120px,18vw,260px)] font-medium leading-[0.75] text-sage [-webkit-text-stroke:1px_var(--color-olive)]">
                {i + 1}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-[clamp(34px,4.4vw,60px)]">{s.t}</h2>
              <p className="mt-4 text-lg text-olive">{s.d}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="max-w-[46ch] text-muted">{p.detail[i]}</p>
            </Reveal>
          </article>
        ))}
      </section>

      <section className="bg-cream py-24 md:py-36">
        <div className="wrap grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <Reveal y={12}>
              <p className="eyebrow">{p.faqEyebrow}</p>
            </Reveal>
            <h2 className="mt-5 text-[clamp(38px,5.4vw,76px)]">
              <Lines lines={[p.faqTitle]} onView />
            </h2>
          </div>
          <Reveal>
            <Accordion items={d.faq} />
          </Reveal>
        </div>
      </section>

      <FinalCta title={d.home.final.title} sub={d.home.final.sub} cta={d.common.whatsapp} message={d.wa.general} />
    </>
  );
}
