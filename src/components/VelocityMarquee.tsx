"use client";

import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { Spark } from "./icons";

/** Kayan hizmet şeridi: kaydırma hızına göre hızlanır, yön değiştirir ve eğilir. */
export default function VelocityMarquee({ words }: { words: string[] }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const skewX = useTransform(velocity, [-2500, 2500], [-7, 7]);
  const dir = useRef(-1);

  useAnimationFrame((_, delta) => {
    const f = factor.get();
    if (f < 0) dir.current = 1;
    else if (f > 0) dir.current = -1;
    let next = base.get() + dir.current * (2.2 + Math.abs(f) * 2.2) * (Math.min(delta, 50) / 1000);
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    base.set(next);
  });
  const x = useTransform(base, (v) => `${v}%`);
  const row = [...words, ...words];

  return (
    <div aria-hidden dir="ltr" className="overflow-hidden border-y border-line py-6 md:py-8">
      <motion.div style={{ x, skewX }} className="flex w-max will-change-transform">
        {[0, 1].map((k) => (
          <div key={k} className="flex flex-none items-center">
            {row.map((w, i) => (
              <span key={i} className="flex items-center whitespace-nowrap font-display text-[clamp(40px,7vw,104px)] leading-none">
                <span className={i % 2 ? "italic text-olive" : ""}>{w}</span>
                <Spark className="mx-6 h-5 w-5 text-gold md:mx-10 md:h-7 md:w-7" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
