"use client";

import { motion } from "framer-motion";

/** Giant KAJA that fills from the bottom with molten metal, then cools to steel. */
export function FooterMark() {
  return (
    <div className="relative mt-16 select-none overflow-hidden" aria-hidden>
      <p className="display whitespace-nowrap text-center text-[26vw] leading-[0.8] text-white/[0.04]">KAJA</p>
      <motion.p
        className="display molten-text absolute inset-0 whitespace-nowrap text-center text-[26vw] leading-[0.8]"
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        whileInView={{ clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.8, ease: [0.45, 0, 0.2, 1] }}
      >
        KAJA
      </motion.p>
      <motion.p
        className="display steel-text absolute inset-0 whitespace-nowrap text-center text-[26vw] leading-[0.8]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.9 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.2, delay: 2 }}
      >
        KAJA
      </motion.p>
    </div>
  );
}
