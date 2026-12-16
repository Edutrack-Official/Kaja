"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Counter } from "@/components/ui/reveal";
import { Embers } from "@/components/ui/embers";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/magnetic";
import { site, stats } from "@/lib/site";
import { scrollToId } from "@/lib/scroll";

const TICKER = ["High pressure die casting", "Gravity die casting & sand casting", "Tooling & dies", "In-house machining", "ISO 9001:2015", "120 T & 250 T PDC", "13+ alloy grades"];

/** Hero entrances start as the intro's die opens. */
const T = 2.95;
const d = (s: number) => ({ "--d": `${T + s}s` }) as React.CSSProperties;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section ref={ref} id="top" className="grain relative min-h-svh overflow-hidden bg-ink">
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-56 h-[44rem] w-[44rem] rounded-full bg-navy/70 blur-[150px]" />
        <div className="absolute -bottom-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-molten/15 blur-[150px]" />
        <div className="grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
        <Embers />
      </div>

      {/* Full-bleed shop-floor photo, fading into the page */}
      <motion.div
        aria-hidden
        style={{ y: imgY }}
        className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-35 [mask-image:linear-gradient(180deg,black_20%,transparent_75%)] lg:w-[52%] lg:opacity-100 lg:[mask-image:linear-gradient(90deg,transparent,black_38%)]"
      >
        <div className="enter-fade absolute inset-0 overflow-hidden" style={d(0.1)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/sparks.webp" alt="" className="kenburns h-full w-full object-cover object-[60%_50%]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/50" />
        <div className="absolute inset-0 bg-navy/25 mix-blend-multiply" />
      </motion.div>

      <div className="wrap relative flex min-h-svh items-center pb-28 pt-32 sm:pt-36 lg:pb-20 lg:pt-28">
        <motion.div style={{ y, opacity: fade }} className="relative z-10 max-w-[44rem]">
          <p className="enter mono inline-flex flex-wrap items-center gap-2 text-on-dark-muted" style={d(0)}>
            <span className="rounded-full border border-molten/40 bg-molten/10 px-3 py-1 text-molten">{site.iso.standard} certified</span>
            <span>Est. {site.founded} · SIDCO, Coimbatore</span>
          </p>

          <h1 className="display mt-6 text-[clamp(2.9rem,min(6.4vw,10.5vh),6.4rem)]">
            <span className="-my-[0.16em] block overflow-hidden py-[0.16em]">
              <span className="line-up" style={d(0.05)}>Precision,</span>
            </span>
            <span className="-my-[0.16em] block overflow-hidden py-[0.16em]">
              <span className="line-up" style={d(0.15)}><span className="steel-text">cast in</span></span>
            </span>
            <span className="-my-[0.16em] block overflow-hidden py-[0.16em]">
              <span className="line-up" style={d(0.25)}><span className="molten-text">aluminium.</span></span>
            </span>
          </h1>

          <div className="enter mt-8 max-w-2xl" style={d(0.45)}>
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-white sm:text-base">End-to-end aluminium casting solutions</p>
            <p className="mt-3 text-base leading-relaxed text-on-dark-muted sm:text-lg">
              High-pressure die casting, gravity die casting and sand casting, integrated with in-house tooling design, tool development, precision
              machining and comprehensive quality inspection.
            </p>
            <p className="mono mt-4 text-molten-2">Engineered with precision. Manufactured with confidence.</p>
          </div>

          <div className="enter mt-10 flex flex-wrap items-center gap-3" style={d(0.6)}>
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

          <dl className="enter mt-10 grid max-w-2xl grid-cols-2 gap-y-6 border-t border-white/10 pt-7 sm:grid-cols-4" style={d(0.75)}>
            {stats.map((st, i) => (
              <div key={st.label} className={`pr-4 ${i % 2 ? "border-l border-white/10 pl-5" : ""} ${i > 0 ? "sm:border-l sm:border-white/10 sm:pl-5" : ""}`}>
                <dd className="display text-2xl text-white sm:text-[1.9rem]">
                  <Counter to={st.value} after={T + 0.9} />
                  <span className="text-molten">{st.suffix}</span>
                </dd>
                <dt className="mt-1 text-xs text-on-dark-muted">{st.label}</dt>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      {/* Capability ticker */}
      <div className="enter absolute inset-x-0 bottom-0 z-10 overflow-hidden border-y border-molten/40 bg-gradient-to-r from-ember via-molten to-molten-2 py-3 shadow-[0_-10px_60px_-10px_rgb(255_90_31/0.6)]" style={d(1)}>
        <div className="marquee flex w-max [animation-duration:30s]">
          {[0, 1].map((r) => (
            <div key={r} className="flex shrink-0 items-center">
              {TICKER.map((t) => (
                <span key={t} className="display flex items-center gap-6 px-6 text-sm uppercase tracking-[0.06em] text-white sm:text-base">
                  {t}
                  <svg viewBox="0 0 10 10" className="h-2.5 w-2.5 fill-ink/70" aria-hidden>
                    <path d="M5 0 6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8z" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
