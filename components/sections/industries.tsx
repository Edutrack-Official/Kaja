"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE, Kicker, Words } from "@/components/ui/reveal";
import { industries } from "@/lib/site";

/** Big list of industries; on desktop a photo follows the cursor over each row. */
export function Industries() {
  const box = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 24 });
  const sy = useSpring(y, { stiffness: 200, damping: 24 });

  const move = (e: React.PointerEvent) => {
    if (!box.current) return;
    const r = box.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <section className="grain relative overflow-hidden bg-ink py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-1/3 h-[36rem] w-[36rem] rounded-full bg-molten/10 blur-[150px]" />
      <div className="wrap relative">
        <Kicker>Industries we serve</Kicker>
        <h2 className="display mt-6 max-w-4xl text-[clamp(2.3rem,5.4vw,4.8rem)]">
          <Words text="Inside motors, pumps and vehicles near you." hot={["near", "you."]} />
        </h2>

        <div ref={box} onPointerMove={move} onPointerLeave={() => setHover(null)} className="relative mt-14 border-t border-white/10">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }}
              onPointerEnter={() => setHover(i)}
              className="group relative flex items-center gap-5 border-b border-white/10 py-6 sm:py-8"
              data-cursor
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-r from-molten/15 via-molten/5 to-transparent transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
              <span className="mono relative w-10 text-[0.6rem] text-molten">0{i + 1}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ind.img} alt="" className="relative h-12 w-12 rounded-xl object-cover lg:hidden" />
              <p className="display relative flex-1 text-[clamp(1.4rem,3.6vw,3rem)] text-on-dark-muted transition-all duration-500 group-hover:translate-x-4 group-hover:text-white">
                {ind.name}
              </p>
              <ArrowUpRight className="relative h-6 w-6 text-on-dark-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-molten" aria-hidden />
            </motion.div>
          ))}

          {/* Cursor-follow preview */}
          <motion.div className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block" style={{ x: sx, y: sy }}>
            <AnimatePresence>
              {hover !== null && (
                <motion.div
                  key={hover}
                  initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.6, rotate: 8 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute -left-28 -top-32 h-64 w-56 overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_50%_40%,#1d2a9e,#070a33)] shadow-2xl"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={industries[hover].img} alt="" className={`h-full w-full ${industries[hover].img.includes("/parts/") ? "object-contain p-8" : "object-cover"}`} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
