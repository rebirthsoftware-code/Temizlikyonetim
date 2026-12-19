"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useSite } from "./site-context";
import { Arrow, ServiceIcon } from "./icons";
import { ease } from "./motion";

type Row = { slug: string; name: string; short: string; href: string };

/** Hizmet satırları: masaüstünde imleci izleyen fotoğraf önizlemesi. */
export default function ServiceList({ rows }: { rows: Row[] }) {
  const { photos: servicePhotos } = useSite();
  const [active, setActive] = useState<number | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 160, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 160, damping: 20 });
  const current = active === null ? null : rows[active];
  const photo = current ? servicePhotos[current.slug] : null;

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => setActive(null)}
    >
      <ul className="border-t border-line">
        {rows.map((row, i) => (
          <motion.li
            key={row.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.7, delay: i * 0.05, ease }}
            className="border-b border-line"
          >
            <Link
              href={row.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 py-6 transition-[padding] duration-500 hover:ps-4 md:grid-cols-[72px_1.1fr_1fr_auto] md:py-8"
            >
              <span className="text-sm text-gold [font-variant-numeric:tabular-nums]">0{i + 1}</span>
              <span className="font-display text-[clamp(28px,4.6vw,56px)] leading-none transition-colors duration-300 group-hover:text-olive">
                {row.name}
              </span>
              <span className="col-span-2 col-start-2 text-[15px] text-muted md:col-span-1 md:col-start-auto">{row.short}</span>
              <span className="col-start-3 row-start-1 grid h-12 w-12 place-items-center rounded-full border border-line transition-all duration-500 group-hover:border-deep group-hover:bg-deep group-hover:text-paper md:col-start-4">
                <Arrow />
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>

      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block"
      >
        <AnimatePresence>
          {current && (
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 6 }}
              transition={{ duration: 0.45, ease }}
              className="arch absolute -left-[130px] -top-[170px] grid h-[320px] w-[260px] place-items-center overflow-hidden bg-sage text-olive shadow-2xl"
            >
              {photo ? (
                <Image src={photo} alt="" fill sizes="260px" className="object-cover" />
              ) : (
                <ServiceIcon slug={current.slug} className="h-24 w-24" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
