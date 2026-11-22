"use client";

import { motion } from "framer-motion";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { alloys } from "@/lib/site";

export function Alloys() {
  return (
    <section id="alloys" className="relative overflow-hidden bg-paper-2 py-24 text-text sm:py-32">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker dark={false}>Material library</Kicker>
            <h2 className="display mt-6 max-w-4xl text-[clamp(2.3rem,5.4vw,4.8rem)] text-navy">
              <Words text="The right alloy for every part." hot={["alloy"]} />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-text-muted">British, Japanese and European grades — or your own specification. Not sure which you need? We&apos;ll recommend one from your drawing.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {alloys.map((a, i) => (
            <motion.div
              key={a.code}
              initial={{ opacity: 0, rotateX: -60, y: 40 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              transition={{ duration: 0.9, delay: (i % 5) * 0.07, ease: EASE }}
              style={{ transformPerspective: 800 }}
              className={`group relative overflow-hidden rounded-2xl border p-4 transition-all duration-500 hover:-translate-y-1.5 sm:p-5 ${
                i === 0 ? "border-molten bg-molten text-white" : "border-navy/10 bg-white hover:border-navy hover:bg-navy hover:text-white"
              }`}
              data-cursor
            >
              <div className="flex items-start justify-between">
                <span className={`mono text-[0.55rem] ${i === 0 ? "text-white/70" : "text-text-muted group-hover:text-white/60"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`mono text-[0.55rem] ${i === 0 ? "text-white/70" : "text-molten"}`}>{a.std}</span>
              </div>
              <p className={`display mt-6 leading-none ${a.code.length > 7 ? "text-[clamp(1rem,1.45vw,1.3rem)] tracking-[-0.02em]" : "text-[clamp(1.35rem,2.2vw,2rem)]"} ${i === 0 ? "" : "text-navy group-hover:text-white"}`}>{a.code}</p>
              <p className={`mt-3 text-xs leading-relaxed ${i === 0 ? "text-white/85" : "text-text-muted group-hover:text-white/75"}`}>{a.note}</p>
              <span aria-hidden className="absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-molten/0 blur-2xl transition-colors duration-500 group-hover:bg-molten/40" />
            </motion.div>
          ))}
          <motion.a
            href="#quote"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="group flex flex-col justify-between rounded-2xl border border-dashed border-navy/30 p-4 transition-colors hover:border-molten hover:bg-white sm:p-5"
          >
            <span className="mono text-[0.55rem] text-text-muted">+ More</span>
            <p className="mt-6 font-bold leading-snug text-navy">Your grade not listed? Ask us →</p>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
