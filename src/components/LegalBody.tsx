import type { ReactNode } from "react";
import { site } from "@/config/site";
import { Reveal } from "./motion";

type Section = { h: string; p: readonly string[]; list?: readonly string[] };
const fill = (t: string) => t.replaceAll("{controller}", site.legal.owner || site.brand);

/** Yasal sayfaların numaralı metin gövdesi. */
export default function LegalBody({ sections, updated, children }: { sections: readonly Section[]; updated: string; children?: ReactNode }) {
  return (
    <div className="wrap grid max-w-[900px] gap-12 pb-24 md:pb-36">
      {children}
      {sections.map((s, i) => (
        <Reveal key={s.h}>
          <section className="grid gap-4 border-t border-line pt-8 md:grid-cols-[72px_1fr]">
            <span className="font-display text-[44px] leading-none text-gold">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2 className="text-[clamp(26px,3vw,38px)]">{fill(s.h)}</h2>
              {s.p.map((t) => (
                <p key={t} className="mt-4 text-muted">
                  {fill(t)}
                </p>
              ))}
              {s.list && s.list.length > 0 && (
                <ul className="mt-4 grid gap-2 text-muted">
                  {s.list.map((t) => (
                    <li key={t} className="flex gap-3">
                      <span className="mt-[0.7em] h-1.5 w-1.5 flex-none rounded-full bg-gold" />
                      {fill(t)}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </Reveal>
      ))}
      <p className="text-sm text-muted">{updated}</p>
    </div>
  );
}
