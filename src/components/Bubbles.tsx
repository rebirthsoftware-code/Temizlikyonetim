"use client";

import { useEffect, useRef } from "react";

type Bubble = { x: number; y: number; r: number; v: number; phase: number; gold: boolean };

/** Arka planda ağır ağır yükselen sabun köpükleri. Görünmediğinde durur. */
export default function Bubbles({ tone = "light", count = 16 }: { tone?: "light" | "dark"; count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let bubbles: Bubble[] = [];

    const make = (anywhere: boolean): Bubble => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 80,
      r: 8 + Math.pow(Math.random(), 2) * Math.min(70, w / 9),
      v: 0.12 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.35,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bubbles = Array.from({ length: count }, () => make(true));
      draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const b of bubbles) {
        const x = b.x + Math.sin(t / 2600 + b.phase) * 14;
        const base = tone === "dark" ? (b.gold ? "182,149,90" : "228,235,203") : b.gold ? "182,149,90" : "94,110,54";
        const g = ctx.createRadialGradient(x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.1, x, b.y, b.r);
        g.addColorStop(0, `rgba(${base},0)`);
        g.addColorStop(0.82, `rgba(${base},0.05)`);
        g.addColorStop(1, `rgba(${base},0.2)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(${base},0.3)`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.strokeStyle = `rgba(255,255,255,${tone === "dark" ? 0.35 : 0.9})`;
        ctx.lineWidth = Math.max(1, b.r * 0.05);
        ctx.beginPath();
        ctx.arc(x, b.y, b.r * 0.72, Math.PI * 1.12, Math.PI * 1.42);
        ctx.stroke();
      }
    };

    const tick = (t: number) => {
      if (visible) {
        for (let i = 0; i < bubbles.length; i++) {
          bubbles[i].y -= bubbles[i].v;
          if (bubbles[i].y < -bubbles[i].r - 10) bubbles[i] = make(false);
        }
        draw(t);
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (!reduce) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [tone, count]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
