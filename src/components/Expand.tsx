"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Kemerli pencere kaydırdıkça büyüyüp tüm ekranı kaplar; üzerinde marka cümlesi belirir. */
export default function Expand({ src, kicker, title }: { src: string; kicker: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const ix = useTransform(scrollYProgress, [0, 0.55], reduce ? [0, 0] : [32, 0]);
  const iy = useTransform(scrollYProgress, [0, 0.55], reduce ? [0, 0] : [14, 0]);
  const top = useTransform(scrollYProgress, [0, 0.55], reduce ? [0, 0] : [400, 0]);
  const clip = useMotionTemplate`inset(${iy}% ${ix}% ${iy}% ${ix}% round ${top}px ${top}px 24px 24px)`;
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const shade = useTransform(scrollYProgress, [0.3, 0.7], [0, 0.55]);
  const textOpacity = useTransform(scrollYProgress, [0.45, 0.7], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.45, 0.7], [60, 0]);

  return (
    <section ref={ref} className="relative h-[240vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0">
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image src={src} alt="" fill sizes="100vw" className="object-cover" />
          </motion.div>
          <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-deep" />
        </motion.div>
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="on-dark absolute inset-0 grid place-items-center px-6 text-center text-paper"
        >
          <div>
            <p className="eyebrow justify-center">{kicker}</p>
            <p className="mt-6 max-w-[12ch] font-display text-[clamp(52px,10vw,160px)] font-medium leading-[0.95] rtl:leading-[1.3]">{title}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
