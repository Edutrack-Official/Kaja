"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { parts, shopFloor } from "@/lib/site";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "All parts" },
  { id: "PDC", label: "High pressure die cast" },
  { id: "GDC", label: "Gravity die cast" },
] as const;

/** Tile sizes for the photo wall (4-column grid on desktop; holes filled with grid-flow-dense). */
const SPANS = ["md:col-span-2 md:row-span-2", "", "md:row-span-2", "", "md:col-span-2", "", "", "md:row-span-2", "md:col-span-2", "", "md:col-span-2", ""];

function ShopFloor() {
  const [open, setOpen] = useState<number | null>(null);
  const shot = open === null ? null : shopFloor[open];
  const step = (d: number) => setOpen((n) => (n === null ? n : (n + d + shopFloor.length) % shopFloor.length));

  useEffect(() => {
    if (open === null) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((n) => (n === null ? n : (n + 1) % shopFloor.length));
      if (e.key === "ArrowLeft") setOpen((n) => (n === null ? n : (n - 1 + shopFloor.length) % shopFloor.length));
    };
    window.addEventListener("keydown", key);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <div className="wrap mt-28">
      <div className="grain relative overflow-hidden rounded-[36px] bg-ink p-5 text-white shadow-[0_50px_100px_-50px_rgb(5_7_42/0.8)] sm:p-10">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="grid-dark absolute inset-0 opacity-60" />
          <div className="absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-molten/15 blur-[140px]" />
          <div className="absolute -bottom-40 -left-20 h-[30rem] w-[30rem] rounded-full bg-navy/70 blur-[140px]" />
        </div>

        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mono inline-flex items-center gap-2 text-[0.62rem] text-molten">
              <span className="h-1.5 w-1.5 rounded-full bg-molten shadow-[0_0_10px_#ff5a1f]" /> From our shop floor
            </p>
            <h3 className="display mt-4 text-[clamp(2rem,4.4vw,3.6rem)]">
              Real parts. <span className="molten-text">Real photos.</span>
            </h3>
          </div>
          <div className="max-w-xs">
            <p className="text-sm leading-relaxed text-on-dark-muted">Castings we produce for our customers — as cast, trimmed and machined.</p>
            <p className="mono mt-3 text-[0.6rem] text-steel">{String(shopFloor.length).padStart(2, "0")} photos · tap to enlarge</p>
          </div>
        </div>

        <div className="relative mt-10 grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 md:grid-cols-4 lg:auto-rows-[13.5rem]">
          {shopFloor.map((s, i) => (
            <motion.button
              key={s.img}
              type="button"
              onClick={() => setOpen(i)}
              initial={{ clipPath: "inset(100% 0% 0% 0% round 22px)", opacity: 0.4 }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0% round 22px)", opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 1.1, delay: (i % 4) * 0.08, ease: [0.76, 0, 0.24, 1] }}
              className={cn(
                "group relative overflow-hidden rounded-[22px] bg-navy/40 text-left outline-none focus-visible:ring-2 focus-visible:ring-molten",
                i === 0 ? "col-span-2 row-span-2" : "",
                i === shopFloor.length - 1 && shopFloor.length % 2 === 0 ? "max-md:col-span-2" : "",
                SPANS[i % SPANS.length],
              )}
              aria-label={"Enlarge photo: " + s.name}
              data-cursor
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt={s.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.08]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/10 transition-colors duration-500 group-hover:ring-molten/60" />

              <span className="mono absolute left-3 top-3 rounded-md bg-ink/60 px-2 py-1 text-[0.55rem] text-white/80 backdrop-blur sm:left-4 sm:top-4">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute right-3 top-3 grid h-8 w-8 scale-75 place-items-center rounded-full bg-molten text-white opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 sm:right-4 sm:top-4">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden />
              </span>

              <span className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                <span className={cn("mono inline-block rounded-md px-1.5 py-0.5 text-[0.55rem] text-white", s.process === "PDC" ? "bg-navy" : "bg-molten")}>{s.process}</span>
                <span className="mt-1.5 block translate-y-1 text-sm font-bold leading-snug text-white transition-transform duration-500 group-hover:translate-y-0 sm:text-base">{s.name}</span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {shot && (
          <motion.div
            className="fixed inset-0 z-[300] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={shot.name}
          >
            <motion.figure
              key={shot.img}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="relative flex max-h-full w-full max-w-4xl flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot.img} alt={shot.name} className="max-h-[74vh] w-full rounded-3xl object-contain" />
              <figcaption className="mt-4 flex items-center justify-between gap-4 text-white">
                <div>
                  <span className={cn("mono rounded-md px-1.5 py-0.5 text-[0.55rem]", shot.process === "PDC" ? "bg-navy" : "bg-molten")}>{shot.process}</span>
                  <p className="display mt-2 text-lg sm:text-xl">{shot.name}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="mono mr-2 hidden text-[0.6rem] text-on-dark-muted sm:inline">
                    {String((open ?? 0) + 1).padStart(2, "0")} / {String(shopFloor.length).padStart(2, "0")}
                  </span>
                  <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-molten hover:bg-molten">
                    <ChevronLeft className="h-5 w-5" aria-hidden />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next photo" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-molten hover:bg-molten">
                    <ChevronRight className="h-5 w-5" aria-hidden />
                  </button>
                </div>
              </figcaption>
            </motion.figure>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-molten hover:bg-molten sm:right-8 sm:top-8">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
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
