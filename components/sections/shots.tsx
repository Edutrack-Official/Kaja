"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Kicker, Reveal, Words } from "@/components/ui/reveal";
import { finished } from "@/lib/site";
import { cn } from "@/lib/utils";

const WIPE = [0.76, 0, 0.24, 1] as const;

/** Finished parts: a molten wipe sweeps across the stage to reveal each finished component. */
export function Shots() {
  const [i, setI] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { margin: "-20% 0px -20% 0px" });

  // Auto-play while on screen.
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setI((n) => (n + 1) % finished.length), 3200);
    return () => clearTimeout(t);
  }, [inView, i]);

  const s = finished[i];

  return (
    <section id="finished" className="grain relative overflow-hidden bg-ink py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy/50 blur-[160px]" />
      </div>
      <div className="wrap relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <div>
          <Kicker>Finished parts</Kicker>
          <h2 className="display mt-6 text-[clamp(2.3rem,5vw,4.4rem)]">
            <Words text="Finished. Inspected. Ready to fit." hot={["Ready"]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-on-dark-muted">
              Trimmed, deburred and machined where the drawing calls for it — these are finished Kaja components, delivered ready for your assembly line.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-1">
            {finished.map((x, n) => (
              <li key={x.name}>
                <button
                  onClick={() => setI(n)}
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
            {["left-5 top-5 border-l border-t", "right-5 top-5 border-r border-t", "left-5 bottom-5 border-l border-b", "right-5 bottom-5 border-r border-b"].map((c) => (
              <span key={c} className={`absolute h-6 w-6 border-molten/60 ${c}`} />
            ))}

            <AnimatePresence initial={false}>
              <motion.div
                key={s.img}
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#22307f,#080b38_70%)]"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                exit={{ opacity: 1, transition: { duration: 1.1 } }}
                transition={{ duration: 1.1, ease: WIPE }}
              >
                <div className="grid-dark absolute inset-0 opacity-50" />
                <motion.div
                  className="absolute inset-[16%] flex items-center justify-center"
                  initial={{ scale: 0.9, opacity: 0.4 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.4, ease: WIPE }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.img} alt={s.name} className="max-h-full max-w-full object-contain drop-shadow-[0_30px_40px_rgb(0_0_0/0.6)]" />
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Molten wipe edge, re-run on every change */}
            <motion.div
              key={`edge-${i}`}
              className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-molten-2 shadow-[0_0_40px_14px_rgb(255_90_31/0.75)]"
              initial={{ left: "0%", opacity: 0 }}
              animate={{ left: "100%", opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.1, ease: WIPE, opacity: { duration: 1.1, times: [0, 0.05, 0.9, 1] } }}
            />

            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
              <div>
                <p className="display text-lg text-white">{s.name}</p>
                <p className="mono mt-1 text-[0.6rem] text-on-dark-muted">{s.note}</p>
              </div>
              <span className="mono shrink-0 rounded-full border border-white/15 bg-ink/70 px-3 py-1.5 text-[0.6rem] text-molten-2 backdrop-blur">
                0{i + 1} / 0{finished.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
