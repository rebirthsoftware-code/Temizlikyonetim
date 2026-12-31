import type { Metadata } from "next";
import { load, pageMeta, type LangParams } from "@/lib/page";
import { serviceMessage } from "@/lib/wa";
import Bubbles from "@/components/Bubbles";
import WaButton from "@/components/WaButton";
import { Check } from "@/components/icons";
import { Counter, Lines, Magnetic, Reveal, Stagger, StaggerItem } from "@/components/motion";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await load(params);
  return pageMeta(lang, "/eco", lang === "tr" ? "Bodrum’da Kimyasalsız Eco Temizlik" : d.ecoPage.title, d.ecoPage.text);
}

export default async function Eco({ params }: LangParams) {
  const { lang, d } = await load(params);
  const p = d.ecoPage;
  const message = serviceMessage(d.wa.service, d.common.eco);
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-deep pb-20 pt-[150px] text-paper md:pb-28 md:pt-[190px]">
        <Bubbles tone="dark" count={18} />
        <div className="wrap relative grid items-end gap-10 lg:grid-cols-[auto_1fr] lg:gap-20">
          <p className="grid text-sage">
            <Counter from={100} to={0} duration={2.6} className="font-display text-[clamp(220px,40vw,560px)] font-medium leading-[0.72] tracking-[-0.04em]" />
            <span className="mt-6 font-display text-[clamp(22px,2.6vw,36px)] italic">{p.zeroLabel}</span>
          </p>
          <div className="pb-2">
            <Reveal y={12}>
              <p className="eyebrow">{p.eyebrow}</p>
            </Reveal>
            <h1 className="mt-6 text-[clamp(40px,6vw,88px)]">
              <Lines lines={[p.title]} delay={0.2} />
            </h1>
            <Reveal delay={0.5}>
              <p className="mt-7 max-w-[46ch] text-lg text-sage/90">{p.text}</p>
            </Reveal>
            <Reveal delay={0.65} className="mt-9">
              <Magnetic>
                <WaButton variant="light" message={message}>
                  {p.cta}
                </WaButton>
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="wrap py-24 md:py-36">
        <h2 className="max-w-[14ch] text-[clamp(38px,6vw,84px)]">
          <Lines lines={[p.principlesTitle]} onView />
        </h2>
        <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
          {p.principles.map((it, i) => (
            <StaggerItem key={it.t} className="rounded-[28px] border border-line p-8 transition-colors duration-500 hover:bg-sage/50">
              <span className="font-display text-[72px] leading-none text-gold">{i + 1}</span>
              <h3 className="mt-6 text-[32px]">{it.t}</h3>
              <p className="mt-3 text-muted">{it.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="wrap grid gap-12 md:grid-cols-2 md:gap-20">
          <h2 className="text-[clamp(36px,5vw,68px)]">
            <Lines lines={[p.forTitle]} onView />
          </h2>
          <Stagger className="border-t border-line">
            {p.forItems.map((it) => (
              <StaggerItem key={it} className="flex items-center gap-4 border-b border-line py-5 text-lg">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-deep text-paper">
                  <Check className="h-4 w-4" />
                </span>
                {it}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
