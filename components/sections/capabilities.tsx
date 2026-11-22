"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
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

                  <div className="relative mx-auto my-6 h-40 w-full sm:h-44">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.img}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-contain drop-shadow-[0_25px_25px_rgb(5_7_42/0.35)] transition-transform duration-700 ease-out-expo group-hover:-translate-y-3 group-hover:scale-110 group-hover:-rotate-6"
                    />
                  </div>

                  <h3 className={`display relative text-2xl ${i < 2 ? "" : "text-navy"}`}>{c.title}</h3>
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
        </div>
      </div>
    </section>
  );
}
