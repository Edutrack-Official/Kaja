"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useTransform } from "framer-motion";
import { Kicker, Reveal, Words } from "@/components/ui/reveal";
import { shots } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * "Off the machine → finished": a molten wipe sweeps across the stage,
 * swapping the raw shot (runners, overflows, biscuit) for the trimmed part.
 */
export function Shots() {
  const [i, setI] = useState(0);
  const [trimmed, setTrimmed] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { margin: "-20% 0px -20% 0px" });
  const wipe = useMotionValue(0); // 0 = as cast, 100 = trimmed
  const clip = useMotionTemplate`inset(0 ${useTransform(wipe, (w) => 100 - w)}% 0 0)`;
  const edge = useTransform(wipe, (w) => `${w}%`);
  const edgeOpacity = useTransform(wipe, [0, 4, 96, 100], [0, 1, 1, 0]);

  useEffect(() => {
    const c = animate(wipe, trimmed ? 100 : 0, { duration: 1.1, ease: [0.76, 0, 0.24, 1] });
    return () => c.stop();
  }, [trimmed, wipe]);

  // Auto-play while on screen: cast → trim → next part.
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => {
      if (!trimmed) setTrimmed(true);
      else {
        wipe.set(0);
        setTrimmed(false);
        setI((n) => (n + 1) % shots.length);
      }
    }, trimmed ? 2600 : 1800);
    return () => clearTimeout(t);
  }, [inView, trimmed, i, wipe]);

  const s = shots[i];

  return (
    <section className="grain relative overflow-hidden bg-ink py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy/50 blur-[160px]" />
      </div>
      <div className="wrap relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <div>
          <Kicker>Shot to part</Kicker>
          <h2 className="display mt-6 text-[clamp(2.3rem,5vw,4.4rem)]">
            <Words text="Straight off the die. Then made perfect." hot={["perfect."]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-on-dark-muted">
              Every casting leaves the die with its runner, gates and overflows attached. Our trimming press and finishing team turn the shot into a
              clean part — these are real Kaja jobs.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-1">
            {shots.map((x, n) => (
              <li key={x.name}>
                <button
                  onClick={() => {
                    wipe.set(0);
                    setTrimmed(false);
                    setI(n);
                  }}
                  className={cn(
                    "group flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors duration-300",
                    n === i ? "bg-white/[0.06]" : "hover:bg-white/[0.03]",
                  )}
                >
                  <span className={cn("mono text-[0.6rem]", n === i ? "text-molten" : "text-on-dark-muted")}>0{n + 1}</span>
                  <span className={cn("display text-lg transition-colors", n === i ? "text-white" : "text-on-dark-muted group-hover:text-white")}>{x.name}</span>
                  {n === i && <motion.span layoutId="shot-dot" className="ml-auto h-2 w-2 rounded-full bg-molten shadow-[0_0_12px_#ff5a1f]" />}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div ref={stage} className="relative aspect-square overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_50%_40%,#1a2380,#070a33_70%)]">
            <div className="grid-dark absolute inset-0 opacity-50" />
            {/* Crosshair corners */}
            {["left-5 top-5 border-l border-t", "right-5 top-5 border-r border-t", "left-5 bottom-5 border-l border-b", "right-5 bottom-5 border-r border-b"].map((c) => (
              <span key={c} className={`absolute h-6 w-6 border-molten/60 ${c}`} />
            ))}

            {/* As cast (underneath) */}
            <div className="absolute inset-[12%] flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={s.shot} src={s.shot} alt={`${s.name} as cast`} className="max-h-full max-w-full object-contain drop-shadow-[0_30px_40px_rgb(0_0_0/0.6)]" />
            </div>
            {/* Trimmed (revealed by the wipe) */}
            <motion.div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#22307f,#080b38_70%)]" style={{ clipPath: clip }}>
              <div className="grid-dark absolute inset-0 opacity-50" />
              <div className="absolute inset-[18%] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={s.part} src={s.part} alt={`${s.name} trimmed`} className="max-h-full max-w-full scale-110 object-contain drop-shadow-[0_30px_40px_rgb(0_0_0/0.6)]" />
              </div>
            </motion.div>
            {/* Molten wipe edge */}
            <motion.div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-molten-2 shadow-[0_0_40px_14px_rgb(255_90_31/0.75)]" style={{ left: edge, opacity: edgeOpacity }} />

            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
              <div>
                <p className="mono text-[0.6rem] text-on-dark-muted">{s.note}</p>
              </div>
              <div className="flex shrink-0 rounded-full border border-white/15 bg-ink/70 p-1 backdrop-blur">
                {(["As cast", "Trimmed"] as const).map((label, n) => (
                  <button
                    key={label}
                    onClick={() => setTrimmed(n === 1)}
                    className={cn("relative rounded-full px-4 py-2 text-xs font-bold transition-colors", trimmed === (n === 1) ? "text-white" : "text-on-dark-muted")}
                  >
                    {trimmed === (n === 1) && <motion.span layoutId="shot-toggle" className="absolute inset-0 rounded-full bg-molten" />}
                    <span className="relative">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
