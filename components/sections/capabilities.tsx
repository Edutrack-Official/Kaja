"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { Tilt } from "@/components/ui/tilt";
import { capabilities } from "@/lib/site";

export function Capabilities() {
  return (
    <section id="capabilities" className="relative overflow-hidden bg-paper py-24 text-text sm:py-32">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker dark={false}>Capabilities</Kicker>
            <h2 className="display mt-6 max-w-4xl text-[clamp(2.3rem,5.4vw,4.8rem)] text-navy">
              <Words text="One shop. Every step of the casting." hot={["casting."]} />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-text-muted">
              Tooling, casting, trimming and machining under one roof means one point of contact, shorter lead times and no finger-pointing between
              vendors.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 1, delay: (i % 3) * 0.1, ease: EASE }}
            >
              <Tilt className="h-full rounded-[26px]">
                <article
                  className={`relative flex h-full flex-col overflow-hidden rounded-[26px] border p-7 transition-shadow duration-500 sm:p-8 ${
                    i < 2
                      ? "border-navy bg-navy text-white shadow-[0_30px_60px_-30px_rgb(13_20_120/0.8)]"
                      : "border-navy/10 bg-white shadow-[0_20px_50px_-30px_rgb(13_20_120/0.4)] hover:shadow-[0_30px_60px_-30px_rgb(255_90_31/0.45)]"
                  }`}
                >
                  {i < 2 && <div aria-hidden className="grid-dark absolute inset-0 opacity-60" />}
                  <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-molten/0 blur-3xl transition-colors duration-700 group-hover:bg-molten/25" />

                  <div className="relative flex items-start justify-between gap-4">
                    <span className={`mono rounded-lg px-2.5 py-1.5 text-[0.62rem] ${i < 2 ? "bg-molten text-white" : "bg-navy/5 text-navy"}`}>{c.code}</span>
                    <span className={`mono text-[0.62rem] ${i < 2 ? "text-white/40" : "text-text-muted/60"}`}>0{i + 1}</span>
                  </div>

                  <h3 className={`display relative mt-10 text-2xl ${i < 2 ? "" : "text-navy"}`}>{c.title}</h3>
                  <p className={`relative mt-3 leading-relaxed ${i < 2 ? "text-on-dark-muted" : "text-text-muted"}`}>{c.body}</p>
                  <ul className="relative mt-6 grid gap-2 pt-5 text-sm font-semibold">
                    <span aria-hidden className={`absolute inset-x-0 top-0 h-px ${i < 2 ? "bg-white/10" : "bg-navy/10"}`} />
                    {c.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 text-molten" strokeWidth={3} aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilt>
            </motion.div>
          ))}
          <motion.a
            href="#quote"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            className="group relative flex min-h-[18rem] flex-col justify-between overflow-hidden rounded-[26px] bg-molten p-7 text-white shadow-[0_30px_60px_-30px_rgb(255_90_31/0.8)] sm:p-8"
          >
            <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-molten-2 to-molten transition-transform duration-700 ease-out-expo group-hover:translate-x-0" />
            <span className="mono relative text-[0.62rem] text-white/75">Start a project</span>
            <div className="relative">
              <p className="display text-2xl">Have a drawing or a sample part?</p>
              <p className="mt-3 text-white/85">Send it over — we&apos;ll recommend the process and alloy, and quote the tooling and the part.</p>
              <span className="mt-6 inline-flex items-center gap-2 font-bold">
                Request a quote <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
              </span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
