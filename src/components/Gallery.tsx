"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useSite } from "./site-context";
import { Arrow, ServiceIcon } from "./icons";

type Card = { slug: string; name: string; short: string; href: string };

/** Hizmetler: masaüstünde sayfa sabitlenir, kaydırdıkça kartlar yatay akar. Telefonda parmakla yana kaydırılır. */
export default function Gallery({ cards, head, cursor }: { cards: Card[]; head: React.ReactNode; cursor: string }) {
  const { photos: servicePhotos } = useSite();
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [rtl, setRtl] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => (rtl ? 1 : -1) * v * dist);
  const bar = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  useEffect(() => {
    const measure = () => {
      const pinned = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches;
      setRtl(document.documentElement.dir === "rtl");
      setDist(pinned && track.current ? Math.max(0, track.current.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const pinned = dist > 0;
  return (
    <section ref={section} className="bg-cream" style={pinned ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-24"}>
        <div className="wrap">{head}</div>
        <motion.div
          ref={track}
          style={pinned ? { x } : undefined}
          className={`mt-10 flex gap-6 px-[clamp(20px,4vw,48px)] ${
            pinned ? "w-max" : "snap-x snap-mandatory overflow-x-auto pb-4 [scrollbar-width:none]"
          }`}
        >
          {cards.map((c, i) => {
            const photo = servicePhotos[c.slug];
            return (
              <Link
                key={c.slug}
                href={c.href}
                data-cursor={cursor}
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
        </motion.div>
        {pinned && (
          <div className="wrap mt-10">
            <div className="h-px w-full bg-line">
              <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-deep rtl:origin-right" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
