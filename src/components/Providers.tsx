"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import { SiteProvider, type SiteValue } from "./site-context";

/** Yumuşak kaydırma (Lenis) ve "hareketi azalt" tercihine saygı. */
export default function Providers({ children, value }: { children: ReactNode; value: SiteValue }) {
  useEffect(() => {
    /* Sayfa çalıştı: layout içindeki yedek görünüm zamanlayıcısı devre dışı kalır. */
    (window as unknown as { __ecoraReady?: boolean }).__ecoraReady = true;
    document.documentElement.classList.remove("fallback");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lenis: Lenis | null = null;
    let raf = 0;
    try {
      lenis = new Lenis({ duration: 1.1, anchors: true });
      raf = requestAnimationFrame(function loop(t) {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      });
    } catch {
      /* Yumuşak kaydırma çalışmazsa olağan kaydırma kalır. */
    }
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);
  return (
    <SiteProvider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SiteProvider>
  );
}
