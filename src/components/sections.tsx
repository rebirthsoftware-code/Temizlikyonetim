import type { ReactNode } from "react";
import Bubbles from "./Bubbles";
import Liquid from "./Liquid";
import WaButton from "./WaButton";
import { Lines, Magnetic, Reveal } from "./motion";
import { Spark } from "./icons";

/** İç sayfaların üst bölümü. */
export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-[150px] md:pb-24 md:pt-[200px]">
      <Bubbles count={10} />
      <div className="wrap relative">
        <Reveal y={12}>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <h1 className="mt-6 max-w-[16ch] text-[clamp(44px,8vw,112px)]">
          <Lines lines={[title]} delay={0.1} />
        </h1>
        {text && (
          <Reveal delay={0.35}>
            <p className="mt-8 max-w-[58ch] text-lg text-muted md:text-xl">{text}</p>
          </Reveal>
        )}
        {children && <Reveal delay={0.45} className="mt-9">{children}</Reveal>}
      </div>
    </section>
  );
}

/** Her sayfanın sonundaki koyu çağrı bölümü. */
export function FinalCta({ title, sub, cta, message }: { title: string; sub: string; cta: string; message: string }) {
  return (
    <section className="on-dark relative overflow-hidden bg-deep text-paper">
      <Liquid tone="dark" />
      <Bubbles tone="dark" count={14} />
      <div className="wrap relative grid justify-items-center gap-8 py-24 text-center md:py-36">
        <h2 className="max-w-[14ch] text-[clamp(44px,8.5vw,120px)]">
          <Lines lines={[title]} onView />
        </h2>
        <Reveal delay={0.2}>
          <p className="max-w-[44ch] text-lg text-sage/90">{sub}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <Magnetic>
            <WaButton message={message} variant="light" className="!min-h-16 !px-10 !text-base">
              {cta}
            </WaButton>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

/** Dev harflerle kayan hizmet adları. */
export function Marquee({ words }: { words: string[] }) {
  const row = [...words, ...words];
  return (
    <div aria-hidden className="overflow-hidden border-y border-line py-6 md:py-8">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex flex-none items-center">
            {row.map((w, i) => (
              <span key={i} className="flex items-center font-display text-[clamp(36px,6vw,84px)] leading-none">
                <span className={i % 2 ? "italic text-olive" : ""}>{w}</span>
                <Spark className="mx-6 h-5 w-5 text-gold md:mx-10 md:h-7 md:w-7" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="grid gap-5 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16">
      <div>
        <Reveal y={12}>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <h2 className="mt-5 text-[clamp(38px,6vw,84px)]">
          <Lines lines={[title]} onView />
        </h2>
      </div>
      {text && (
        <Reveal delay={0.15}>
          <p className="max-w-[46ch] text-muted md:pb-3">{text}</p>
        </Reveal>
      )}
    </div>
  );
}
