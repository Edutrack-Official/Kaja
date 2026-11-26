"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { parts, shopFloor } from "@/lib/site";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "All parts" },
  { id: "PDC", label: "High pressure die cast" },
  { id: "GDC", label: "Gravity die cast" },
] as const;

function ShopFloor() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], ["4%", "-46%"]), { stiffness: 70, damping: 20 });

  return (
    <div ref={ref} className="mt-28">
      <div className="wrap flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mono text-text-muted">From our shop floor</p>
          <h3 className="display mt-3 text-[clamp(1.8rem,3.6vw,3rem)] text-navy">Real parts. Real photos.</h3>
        </div>
        <p className="max-w-xs text-sm text-text-muted">Unretouched pictures of jobs taken on our inspection bench in Malumichampatti.</p>
      </div>
      <div className="mt-10 overflow-hidden">
        <motion.div style={{ x }} className="flex w-max gap-5 px-4">
          {shopFloor.map((s, i) => (
            <figure
              key={s.img}
              className={cn(
                "group relative w-[15rem] shrink-0 overflow-hidden rounded-3xl bg-ink shadow-[0_30px_60px_-30px_rgb(5_7_42/0.6)] sm:w-[19rem]",
                i % 2 ? "mt-12" : "",
              )}
            >
              <div className="aspect-[3/4] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt={s.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-110" />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 via-ink/60 to-transparent p-5 pt-16 text-white">
                <span className="mono rounded-md bg-molten px-2 py-1 text-[0.55rem]">{s.process}</span>
                <p className="mt-2 font-bold">{s.name}</p>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export function Parts() {
  const [f, setF] = useState<(typeof FILTERS)[number]["id"]>("all");
  const list = parts.map((p, i) => ({ ...p, no: i + 1 })).filter((p) => f === "all" || p.process === f);

  return (
    <section id="parts" className="blueprint relative overflow-hidden bg-paper pb-28 pt-24 text-text sm:pt-32">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker dark={false}>Parts portfolio</Kicker>
            <h2 className="display mt-6 text-[clamp(2.3rem,5.4vw,4.8rem)] text-navy">
              <Words text="Cast for the machines that matter." hot={["matter."]} />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-1 rounded-2xl border border-navy/10 bg-white p-1.5 shadow-[0_10px_30px_-20px_rgb(13_20_120/0.4)]">
              {FILTERS.map((x) => (
                <button
                  key={x.id}
                  onClick={() => setF(x.id)}
                  className={cn("relative rounded-xl px-4 py-2.5 text-sm font-bold transition-colors", f === x.id ? "text-white" : "text-text-muted hover:text-navy")}
                >
                  {f === x.id && <motion.span layoutId="part-filter" className="absolute inset-0 rounded-xl bg-navy" transition={{ duration: 0.5, ease: EASE }} />}
                  <span className="relative">{x.label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.figure
                layout
                key={p.img}
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="group relative overflow-hidden rounded-3xl border border-navy/10 bg-white p-4 shadow-[0_14px_40px_-28px_rgb(13_20_120/0.5)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(255_90_31/0.5)]"
                data-cursor
              >
                <div className="flex items-center justify-between">
                  <span className="mono text-[0.55rem] text-text-muted">KP-{String(p.no).padStart(3, "0")}</span>
                  <span className={cn("mono rounded-md px-1.5 py-0.5 text-[0.55rem]", p.process === "PDC" ? "bg-navy text-white" : "bg-molten text-white")}>{p.process}</span>
                </div>
                <div className="relative mx-auto my-3 aspect-square w-full">
                  {/* Dimension lines that draw on hover */}
                  <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
                    <path d="M8 4 H92 M8 1 V7 M92 1 V7" stroke="#ff5a1f" strokeWidth="0.6" fill="none" pathLength={1} strokeDasharray="1" className="[stroke-dashoffset:1] transition-[stroke-dashoffset] duration-700 ease-out-expo group-hover:[stroke-dashoffset:0]" />
                    <path d="M96 10 V90 M93 10 H99 M93 90 H99" stroke="#ff5a1f" strokeWidth="0.6" fill="none" pathLength={1} strokeDasharray="1" className="[stroke-dashoffset:1] transition-[stroke-dashoffset] delay-150 duration-700 ease-out-expo group-hover:[stroke-dashoffset:0]" />
                  </svg>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="absolute inset-[12%] h-[76%] w-[76%] object-contain drop-shadow-[0_18px_18px_rgb(5_7_42/0.3)] transition-transform duration-700 ease-out-expo group-hover:scale-[1.12] group-hover:-rotate-[8deg]"
                  />
                </div>
                <figcaption>
                  <p className="font-bold leading-tight text-navy">{p.name}</p>
                  <p className="mt-0.5 text-xs text-text-muted">{p.use}</p>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ShopFloor />
    </section>
  );
}
