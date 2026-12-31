"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useSite } from "./site-context";
import { Arrow, ServiceIcon } from "./icons";

type Card = { slug: string; name: string; short: string; href: string };

export default function Gallery({ cards, head, cursor }: { cards: Card[]; head: React.ReactNode; cursor: string }) {
  const { photos: servicePhotos } = useSite();
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; left: number } | null>(null);
  const dragged = useRef(false);
  const { scrollXProgress } = useScroll({ container: track });
  const bar = useTransform(scrollXProgress, (value) => 0.08 + 0.92 * Math.abs(value));

  return (
    <section className="bg-cream py-24">
      <div className="wrap">{head}</div>
      <div
        ref={track}
        className="mt-10 flex select-none gap-6 overflow-x-auto px-[clamp(20px,4vw,48px)] pb-4 [scrollbar-width:none] max-lg:snap-x max-lg:snap-proximity"
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          dragged.current = false;
          if (e.pointerType !== "mouse" || e.button !== 0) return;
          drag.current = { id: e.pointerId, x: e.clientX, left: e.currentTarget.scrollLeft };
        }}
        onPointerMove={(e) => {
          const start = drag.current;
          if (!start || start.id !== e.pointerId || !(e.buttons & 1)) return;
          const dx = e.clientX - start.x;
          if (!dragged.current && Math.abs(dx) < 6) return;
          if (!dragged.current) e.currentTarget.setPointerCapture(e.pointerId);
          dragged.current = true;
          e.currentTarget.scrollLeft = start.left - dx;
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
        onClickCapture={(e) => {
          if (dragged.current && e.detail > 0) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        {cards.map((c, i) => {
          const photo = servicePhotos[c.slug];
          return (
            <Link
              key={c.slug}
              href={c.href}
              title={cursor}
              className="group w-[78vw] max-w-[380px] flex-none snap-start lg:w-[min(27vw,400px)] lg:max-w-none"
            >
              <div className="arch relative grid h-[52vh] max-h-[520px] min-h-[300px] lg:h-[44vh] place-items-center overflow-hidden bg-sage text-olive">
                {photo ? (
                  <Image
                    src={photo}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 400px, 78vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                ) : (
                  <ServiceIcon slug={c.slug} className="h-28 w-28" />
                )}
                <span className="absolute bottom-4 start-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold text-deep [font-variant-numeric:tabular-nums]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[clamp(28px,2.6vw,40px)] transition-colors duration-300 group-hover:text-olive">{c.name}</h3>
                  <p className="mt-2 text-[15px] text-muted">{c.short}</p>
                </div>
                <span className="mt-1 grid h-11 w-11 flex-none place-items-center rounded-full border border-line transition-all duration-500 group-hover:border-deep group-hover:bg-deep group-hover:text-paper">
                  <Arrow className="h-4 w-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="wrap mt-10 hidden lg:block">
        <div className="h-px w-full bg-line">
          <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-deep rtl:origin-right" />
        </div>
      </div>
    </section>
  );
}
