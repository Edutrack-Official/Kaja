"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ClipboardCheck, Microscope, Plus, Ruler } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { Tilt } from "@/components/ui/tilt";
import { faqs, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const PILLARS = [
  { icon: ClipboardCheck, title: "Graded alloys", body: "Material is cast to the grade on your drawing — from LM and ADC series to customer specifications." },
  { icon: Ruler, title: "Checked to drawing", body: "Critical dimensions are verified at the first piece and through the batch, not just at the end." },
  { icon: Microscope, title: "Visual & finish", body: "Every part is inspected for porosity, cold shuts, flash and surface finish before packing." },
  { icon: Award, title: "Certified system", body: `Our quality management system is certified to ${site.iso.standard} by ${site.iso.body}.` },
];

function Certificate() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden className="absolute -inset-6 rounded-[36px] bg-gradient-to-br from-molten/25 via-transparent to-navy/20 blur-2xl" />
      <Tilt max={9} className="rounded-[20px]">
        <a
          href="/kaja-iso-9001-2015-certificate.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="relative block overflow-hidden rounded-[20px] border border-navy/10 bg-white p-2 shadow-[0_50px_90px_-40px_rgb(13_20_120/0.6)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/iso-certificate.webp" alt={`${site.iso.standard} certificate ${site.iso.number} issued to ${site.name}`} loading="lazy" className="w-full rounded-[14px]" />
          <span className="mono absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-navy px-4 py-2 text-[0.6rem] text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100">
            Open certificate (PDF)
          </span>
        </a>
      </Tilt>
      <div className="mt-5 flex justify-center gap-6 text-center text-xs">
        <div>
          <p className="mono text-[0.55rem] text-text-muted">Certificate no.</p>
          <p className="mt-1 font-bold text-navy">{site.iso.number}</p>
        </div>
        <div>
          <p className="mono text-[0.55rem] text-text-muted">Certified by</p>
          <p className="mt-1 font-bold text-navy">{site.iso.body}</p>
        </div>
      </div>
    </div>
  );
}

export function Quality() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="quality" className="blueprint relative overflow-hidden bg-paper py-24 text-text sm:py-32">
      <div className="wrap">
        <div className="grid gap-16 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20">
          <div>
            <Kicker dark={false}>Quality</Kicker>
            <h2 className="display mt-6 text-[clamp(2.3rem,5.2vw,4.6rem)] text-navy">
              <Words text="Quality you can audit." hot={["audit."]} />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted">
                Certified scope: <span className="font-semibold text-navy">{site.iso.scope}</span>
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={0.05 * i}>
                  <div className="group h-full rounded-2xl border border-navy/10 bg-white/80 p-5 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-molten/40 hover:shadow-[0_20px_40px_-24px_rgb(255_90_31/0.5)]">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-white transition-colors duration-500 group-hover:bg-molten">
                      <p.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <p className="mt-4 font-bold text-navy">{p.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-text-muted">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={0.15}>
            <Certificate />
          </Reveal>
        </div>

        {/* FAQ */}
        <div className="mt-28 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mono text-text-muted">Buyer FAQ</p>
            <h3 className="display mt-3 text-[clamp(1.8rem,3.6vw,3rem)] text-navy">Before you send a drawing</h3>
          </div>
          <div className="divide-y divide-navy/10 border-y border-navy/10">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === i}>
                  <span className="text-lg font-bold text-navy">{f.q}</span>
                  <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500", open === i ? "rotate-45 border-molten bg-molten text-white" : "border-navy/20 text-navy")}>
                    <Plus className="h-4 w-4" aria-hidden />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }} className="overflow-hidden">
                      <p className="max-w-2xl pb-6 leading-relaxed text-text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
