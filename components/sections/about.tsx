"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { Counter, EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { site, stats } from "@/lib/site";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const partY = useTransform(scrollYProgress, [0, 1], [80, -120]);
  const partR = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section ref={ref} id="about" className="blueprint relative overflow-hidden bg-paper pb-24 pt-10 text-text sm:pb-32">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
          <div>
            <Kicker dark={false}>About Kaja</Kicker>
            <h2 className="display mt-6 text-[clamp(2.3rem,5.2vw,4.6rem)] text-navy">
              <Words text="From a small workshop to a trusted casting partner." hot={["casting"]} />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-text-muted">
                We transform molten aluminium into intricate, durable components for the industries that keep South India running — motors, pumps,
                appliances, automotive and more.
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-text-muted">
                What began in {site.founded} as a focused venture to meet the demand for high-quality castings has grown into a complete casting shop: our
                own furnaces, two Technocrats pressure die-casting cells, gravity casting, a tool room and machining under one roof at SIDCO Industrial
                Estate, Malumichampatti.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-4 rounded-2xl border border-navy/10 bg-white/80 py-3 pl-3 pr-6 shadow-[0_14px_40px_-24px_rgb(13_20_120/0.5)] backdrop-blur">
                <span className="display grid h-12 w-12 place-items-center rounded-xl bg-navy text-lg text-white">YK</span>
                <div>
                  <p className="font-bold text-navy">{site.proprietor}</p>
                  <p className="text-sm text-text-muted">Founder &amp; Proprietor</p>
                </div>
              </div>
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
                <BadgeCheck className="h-5 w-5 text-molten" aria-hidden /> {site.iso.standard} · Cert. {site.iso.number}
              </p>
            </Reveal>
          </div>

          <div className="relative">
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0 round 28px)" }}
              whileInView={{ clipPath: "inset(0% 0 0 0 round 28px)" }}
              viewport={{ once: true, margin: "0px 0px -120px 0px" }}
              transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
              className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink shadow-[0_40px_80px_-30px_rgb(5_7_42/0.6)]"
            >
              <motion.div style={{ y: imgY }} className="absolute -inset-[12%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/ladle.webp" alt="Molten aluminium being poured into a die" className="h-full w-full object-cover" />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-navy/30 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6 text-white">
                <p className="mono text-[0.6rem] text-molten-2">Typical pour temperature</p>
                <p className="display mt-1 text-5xl">
                  <Counter to={680} />
                  <span className="text-2xl text-on-dark-muted">°C</span>
                </p>
              </div>
            </motion.div>
            {/* A real part drifting past the photo */}
            <motion.div style={{ y: partY, rotate: partR }} className="absolute -left-10 top-[12%] w-40 sm:-left-16 sm:w-52">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/parts/end-cover.webp" alt="" className="w-full drop-shadow-[0_30px_30px_rgb(5_7_42/0.45)]" />
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-2 border-t border-navy/15 lg:grid-cols-4">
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
