"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ease } from "./motion";

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-t border-line">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={i} className="border-b border-line">
            <h3 className="!font-body !tracking-normal">
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`faq-${i}`}
                id={`faq-btn-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-start"
              >
                <span className="font-display text-[clamp(22px,2.6vw,30px)] font-medium leading-tight">{it.q}</span>
                <span className={`relative grid h-10 w-10 flex-none place-items-center rounded-full border transition-colors duration-300 ${on ? "border-deep bg-deep text-paper" : "border-line"}`}>
                  <span className="absolute h-px w-4 bg-current" />
                  <span className={`absolute h-4 w-px bg-current transition-transform duration-300 ${on ? "scale-y-0" : ""}`} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`faq-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[62ch] pb-7 text-muted">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
