"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { EASE, Kicker } from "@/components/ui/reveal";
import { steps } from "@/lib/site";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------
   Scroll-driven die-casting cell. Every element is positioned from one
   progress value (0–1) so the whole machine is scrubbable.
   --------------------------------------------------------------- */

const STEP_AT = [0, 0.16, 0.36, 0.5, 0.7, 0.84];

const smooth = (t: number) => t * t * (3 - 2 * t);
/** Piecewise interpolation with smoothstep easing inside each segment. */
function k(v: number, ins: number[], outs: number[]) {
  if (v <= ins[0]) return outs[0];
  for (let i = 1; i < ins.length; i++) {
    if (v <= ins[i]) {
      const t = smooth((v - ins[i - 1]) / (ins[i] - ins[i - 1] || 1));
      return outs[i - 1] + (outs[i] - outs[i - 1]) * t;
    }
  }
  return outs[outs.length - 1];
}

/** Cast part (cross-section), centred on the parting line at (0,0). */
const CAVITY =
  "M-14 -78 h28 v48 h18 a6 6 0 0 1 6 6 v48 a6 6 0 0 1 -6 6 h-18 v48 h-28 v-48 h-18 a6 6 0 0 1 -6 -6 v-48 a6 6 0 0 1 6 -6 h18 z";
const RUNNER = "M-6 74 h12 v26 h-66 v-12 h54 z";
const BISCUIT = "M-80 80 h22 v28 h-22 a4 4 0 0 1 -4 -4 v-20 a4 4 0 0 1 4 -4 z";
const CX = 470;
const CY = 250;

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const tempRef = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.6, restDelta: 0.0002 });

  // Phones: zoom in and pan the "camera" to follow the action across the cell.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const camX = useTransform(p, [0, 0.14, 0.24, 0.34, 0.5, 0.6, 0.68, 1], ["30%", "30%", "12%", "4%", "4%", "-6%", "-33%", "-33%"]);

  const apply = (v: number) => {
    const root = svg.current;
    if (!root) return;
    const $ = (id: string) => root.querySelector<SVGElement>(`[data-k="${id}"]`);
    const set = (id: string, attr: string, val: string | number) =>
      root.querySelectorAll(`[data-k="${id}"]`).forEach((el) => el.setAttribute(attr, String(val)));

    // 01 Melt
    const temp = Math.round(k(v, [0, 0.12], [25, 680]));
    if (tempRef.current) tempRef.current.textContent = String(temp);
    set("ftemp", "data-t", temp);
    const ft = $("ftemp");
    if (ft) ft.textContent = `${temp}°C`;
    set("fglow", "opacity", k(v, [0, 0.12], [0.15, 1]));

    // 02 Ladle, pour, inject
    const ins = [0, 0.1, 0.13, 0.16, 0.21, 0.24, 0.27, 0.29, 0.35];
    const lx = k(v, ins, [92, 92, 92, 92, 335, 335, 335, 335, 92]);
    const ly = k(v, ins, [236, 236, 288, 236, 226, 226, 226, 226, 236]);
    const lr = k(v, ins, [0, 0, 0, 0, 0, -62, -62, 0, 0]);
    set("ladle", "transform", `translate(${lx.toFixed(1)} ${ly.toFixed(1)}) rotate(${lr.toFixed(1)})`);
    set("lmetal", "opacity", k(v, [0.125, 0.135, 0.25, 0.27], [0, 1, 1, 0]));
    set("stream", "opacity", k(v, [0.235, 0.245, 0.265, 0.275], [0, 1, 1, 0]));

    const pour = k(v, [0.24, 0.27], [0, 1]);
    const head = k(v, [0.28, 0.345], [228, 392]);
    set("head", "transform", `translate(${head.toFixed(1)} 0)`);
    set("rod", "width", Math.max(0, head - 40).toFixed(1));
    const metalLeft = Math.max(head + 12, 410 - pour * 120);
    set("smetal", "x", metalLeft.toFixed(1));
    set("smetal", "width", Math.max(0, 410 - metalLeft).toFixed(1));

    const fill = k(v, [0.29, 0.35], [0, 1]);
    set("fill", "y", (360 - fill * 190).toFixed(1));
    set("fill", "height", (fill * 190).toFixed(1));

    // 03 Solidify
    set("steel", "opacity", k(v, [0.38, 0.48], [0, 1]));
    set("needle", "transform", `rotate(${k(v, [0.3, 0.36, 0.48, 0.52], [-120, 70, 70, -120]).toFixed(1)})`);
    set("pulse", "opacity", k(v, [0.36, 0.38, 0.47, 0.49], [0, 1, 1, 0]));

    set("hole", "opacity", k(v, [0.5, 0.52], [1, 0]));
    // 04 Open, eject, fly to the trim station, trim
    const open = k(v, [0.5, 0.56], [0, 90]);
    set("mdie", "transform", `translate(${open.toFixed(1)} 0)`);
    const eject = k(v, [0.56, 0.59], [0, 24]);
    set("pins", "transform", `translate(${(open + eject * 0.8).toFixed(1)} 0)`);
    const flyX = k(v, [0.59, 0.645], [0, 154]);
    const flyY = k(v, [0.59, 0.617, 0.645], [0, -80, 0]);
    const spin = k(v, [0.59, 0.645], [0, 360]);
    set(
      "shot",
      "transform",
      `translate(${(CX + open + eject + flyX).toFixed(1)} ${(CY + flyY).toFixed(1)}) rotate(${spin.toFixed(1)})`,
    );
    set("ram", "transform", `translate(0 ${k(v, [0.645, 0.665, 0.68, 0.7], [0, 16, 16, 0]).toFixed(1)})`);
    set("runner", "transform", `translate(0 ${k(v, [0.665, 0.72], [0, 150]).toFixed(1)})`);
    set("runner", "opacity", k(v, [0.665, 0.72], [1, 0]));

    // 05 Machine
    set("tool", "transform", `translate(0 ${k(v, [0.7, 0.75, 0.8, 0.84], [0, 104, 104, 0]).toFixed(1)})`);
    set("chips", "opacity", k(v, [0.74, 0.75, 0.79, 0.8], [0, 1, 1, 0]));
    set("bore", "height", (k(v, [0.745, 0.8], [0, 156])).toFixed(1));

    // 06 Inspect
    set("scan", "transform", `translate(0 ${k(v, [0.86, 0.94], [0, 190]).toFixed(1)})`);
    set("scan", "opacity", k(v, [0.85, 0.86, 0.93, 0.945], [0, 1, 1, 0]));
    set("dim", "stroke-dashoffset", k(v, [0.9, 0.96], [200, 0]).toFixed(1));
    set("dimtxt", "opacity", k(v, [0.94, 0.96], [0, 1]));
    set("check", "opacity", k(v, [0.94, 0.98], [0, 1]));
    set("check", "transform", `translate(686 190) scale(${k(v, [0.94, 0.98], [0.4, 1]).toFixed(2)})`);

    let s = 0;
    STEP_AT.forEach((t, i) => v >= t && (s = i));
    setStep((prev) => (prev === s ? prev : s));
  };

  useMotionValueEvent(p, "change", apply);
  useEffect(() => apply(p.get()), []); // eslint-disable-line react-hooks/exhaustive-deps

  const st = steps[step];

  return (
    <section ref={ref} id="process" className="relative h-[620vh] bg-ink">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="grid-dark absolute inset-0 opacity-70" />
          <div className="absolute right-[-10%] top-1/2 h-[46rem] w-[46rem] -translate-y-1/2 rounded-full bg-navy/60 blur-[160px]" />
          <div className="absolute bottom-[-20%] left-[30%] h-[30rem] w-[30rem] rounded-full bg-molten/10 blur-[140px]" />
        </div>

        <div className="wrap relative grid h-full grid-rows-[auto_1fr_auto] gap-2 pb-24 pt-24 sm:pb-8 lg:grid-cols-[0.78fr_1.22fr] lg:grid-rows-1 lg:items-center lg:gap-10 lg:py-0">
          {/* Copy */}
          <div>
            <Kicker>How a Kaja part is made</Kicker>
            <h2 className="display mt-4 text-[clamp(2rem,4.6vw,4rem)]">
              Ingot to <span className="molten-text">inspected</span> part.
            </h2>

            {/* Step rail */}
            <div className="mt-6 flex gap-1.5 lg:mt-10">
              {steps.map((s, i) => (
                <div key={s.no} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div className={cn("h-full rounded-full bg-molten transition-transform duration-700 ease-out-expo", step >= i ? "translate-x-0" : "-translate-x-full")} />
                </div>
              ))}
            </div>

            <div className="relative mt-8 hidden min-h-[17rem] lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="display text-7xl text-white/10">{st.no}</span>
                    <span className="display text-4xl">{st.title}</span>
                  </div>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-on-dark-muted">{st.body}</p>
                  <p className="mono mt-6 inline-flex rounded-full border border-molten/30 bg-molten/10 px-4 py-2 text-[0.62rem] text-molten-2">{st.kit}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="mono mt-4 hidden text-[0.6rem] text-on-dark-muted lg:block">
              Melt temp <span ref={tempRef} className="text-molten-2">25</span>°C · Scroll to run the cell
            </p>
          </div>

          {/* Machine */}
          <div className="relative flex h-full min-h-0 items-center overflow-hidden lg:overflow-visible">
            <motion.div className="h-full w-full" style={narrow ? { x: camX, scale: 1.7 } : undefined}>
            <svg ref={svg} viewBox="20 90 800 370" className="h-full max-h-[min(36rem,56svh)] w-full overflow-visible lg:max-h-[40rem]" preserveAspectRatio="xMidYMid meet" aria-hidden>
              <defs>
                <linearGradient id="pr-molten" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ffe3a1" />
                  <stop offset="0.3" stopColor="#ffb547" />
                  <stop offset="0.7" stopColor="#ff5a1f" />
                  <stop offset="1" stopColor="#c2260a" />
                </linearGradient>
                <linearGradient id="pr-steel" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f2f4f9" />
                  <stop offset="0.4" stopColor="#a5aec0" />
                  <stop offset="0.6" stopColor="#e8ebf2" />
                  <stop offset="1" stopColor="#7d879c" />
                </linearGradient>
                <linearGradient id="pr-die" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#1b2470" />
                  <stop offset="1" stopColor="#111850" />
                </linearGradient>
                <linearGradient id="pr-metal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#5d6886" />
                  <stop offset="0.5" stopColor="#c9d0dc" />
                  <stop offset="1" stopColor="#4a5470" />
                </linearGradient>
                <filter id="pr-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="8" />
                </filter>
                <clipPath id="pr-part">
                  <path d={CAVITY} transform={`translate(${CX} ${CY})`} />
                </clipPath>
                <clipPath id="pr-gate">
                  <path d={RUNNER} transform={`translate(${CX} ${CY})`} />
                  <path d={BISCUIT} transform={`translate(${CX} ${CY})`} />
                </clipPath>
              </defs>

              {/* Floor */}
              <line x1="20" y1="432" x2="820" y2="432" stroke="rgb(255 255 255 / 0.12)" />
              {Array.from({ length: 40 }, (_, i) => (
                <line key={i} x1={24 + i * 20} y1="432" x2={14 + i * 20} y2="442" stroke="rgb(255 255 255 / 0.06)" />
              ))}

              {/* Furnace */}
              <g>
                <rect x="34" y="290" width="116" height="142" rx="10" fill="#0d1240" stroke="rgb(255 255 255 / 0.12)" />
                <rect x="44" y="300" width="96" height="20" rx="4" fill="#060826" />
                <ellipse cx="92" cy="310" rx="44" ry="7" fill="url(#pr-molten)" />
                <ellipse data-k="fglow" cx="92" cy="306" rx="60" ry="26" fill="#ff5a1f" filter="url(#pr-glow)" opacity="0.15" />
                <rect x="52" y="340" width="80" height="44" rx="6" fill="#060826" stroke="rgb(255 90 31 / 0.35)" />
                <text data-k="ftemp" x="92" y="368" textAnchor="middle" fontSize="15" fontWeight="700" fill="#ffb547" style={{ fontFamily: "var(--font-jetbrains)" }}>
                  25°C
                </text>
                <text x="92" y="410" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#99a0c0" style={{ fontFamily: "var(--font-jetbrains)" }}>
                  FURNACE
                </text>
              </g>

              {/* Machine base */}
              <rect x="170" y="384" width="490" height="48" rx="6" fill="#0b1040" stroke="rgb(255 255 255 / 0.1)" />
              {/* Tie bars */}
              <rect x="392" y="160" width="268" height="9" rx="4.5" fill="url(#pr-metal)" />
              <rect x="392" y="372" width="268" height="9" rx="4.5" fill="url(#pr-metal)" />

              {/* Shot sleeve + plunger */}
              <rect x="180" y="328" width="230" height="32" rx="4" fill="#0a0e33" stroke="rgb(201 208 220 / 0.45)" />
              <rect x="320" y="318" width="30" height="12" fill="#0a0e33" stroke="rgb(201 208 220 / 0.45)" />
              <rect data-k="smetal" x="410" y="332" width="0" height="24" fill="url(#pr-molten)" />
              <rect data-k="rod" x="40" y="338" width="188" height="12" fill="url(#pr-metal)" />
              <g data-k="head" transform="translate(228 0)">
                <rect x="0" y="331" width="14" height="26" rx="2" fill="#c9d0dc" />
              </g>
              <rect x="20" y="326" width="26" height="36" rx="4" fill="#151c55" stroke="rgb(255 255 255 / 0.12)" />
              <text x="270" y="378" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#99a0c0" style={{ fontFamily: "var(--font-jetbrains)" }}>
                SHOT SLEEVE
              </text>

              {/* Fixed platen + cover die */}
              <rect x="392" y="140" width="18" height="250" rx="3" fill="#151c55" />
              <rect x="410" y="176" width="60" height="196" fill="url(#pr-die)" stroke="rgb(255 255 255 / 0.1)" />
              <text x="462" y="132" textAnchor="end" fontSize="9" letterSpacing="1.5" fill="#99a0c0" style={{ fontFamily: "var(--font-jetbrains)" }}>
                COVER DIE
              </text>

              {/* Pressure gauge */}
              <g transform="translate(372 120)">
                <circle r="16" fill="#060826" stroke="rgb(201 208 220 / 0.5)" />
                <path d="M-11 6 A12 12 0 1 1 11 6" fill="none" stroke="rgb(255 90 31 / 0.6)" strokeWidth="2" />
                <line data-k="needle" x1="0" y1="0" x2="0" y2="-11" stroke="#ffb547" strokeWidth="2" strokeLinecap="round" transform="rotate(-120)" />
                <circle r="2.5" fill="#ffb547" />
                <circle data-k="pulse" r="22" fill="none" stroke="#ff5a1f" strokeWidth="1.5" opacity="0" />
              </g>

              {/* Cast metal: molten fill rising, then cooling to aluminium */}
              <g data-k="hole">
                <path d={CAVITY} transform={`translate(${CX} ${CY})`} fill="#05072a" stroke="rgb(201 208 220 / 0.25)" />
                <path d={RUNNER} transform={`translate(${CX} ${CY})`} fill="#05072a" />
              </g>

              {/* Moving die + platen */}
              <g data-k="mdie">
                <rect x="470" y="176" width="60" height="196" fill="url(#pr-die)" stroke="rgb(255 255 255 / 0.1)" />
                <rect x="530" y="140" width="18" height="250" rx="3" fill="#151c55" />
                <text x="478" y="132" textAnchor="start" fontSize="9" letterSpacing="1.5" fill="#99a0c0" style={{ fontFamily: "var(--font-jetbrains)" }}>
                  EJECTOR DIE
                </text>
              </g>
              <g data-k="pins">
                {[214, 250, 286].map((y) => (
                  <rect key={y} x="500" y={y - 3} width="48" height="6" rx="2" fill="url(#pr-metal)" opacity="0.9" />
                ))}
              </g>

              {/* The casting itself (moves with the ejector die, then flies to the trim station) */}
              <g data-k="shot" transform={`translate(${CX} ${CY})`}>
                <g transform={`translate(${-CX} ${-CY})`} clipPath="url(#pr-part)">
                  <rect data-k="fill" x="380" y="360" width="180" height="0" fill="url(#pr-molten)" />
                  <rect data-k="steel" x="380" y="150" width="180" height="230" fill="url(#pr-steel)" opacity="0" />
                </g>
                {/* Runner + biscuit break away on the trim press */}
                <g data-k="runner">
                  <g transform={`translate(${-CX} ${-CY})`} clipPath="url(#pr-gate)">
                    <rect data-k="fill" x="380" y="360" width="180" height="0" fill="url(#pr-molten)" />
                    <rect data-k="steel" x="380" y="150" width="180" height="230" fill="url(#pr-steel)" opacity="0" />
                  </g>
                </g>
                {/* Machined bore */}
                <rect data-k="bore" x="-5" y="-78" width="10" height="0" fill="#05072a" />
              </g>

              {/* Trim / machining station */}
              <g>
                <rect x="680" y="372" width="120" height="12" rx="3" fill="#151c55" />
                <rect x="690" y="384" width="100" height="48" rx="4" fill="#0b1040" stroke="rgb(255 255 255 / 0.1)" />
                <text x="740" y="412" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#99a0c0" style={{ fontFamily: "var(--font-jetbrains)" }}>
                  TRIM · MACHINE
                </text>
                <g data-k="ram">
                  <rect x="690" y="96" width="100" height="16" rx="3" fill="#151c55" stroke="rgb(255 255 255 / 0.12)" />
                  <rect x="700" y="112" width="18" height="44" fill="url(#pr-metal)" opacity="0.5" />
                  <rect x="762" y="112" width="18" height="44" fill="url(#pr-metal)" opacity="0.5" />
                </g>
                <g data-k="tool">
                  <rect x="733" y="40" width="10" height="56" fill="url(#pr-metal)" />
                  <path d="M733 96 h10 l-5 12 z" fill="#ffb547" />
                  <g data-k="chips" opacity="0">
                    {[-10, -4, 4, 10].map((dx, i) => (
                      <circle key={i} cx={738 + dx} cy={110 + (i % 2) * 6} r="1.6" fill="#ffd27a" />
                    ))}
                  </g>
                </g>
              </g>

              {/* Inspection */}
              <g data-k="scan" opacity="0">
                <rect x="676" y="160" width="128" height="3" fill="#ff5a1f" />
                <rect x="676" y="150" width="128" height="22" fill="#ff5a1f" opacity="0.15" />
              </g>
              <path data-k="dim" d="M790 172 V328 M784 172 H796 M784 328 H796" stroke="#ffb547" strokeWidth="1.2" fill="none" strokeDasharray="200" strokeDashoffset="200" />
              <text data-k="dimtxt" x="800" y="254" textAnchor="start" fontSize="10" fill="#ffb547" opacity="0" style={{ fontFamily: "var(--font-jetbrains)" }}>
                156.0
              </text>
              <g data-k="check" opacity="0" transform="translate(686 190) scale(0.4)">
                <circle r="16" fill="#22c55e" />
                <path d="M-7 0 l5 5 l9 -10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              {/* Ladle (drawn last so it sits in front) */}
              <g data-k="ladle" transform="translate(92 236)">
                <path d="M18 -14 L84 -60" stroke="#8c96aa" strokeWidth="4" strokeLinecap="round" />
                <path d="M-22 -18 h44 l-6 32 a8 8 0 0 1 -8 6 h-16 a8 8 0 0 1 -8 -6 z" fill="#2a3266" stroke="#c9d0dc" strokeWidth="1.5" />
                <ellipse data-k="lmetal" cx="0" cy="-16" rx="20" ry="4" fill="url(#pr-molten)" opacity="0" />
              </g>
              <rect data-k="stream" x="332" y="250" width="6" height="80" rx="3" fill="url(#pr-molten)" opacity="0" />
            </svg>
            </motion.div>
          </div>

          {/* Phone caption */}
          <div className="relative z-10 min-h-[8.5rem] pt-3 lg:hidden">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35, ease: EASE }}>
                <p className="display text-2xl">
                  <span className="mr-2 text-molten">{st.no}</span>
                  {st.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">{st.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
