"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { facilities, furnaces, machines } from "@/lib/site";
import { cn } from "@/lib/utils";

const HOTSPOTS = [
  { x: 7, y: 64, title: "Control panel", body: "Sets shot speed, intensification and cycle timing for repeatable castings." },
  { x: 37, y: 34, title: "Clamping unit", body: "Holds the two die halves shut against injection pressure, then opens to eject." },
  { x: 80, y: 64, title: "Injection unit", body: "Plunger drives molten metal from the shot sleeve into the die in milliseconds." },
  { x: 93, y: 18, title: "Accumulator", body: "Stores hydraulic energy for the fast shot and intensification stroke." },
];

function Furnace({ kg, type, fill, i }: { kg: number; type: string; fill: number; i: number }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-36 w-full max-w-[7.5rem] overflow-hidden rounded-b-[2.2rem] rounded-t-lg border-2 border-steel-2/40 bg-ink-2 sm:h-44">
        <motion.div
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ember via-molten to-molten-2"
          initial={{ height: "0%" }}
          whileInView={{ height: `${fill * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 0.2 + i * 0.15, ease: EASE }}
        >
          <div className="absolute inset-x-0 top-0 h-3 bg-[#ffe3a1]/70 blur-[2px]" />
          <div className="heat absolute inset-0 bg-molten-2/20" />
        </motion.div>
        <div className="absolute inset-y-0 left-2 w-1.5 rounded-full bg-white/10" />
      </div>
      <p className="display mt-4 text-xl sm:text-3xl">
        {kg}
        <span className="text-xs text-on-dark-muted sm:text-base"> kg</span>
      </p>
      <p className="mono mt-1 text-[0.6rem] text-on-dark-muted">{type}</p>
    </div>
  );
}

export function Plant() {
  const [model, setModel] = useState<keyof typeof machines>("TDC 250");
  const [spot, setSpot] = useState<number | null>(null);
  const specs = Object.entries(machines[model]);

  return (
    <section id="plant" className="grain relative overflow-hidden bg-ink py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-dark absolute inset-0 opacity-60" />
        <div className="absolute -left-40 top-20 h-[40rem] w-[40rem] rounded-full bg-navy/60 blur-[160px]" />
      </div>

      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker>Plant &amp; machinery</Kicker>
            <h2 className="display mt-6 max-w-4xl text-[clamp(2.3rem,5.4vw,4.8rem)]">
              <Words text="Built on Technocrats iron." hot={["iron."]} />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-on-dark-muted">Two cold-chamber high pressure die-casting cells, four furnaces and a dedicated trimming and machining line.</p>
          </Reveal>
        </div>

        {/* Machine with hotspots */}
        <Reveal className="relative mx-auto mt-16 max-w-5xl">
          <div className="absolute inset-x-[10%] bottom-0 h-1/3 rounded-full bg-molten/15 blur-[80px]" />
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/pdc-machine.webp" alt="Cold-chamber high pressure die-casting machine" className="relative w-full drop-shadow-[0_40px_50px_rgb(0_0_0/0.6)]" />
            {HOTSPOTS.map((h, n) => (
              <div key={h.title} className="absolute" style={{ left: `${h.x}%`, top: `${h.y}%` }}>
                <button
                  onMouseEnter={() => setSpot(n)}
                  onMouseLeave={() => setSpot(null)}
                  onClick={() => setSpot((s) => (s === n ? null : n))}
                  className="relative -ml-4 -mt-4 grid h-8 w-8 place-items-center rounded-full bg-molten text-white shadow-[0_0_0_6px_rgb(255_90_31/0.25)]"
                  aria-label={h.title}
                >
                  <span className="pulse-ring absolute inset-0 rounded-full bg-molten" />
                  <Plus className={cn("relative h-4 w-4 transition-transform duration-300", spot === n && "rotate-45")} />
                </button>
                <AnimatePresence>
                  {spot === n && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className={cn(
                        "absolute top-6 z-10 w-56 rounded-2xl border border-white/10 bg-ink/95 p-4 shadow-2xl backdrop-blur",
                        h.x > 60 ? "right-0" : "left-0",
                      )}
                    >
                      <p className="font-bold">{h.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-on-dark-muted">{h.body}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Spec board */}
          <Reveal>
            <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="mono text-[0.6rem] text-molten">Spec sheet</p>
                  <p className="display mt-2 text-2xl">PDC cells</p>
                </div>
                <div className="flex rounded-full border border-white/15 p-1">
                  {(Object.keys(machines) as (keyof typeof machines)[]).map((m) => (
                    <button key={m} onClick={() => setModel(m)} className={cn("relative rounded-full px-5 py-2 text-sm font-bold transition-colors", model === m ? "text-white" : "text-on-dark-muted")}>
                      {model === m && <motion.span layoutId="model-pill" className="absolute inset-0 rounded-full bg-molten" transition={{ duration: 0.45, ease: EASE }} />}
                      <span className="relative">{m}</span>
                    </button>
                  ))}
                </div>
              </div>
              <dl className="mt-8 divide-y divide-white/[0.07]">
                {specs.map(([label, [val, unit]], n) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-sm text-on-dark-muted">{label}</dt>
                    <dd className="relative h-6 overflow-hidden text-right">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={`${model}-${label}`}
                          className="mono block text-sm text-white"
                          initial={{ y: "110%", opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: "-110%", opacity: 0 }}
                          transition={{ duration: 0.45, delay: n * 0.025, ease: EASE }}
                        >
                          {val} <span className="normal-case text-on-dark-muted">{unit}</span>
                        </motion.span>
                      </AnimatePresence>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="mono text-[0.6rem] text-molten">Melting</p>
              <p className="display mt-2 text-2xl">725 kg of molten capacity</p>
            </Reveal>
            <div className="mt-10 grid grid-cols-4 gap-3 sm:gap-5">
              {furnaces.map((f, i) => (
                <Furnace key={f.kg} {...f} i={i} />
              ))}
            </div>

            <Reveal delay={0.1} className="mt-14 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="mono text-[0.6rem] text-molten">Casting &amp; finishing</p>
                <ul className="mt-4 grid gap-2.5 text-sm">
                  {facilities.casting.map((x) => (
                    <li key={x} className="flex gap-3 text-on-dark-muted">
                      <span className="mt-2 h-1 w-3 shrink-0 bg-molten" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mono text-[0.6rem] text-molten">Machining</p>
                <ul className="mt-4 grid gap-2.5 text-sm">
                  {facilities.machining.map((x) => (
                    <li key={x} className="flex gap-3 text-on-dark-muted">
                      <span className="mt-2 h-1 w-3 shrink-0 bg-molten" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
