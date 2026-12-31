"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { INTRO_SECONDS, introDone } from "./intro";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

export const ease = [0.2, 0.7, 0.2, 1] as const;

/** İlk açılışta perde süresi kadar, sonraki sayfa geçişlerinde hiç beklemez. */
function useIntroDelay(hero?: boolean) {
  const [extra] = useState(() => (hero && !introDone() ? INTRO_SECONDS : 0));
  return extra;
}
const view = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Görünür olunca aşağıdan yumuşakça gelir. */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
  hero,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  hero?: boolean;
}) {
  const extra = useIntroDelay(hero);
  return (
    <motion.div
      className={className}
      data-intro={hero || undefined}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={view}
      transition={{ duration: 0.9, delay: delay + extra, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Başlık satırları maskenin arkasından tek tek yükselir. */
export function Lines({
  lines,
  className,
  delay = 0,
  onView = false,
  hero,
}: {
  lines: string[];
  className?: string;
  delay?: number;
  onView?: boolean;
  hero?: boolean;
}) {
  const extra = useIntroDelay(hero);
  const state = onView ? { whileInView: "show", viewport: view } : { animate: "show" };
  return (
    <motion.span className={`block ${className ?? ""}`} initial="hidden" {...state}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <motion.span
            className="block will-change-transform"
            data-intro={hero || undefined}
            variants={{
              hidden: { y: "115%" },
              show: { y: "0%", transition: { duration: 1.1, delay: delay + extra + i * 0.09, ease } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Tek satırlık başlık için maske efekti. */
export function Title({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <motion.span
      className={`block ${className ?? ""}`}
      initial={{ opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 -20% 0)" }}
      viewport={view}
      transition={{ duration: 1.1, delay, ease }}
    >
      {text}
    </motion.span>
  );
}

const group = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } };

export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={group} initial="hidden" whileInView="show" viewport={view}>
      {children}
    </motion.div>
  );
}
export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}

/** Kaydırdıkça içerik farklı hızda kayar. */
export function Parallax({
  children,
  amount = 60,
  className,
}: {
  children: ReactNode;
  amount?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-amount, amount]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/** Görsel, perde açılır gibi ortaya çıkar. */
export function Unveil({
  children,
  className,
  delay = 0,
  hero,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  hero?: boolean;
}) {
  const extra = useIntroDelay(hero);
  return (
    <motion.div
      className={className}
      data-intro={hero || undefined}
      initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.08 }}
      whileInView={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
      viewport={view}
      transition={{ duration: 1.3, delay: delay + extra, ease }}
    >
      {children}
    </motion.div>
  );
}

/** İmlece doğru hafifçe çekilen sarmalayıcı. */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 14 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 14 });
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="inline-block"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/** Kaydırdıkça kelime kelime belirginleşen metin. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} word={w} range={[i / words.length, (i + 1) / words.length]} progress={scrollYProgress} />
      ))}
    </p>
  );
}

/** Görünür olunca sayar: Eco bölümünde 100'den 0'a iner. */
export function Counter({
  from,
  to,
  duration = 2.2,
  className,
}: {
  from: number;
  to: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    if (reduce) {
      el.textContent = String(to);
      return;
    }
    const controls = animate(from, to, {
      duration,
      ease: [0.3, 0, 0.1, 1],
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, from, to, duration, reduce]);
  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {from}
    </span>
  );
}

/** Sayfanın üstündeki ince ilerleme çizgisi. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gold rtl:origin-right"
    />
  );
}

/** Kaydırmaya bağlı yatay çizgi (adımlar bölümünde). */
export function DrawLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.5"] });
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scaleX: scrollYProgress }} className="h-px w-full origin-left bg-gold rtl:origin-right" />
    </div>
  );
}

/** İmlece göre hafifçe eğilen kart. */
export function Tilt({ children, className, max = 4 }: { children: ReactNode; className?: string; max?: number }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });
  return (
    <div style={{ perspective: 1400 }} className={className}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * max);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
