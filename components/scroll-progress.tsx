"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Molten bar across the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-molten-2 via-molten to-ember shadow-[0_0_12px_rgb(255_90_31/0.8)]"
      style={{ scaleX }}
    />
  );
}
