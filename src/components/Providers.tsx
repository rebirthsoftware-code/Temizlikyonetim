"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import { SiteProvider, type SiteValue } from "./site-context";

/** Yumuşak kaydırma (Lenis) ve "hareketi azalt" tercihine saygı. */
export default function Providers({ children, value }: { children: ReactNode; value: SiteValue }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, anchors: true });
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
  return (
    <SiteProvider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SiteProvider>
  );
}
