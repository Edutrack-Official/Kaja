"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Factory, Handshake, ShieldCheck } from "lucide-react";
import { Counter, EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { site, stats } from "@/lib/site";

const initials = (n: string) =>
  n
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const leaders = [
  { name: site.founder, role: "Founder" },
  { name: site.proprietor, role: "Proprietor" },
];

const profile: [string, string][] = [
  ["Established", String(site.founded)],
  ["Location", "SIDCO Industrial Estate, Malumichampatti, Coimbatore"],
  ["Processes", "High pressure die casting · Gravity die casting and sand casting · Tooling · Machining"],
  ["Certification", `${site.iso.standard} · ${site.iso.body} · Cert. ${site.iso.number}`],
  ["GSTIN", site.gst],
];

const values = [
  {
    icon: ShieldCheck,
    title: "Certified quality",
    body: `Every order is produced and inspected under a quality management system certified to ${site.iso.standard}.`,
  },
  {
    icon: Factory,
    title: "One roof, one owner",
    body: "Die design, melting, casting, trimming and machining in one plant — a single point of accountability for every part.",
  },
  {
    icon: Handshake,
    title: "Long-term partnership",
    body: "We work from your drawing or sample, recommend the right process and alloy, and support the part for its whole production life.",
  },
];

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} id="about" className="relative overflow-hidden bg-paper pb-24 pt-16 text-text sm:pb-32 sm:pt-20">
      <div className="wrap">
        {/* Heading + introduction */}
        <div className="grid gap-10 border-b border-navy/15 pb-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
          <div>
            <Kicker dark={false}>About Kaja</Kicker>
            <h2 className="display mt-6 text-[clamp(2.2rem,4.8vw,4.2rem)] text-navy">
              <Words text="An aluminium casting partner built on precision." hot={["precision."]} />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-text-muted">
              Kaja Precisions &amp; Die Casting specializes in manufacturing high-quality aluminium alloy castings and precision-machined components,
              catering to the motor, pump, home appliance and automotive industries throughout South India.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* Photo */}
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0 round 24px)" }}
            whileInView={{ clipPath: "inset(0% 0 0 0 round 24px)" }}
            viewport={{ once: true, margin: "0px 0px -120px 0px" }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-ink shadow-[0_40px_80px_-30px_rgb(5_7_42/0.55)] lg:aspect-auto lg:min-h-[32rem]"
          >
            <motion.div style={{ y: imgY }} className="absolute -inset-[8%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/ladle.webp" alt="Molten aluminium being poured at the Kaja casting shop" className="h-full w-full object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-white">
              <div>
                <p className="mono text-[0.6rem] text-molten-2">Our plant</p>
                <p className="mt-1 font-semibold">SIDCO Industrial Estate, Coimbatore</p>
              </div>
              <span className="mono rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[0.6rem] backdrop-blur">Est. {site.founded}</span>
            </div>
          </motion.div>

          {/* Story, profile, leadership */}
          <div>
            <Reveal>
              <p className="leading-relaxed text-text-muted">
                Since its establishment in {site.founded}, Kaja Precisions &amp; Die Casting has continuously expanded its capabilities in aluminium
                foundry operations and precision component manufacturing.
              </p>
              <p className="mt-4 leading-relaxed text-text-muted">
                Our facility integrates aluminium melting, high pressure die casting (HPDC), gravity die casting (GDC), sand mould casting, in-house
                tool engineering, die manufacturing and precision machining under a unified production system.
              </p>
              <p className="mt-4 leading-relaxed text-text-muted">
                Equipped with two HPDC machines and dedicated tooling and machining infrastructure, we maintain greater control over process
                parameters, production efficiency, dimensional accuracy and product quality.
              </p>
              <p className="mt-4 leading-relaxed text-text-muted">
                Our end-to-end manufacturing approach supports every stage, from tooling conception and development to casting, secondary machining
                and final inspection, delivering components that are ready for direct assembly.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-10 divide-y divide-navy/10 border-y border-navy/10">
                {profile.map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <dt className="mono text-[0.62rem] text-text-muted">{k}</dt>
                    <dd className="text-sm font-semibold text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mono mt-10 text-[0.62rem] text-text-muted">Leadership</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {leaders.map((l) => (
                  <div key={l.role} className="flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-4 shadow-[0_14px_40px_-28px_rgb(13_20_120/0.5)]">
                    <span className="display grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy text-base text-white">{initials(l.name)}</span>
                    <div>
                      <p className="font-bold leading-tight text-navy">{l.name}</p>
                      <p className="mt-1 text-sm text-molten">{l.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Commitments */}
        <div className="mt-20 grid gap-4 md:grid-cols-3">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ delay: i * 0.1, duration: 0.9, ease: EASE }}
              className="rounded-2xl border border-navy/10 bg-white p-7 transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgb(13_20_120/0.5)]"
            >
              <v.icon className="h-7 w-7 text-molten" strokeWidth={1.75} aria-hidden />
              <h3 className="mt-5 text-lg font-bold text-navy">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{v.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 border-t border-navy/15 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.9, ease: EASE }}
              className={`relative py-8 pr-4 ${i % 2 ? "pl-5 sm:pl-8" : ""} ${i > 0 ? "lg:border-l lg:border-navy/15 lg:pl-8" : ""} ${i % 2 ? "border-l border-navy/15" : ""} ${i > 1 ? "border-t border-navy/15 lg:border-t-0" : ""}`}
            >
              <motion.span
                className="absolute left-0 top-0 h-[3px] bg-molten"
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.8, ease: EASE }}
              />
              <p className="display text-[clamp(2.6rem,5vw,4.4rem)] text-navy">
                <Counter to={s.value} />
                <span className="text-molten">{s.suffix}</span>
              </p>
              <p className="mt-2 font-bold text-text">{s.label}</p>
              <p className="mt-0.5 text-sm text-text-muted">{s.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
