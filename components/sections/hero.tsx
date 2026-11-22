"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Embers } from "@/components/ui/embers";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/magnetic";
import { EASE } from "@/components/ui/reveal";
import { heroParts, site } from "@/lib/site";
import { scrollToId } from "@/lib/scroll";

/** Hero entrances start as the intro's die opens. */
const T = 2.95;
const d = (s: number) => ({ "--d": `${T + s}s` }) as React.CSSProperties;

function Turntable() {
  const [i, setI] = useState(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 80, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 80, damping: 16 });

  useEffect(() => {
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => setI((n) => (n + 1) % heroParts.length), 3600);
    }, (T + 2) * 1000);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  const p = heroParts[i];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem] [perspective:1200px]">
      {/* Rings */}
      <div className="absolute inset-[4%] rounded-full border border-white/[0.07]" />
      <div className="spin-slow absolute inset-[10%] rounded-full border border-dashed border-steel/20" />
      <div className="spin-rev absolute inset-[18%] rounded-full border border-molten/20 [border-style:dotted]" />
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-[4%] h-[92%] w-[92%]" aria-hidden>
        {Array.from({ length: 60 }, (_, k) => (
          <line key={k} x1="50" y1="0.6" x2="50" y2={k % 5 === 0 ? 3.4 : 1.8} stroke={k % 15 === 0 ? "#ff5a1f" : "rgb(201 208 220 / 0.35)"} strokeWidth={k % 5 === 0 ? 0.35 : 0.2} transform={`rotate(${k * 6} 50 50)`} />
        ))}
      </svg>

      {/* Heat glow + platform */}
      <div className="heat absolute left-1/2 top-[58%] h-[46%] w-[70%] -translate-x-1/2 rounded-full bg-molten/30 blur-[70px]" />
      <div className="absolute bottom-[14%] left-1/2 h-[14%] w-[66%] -translate-x-1/2 rounded-[50%] border border-molten/40 bg-[radial-gradient(ellipse_at_center,rgb(255_90_31/0.35),rgb(13_20_120/0.4)_55%,transparent_72%)] shadow-[0_0_60px_rgb(255_90_31/0.35)]" />
      <div className="absolute bottom-[17%] left-1/2 h-[6%] w-[44%] -translate-x-1/2 rounded-[50%] bg-black/50 blur-md" />

      {/* Part */}
      <motion.div className="absolute inset-[16%] [transform-style:preserve-3d]" style={{ rotateX: rx, rotateY: ry }}>
        <AnimatePresence mode="popLayout">
          <motion.div
            key={p.img}
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, rotateY: -70, scale: 0.7, y: -40, filter: "blur(12px) brightness(2)" }}
            animate={{ opacity: 1, rotateY: 0, scale: 1, y: 0, filter: "blur(0px) brightness(1)" }}
            exit={{ opacity: 0, rotateY: 70, scale: 0.85, y: 20, filter: "blur(10px) brightness(0.6)" }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <div className="float-y relative h-[78%] w-[78%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt={p.name} className="h-full w-full object-contain drop-shadow-[0_30px_40px_rgb(0_0_0/0.65)]" />
              {/* Inspection scan */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <motion.div
                  className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-molten-2/40 to-transparent"
                  initial={{ top: "-15%" }}
                  animate={{ top: "110%" }}
                  transition={{ duration: 1.4, delay: 0.5, ease: "easeInOut" }}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Callouts */}
      <AnimatePresence mode="wait">
        <motion.div key={p.name} className="pointer-events-none absolute inset-0" initial="hide" animate="show" exit="hide">
          <motion.div
            className="absolute left-0 top-[16%] sm:-left-4"
            variants={{ hide: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { delay: 0.7, duration: 0.6, ease: EASE } } }}
          >
            <p className="mono text-[0.6rem] text-molten">Part</p>
            <p className="display mt-1 text-lg sm:text-xl">{p.name}</p>
            <div className="mt-2 h-px w-24 bg-gradient-to-r from-molten to-transparent" />
          </motion.div>
          <motion.div
            className="absolute bottom-[6%] right-0 text-right sm:-right-2"
            variants={{ hide: { opacity: 0, x: 20 }, show: { opacity: 1, x: 0, transition: { delay: 0.85, duration: 0.6, ease: EASE } } }}
          >
            <p className="mono text-[0.6rem] text-on-dark-muted">{p.process}</p>
            <p className="mono mt-1 text-[0.6rem] text-steel">{p.alloy}</p>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Progress pips */}
      <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
        {heroParts.map((_, k) => (
          <button key={k} onClick={() => setI(k)} aria-label={`Show part ${k + 1}`} className="grid h-6 place-items-center">
            <span className={`block h-1 rounded-full transition-all duration-500 ${k === i ? "w-8 bg-molten" : "w-3 bg-white/20"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yArt = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" className="grain relative min-h-svh overflow-hidden bg-ink">
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-56 h-[44rem] w-[44rem] rounded-full bg-navy/70 blur-[150px]" />
        <div className="absolute -bottom-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-molten/15 blur-[150px]" />
        <div className="grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
        <Embers />
      </div>

      <div className="wrap relative grid min-h-svh items-center gap-10 pb-24 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-16 lg:pt-24">
        <motion.div style={{ y, opacity: fade }} className="relative z-10">
          <p className="enter mono inline-flex flex-wrap items-center gap-2 text-on-dark-muted" style={d(0)}>
            <span className="rounded-full border border-molten/40 bg-molten/10 px-3 py-1 text-molten">{site.iso.standard} certified</span>
            <span>Est. {site.founded} · SIDCO, Coimbatore</span>
          </p>

          <h1 className="display mt-7 text-[clamp(2.9rem,7.4vw,6.9rem)]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="line-up" style={d(0.05)}>Precision,</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="line-up" style={d(0.15)}><span className="steel-text">cast in</span></span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <span className="line-up" style={d(0.25)}><span className="molten-text">aluminium.</span></span>
            </span>
          </h1>

          <p className="enter mt-7 max-w-xl text-base leading-relaxed text-on-dark-muted sm:text-lg" style={d(0.45)}>
            Pressure and gravity die-cast components, built on our own tooling and machined in-house — from the first die design to the last inspected part.
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={d(0.6)}>
            <Magnetic strength={0.25}>
              <a
                href="#quote"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("quote");
                }}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-molten px-7 py-4 font-bold text-white shadow-[0_20px_50px_-12px_rgb(255_90_31/0.8)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-molten-2 to-molten transition-transform duration-700 ease-out-expo group-hover:translate-x-0" />
                <span className="relative">Request a quote</span>
                <span className="relative grid h-7 w-7 place-items-center rounded-full bg-white/20">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                </span>
              </a>
            </Magnetic>
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Kaja Precisions, I'd like a quote for a casting.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 px-6 py-4 font-semibold text-white transition-colors duration-300 hover:border-[#25d366] hover:text-[#25d366]"
            >
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
            </a>
          </div>

          <dl className="enter mt-12 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4" style={d(0.8)}>
            {[
              ["PDC", "120 & 250 T"],
              ["GDC", "Permanent mould"],
              ["Tooling", "Dies in-house"],
              ["Machining", "Ready to fit"],
            ].map(([k, v]) => (
              <div key={k} className="bg-ink/80 px-4 py-3.5 backdrop-blur">
                <dt className="mono text-[0.6rem] text-molten">{k}</dt>
                <dd className="mt-1 text-sm font-semibold text-on-dark">{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div style={{ y: yArt }} className="relative">
          <div style={d(0.3)} className="enter">
            <Turntable />
          </div>
        </motion.div>
      </div>

      <button
        onClick={() => scrollToId("about")}
        className="enter absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-on-dark-muted transition-colors hover:text-white lg:flex"
        style={d(1.2)}
      >
        <span className="mono text-[0.6rem]">Scroll to explore</span>
        <ArrowDownRight className="h-4 w-4 animate-bounce" aria-hidden />
      </button>
    </section>
  );
}
