"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion } from "motion/react";
import { useSite } from "./site-context";
import { finishIntro, introDone } from "./intro";
import { ease } from "./motion";

/** Siteye ilk girişte logo ve 0-100 sayacıyla açılan perde. */
export default function Preloader() {
  const { site, images } = useSite();
  const [gone, setGone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (introDone() || window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches) {
      finishIntro();
      setGone(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const c = animate(0, 100, {
      duration: 1.5,
      ease: [0.5, 0, 0.1, 1],
      onUpdate: (v) => num.current && (num.current.textContent = String(Math.round(v))),
      onComplete: () => setLeaving(true),
    });
    return () => c.stop();
  }, []);

  if (gone) return null;
  return (
    <motion.div
      className="preloader fixed inset-0 z-[100] grid place-items-center bg-deep text-paper"
      animate={leaving ? { y: "-100%" } : { y: "0%" }}
      transition={{ duration: 0.9, ease }}
      onAnimationComplete={() => {
        if (!leaving) return;
        document.documentElement.style.overflow = "";
        finishIntro();
        setGone(true);
      }}
    >
      <div className="grid justify-items-center gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease }}>
          <Image src={images.logoMark} alt="" width={300} height={178} priority className="h-auto w-[120px] brightness-[1.9] saturate-50" />
        </motion.div>
        <p className="flex overflow-hidden font-display text-[44px] tracking-[0.3em]" dir="ltr">
          {site.brand.split("").map((ch, i) => (
            <motion.span key={i} initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 0.8, delay: 0.15 + i * 0.07, ease }}>
              {ch}
            </motion.span>
          ))}
        </p>
      </div>
      <p className="absolute bottom-8 end-8 font-display text-[clamp(56px,9vw,120px)] leading-none text-sage/80 [font-variant-numeric:tabular-nums]" dir="ltr">
        <span ref={num}>0</span>
      </p>
    </motion.div>
  );
}
