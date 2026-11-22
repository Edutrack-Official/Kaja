"use client";

import { useEffect, useRef } from "react";

/** Glowing sparks drifting up from the bottom edge, like a foundry floor. */
export function Embers({ className = "", density = 1 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; hue: number };
    const ps: P[] = [];
    const spawn = (): P => ({
      x: Math.random() * w,
      y: h + 10,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(0.35 + Math.random() * 1.1),
      r: 0.6 + Math.random() * 1.8,
      life: 0,
      max: 220 + Math.random() * 320,
      hue: 18 + Math.random() * 26,
    });

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const count = Math.round(Math.min(90, (w / 14) * density));
    for (let i = 0; i < count; i++) {
      const p = spawn();
      p.y = Math.random() * h;
      p.life = Math.random() * p.max;
      ps.push(p);
    }

    const tick = (t: number) => {
      if (visible) {
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < ps.length; i++) {
          const p = ps[i];
          p.life++;
          p.x += p.vx + Math.sin((t / 900) + i) * 0.25;
          p.y += p.vy;
          const k = p.life / p.max;
          if (k >= 1 || p.y < -20) {
            ps[i] = spawn();
            continue;
          }
          const a = Math.sin(Math.PI * k) * (0.6 + Math.random() * 0.4);
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
          g.addColorStop(0, `hsla(${p.hue + 20}, 100%, 75%, ${a})`);
          g.addColorStop(0.35, `hsla(${p.hue}, 100%, 55%, ${a * 0.6})`);
          g.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
