"use client";

import { useEffect, useRef } from "react";

type Leaf = { x: number; y: number; s: number; v: number; phase: number; rot: number; spin: number; flip: number; hue: number; depth: number };
type Bubble = { x: number; y: number; r: number; v: number; phase: number; gold: boolean };

/** Arka planda ağır ağır yükselen sabun köpükleri ve süzülerek düşen yapraklar. Görünmediğinde durur. */
export default function Bubbles({ tone = "light", count = 16, leaves: leafN }: { tone?: "light" | "dark"; count?: number; leaves?: number }) {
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
    let leaves: Leaf[] = [];
    const leafCount = leafN ?? Math.max(4, Math.round(count * 0.55));

    const makeLeaf = (anywhere: boolean): Leaf => {
      const depth = 0.45 + Math.random() * 0.55;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -60,
        s: (15 + Math.random() * 19) * depth,
        v: (0.22 + Math.random() * 0.3) * depth,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.012,
        flip: 1400 + Math.random() * 1600,
        hue: Math.random(),
        depth,
      };
    };

    /* Tek bir yaprak: sivri uçlu gövde, ışık geçişi, orta damar, yan damarlar ve sap. */
    const drawLeaf = (l: Leaf, t: number) => {
      const sway = Math.sin(t / 1900 + l.phase);
      const x = l.x + sway * 34 * l.depth;
      const turn = Math.cos(t / l.flip + l.phase);
      const sx = Math.abs(turn) < 0.14 ? 0.14 * Math.sign(turn || 1) : turn;
      const L = l.s;
      const dark = tone === "dark";
      const top = dark ? (l.hue < 0.3 ? [201, 176, 112] : [176, 196, 124]) : l.hue < 0.25 ? [168, 150, 84] : l.hue < 0.6 ? [104, 128, 58] : [78, 104, 48];
      const back = top.map((c) => Math.round(c * 0.72));
      const c = sx > 0 ? top : back;
      const a = (dark ? 0.5 : 0.62) * (0.45 + l.depth * 0.55);

      ctx.save();
      ctx.translate(x, l.y);
      ctx.rotate(l.rot + sway * 0.35);
      ctx.scale(sx, 1);
      ctx.beginPath();
      ctx.moveTo(0, -L);
      ctx.bezierCurveTo(L * 0.62, -L * 0.55, L * 0.56, L * 0.45, 0, L);
      ctx.bezierCurveTo(-L * 0.56, L * 0.45, -L * 0.62, -L * 0.55, 0, -L);
      const g = ctx.createLinearGradient(-L * 0.5, 0, L * 0.5, 0);
      g.addColorStop(0, `rgba(${c.map((v) => Math.round(v * 0.82)).join(",")},${a})`);
      g.addColorStop(0.5, `rgba(${c.join(",")},${a})`);
      g.addColorStop(1, `rgba(${c.map((v) => Math.min(255, Math.round(v * 1.18))).join(",")},${a})`);
      ctx.shadowColor = `rgba(31,36,22,${dark ? 0.25 : 0.12})`;
      ctx.shadowBlur = 8 * l.depth;
      ctx.shadowOffsetY = 4 * l.depth;
      ctx.fillStyle = g;
      ctx.fill();
      ctx.shadowColor = "transparent";

      const vein = `rgba(${dark ? "240,244,224" : "250,247,238"},${a * 0.55})`;
      ctx.strokeStyle = vein;
      ctx.lineCap = "round";
      ctx.lineWidth = Math.max(0.6, L * 0.045);
      ctx.beginPath();
      ctx.moveTo(0, -L * 0.9);
      ctx.quadraticCurveTo(L * 0.05, 0, 0, L * 1.28);
      ctx.stroke();
      ctx.lineWidth = Math.max(0.4, L * 0.022);
      for (let i = -2; i <= 2; i++) {
        const y = i * L * 0.27 + L * 0.08;
        const reach = L * 0.36 * (1 - Math.abs(i) * 0.2);
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.quadraticCurveTo(side * reach * 0.6, y - L * 0.08, side * reach, y - L * 0.22);
          ctx.stroke();
        }
      }
      ctx.restore();
    };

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
      leaves = Array.from({ length: leafCount }, () => makeLeaf(true));
      draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const l of leaves) if (l.depth < 0.72) drawLeaf(l, t);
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
      for (const l of leaves) if (l.depth >= 0.72) drawLeaf(l, t);
    };

    const tick = (t: number) => {
      if (visible) {
        for (let i = 0; i < bubbles.length; i++) {
          bubbles[i].y -= bubbles[i].v;
          if (bubbles[i].y < -bubbles[i].r - 10) bubbles[i] = make(false);
        }
        for (let i = 0; i < leaves.length; i++) {
          const l = leaves[i];
          l.y += l.v * (1 + 0.35 * Math.sin(t / 1900 + l.phase + 1.2));
          l.rot += l.spin;
          if (l.y > h + 60) leaves[i] = makeLeaf(false);
        }
        draw(t);
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    /* Eski tarayıcılarda bu gözlemciler yoktur; o zaman pencere boyutu dinlenir. */
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
    if (ro) ro.observe(canvas);
    else window.addEventListener("resize", resize);
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (io) io.observe(canvas);
    if (!reduce) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", resize);
      if (io) io.disconnect();
    };
  }, [tone, count, leafN]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
