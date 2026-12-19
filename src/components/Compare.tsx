"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, useInView } from "motion/react";

/** Sürüklenen çizgiyle "önce / sonra" karşılaştırması. */
export default function Compare({ src, before, after }: { src: string; before: string; after: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(88);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const dragging = useRef(false);

  useEffect(() => {
    if (!inView) return;
    const c = animate(88, 50, { duration: 1.6, ease: [0.3, 0, 0.1, 1], onUpdate: setPos });
    return () => c.stop();
  }, [inView]);

  const move = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (r) setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      dir="ltr"
      className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[28px] md:aspect-[16/9]"
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src={src} alt="" fill sizes="(min-width: 1280px) 1180px, 100vw" className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 1280px) 1180px, 100vw"
          className="object-cover [filter:grayscale(.45)_sepia(.4)_brightness(.72)_contrast(.85)_blur(.7px)]"
          draggable={false}
        />
        <div className="dust absolute inset-0" />
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-paper">
        {before}
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-paper/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-deep">
        {after}
      </span>
      <div className="absolute inset-y-0 w-px bg-paper" style={{ left: `${pos}%` }}>
        <button
          type="button"
          role="slider"
          aria-label={`${before} / ${after}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
          }}
          className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-deep shadow-xl"
        >
          <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
