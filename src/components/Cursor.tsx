"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/** Fareyle gezilen cihazlarda imleci izleyen altın halka; bağlantıların üzerinde büyür. */
export default function Cursor() {
  const [on, setOn] = useState(false);
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState("");
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 380, damping: 32, mass: 0.6 });
  const y = useSpring(my, { stiffness: 380, damping: 32, mass: 0.6 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      const el = (e.target as Element | null)?.closest?.("a,button,[role=slider],[data-cursor]");
      setActive(!!el);
      setLabel(el?.getAttribute("data-cursor") ?? "");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  if (!on) return null;
  const size = label ? 92 : active ? 56 : 14;
  return (
    <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[90]">
      <motion.div
        animate={{ width: size, height: size, x: -size / 2, y: -size / 2 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className={`grid place-items-center rounded-full text-[11px] font-semibold uppercase tracking-wider text-deep ${
          label ? "bg-gold" : active ? "border border-gold bg-gold/15" : "bg-gold"
        }`}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
