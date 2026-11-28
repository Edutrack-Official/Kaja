"use client";

import { motion } from "framer-motion";
import { EASE } from "@/components/ui/reveal";
import { clients } from "@/lib/site";

export function Clients() {
  return (
    <section aria-label="Customers" className="relative overflow-hidden bg-paper py-16 text-text sm:py-20">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <p className="mono text-text-muted">Trusted on the production lines of</p>
          <p className="max-w-sm text-sm text-text-muted">Motor, pump, appliance and automotive manufacturers rely on Kaja castings every month.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:flex lg:flex-wrap lg:justify-center">
          {clients.map((c, i) => (
            <motion.li
              key={c.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }}
              className={`group flex h-24 items-center justify-center rounded-2xl border border-navy/10 bg-white px-5 shadow-[0_10px_30px_-18px_rgb(13_20_120/0.35)] transition-all duration-500 hover:-translate-y-1 hover:border-molten/40 hover:shadow-[0_20px_40px_-18px_rgb(255_90_31/0.45)] sm:h-28 lg:w-[calc((100%-4rem)/5)] lg:px-6 ${
                i === clients.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.img}
                alt={c.name}
                title={c.name}
                loading="lazy"
                className={`w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-110 ${c.img.includes("sadc") ? "max-h-[4.6rem]" : "max-h-14"}`}
              />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
