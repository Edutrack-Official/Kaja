"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, motion, useInView, type HTMLMotionProps } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & { children: ReactNode; delay?: number; y?: number };

/** Rises into place with a soft blur, once. */
export function Reveal({ children, delay = 0, y = 36, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Heading whose words rise out of a mask one after another. `hot` words get the molten fill. */
export function Words({ text, hot = [], className, delay = 0 }: { text: string; hot?: string[]; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} className="-my-[0.18em] inline-block overflow-hidden py-[0.18em] align-bottom">
          <motion.span
            className={`inline-block ${hot.includes(w.replace(/[.,]/g, "")) ? "molten-text" : ""}`}
            variants={{
              hidden: { y: "135%", rotate: 4 },
              show: { y: 0, rotate: 0, transition: { duration: 1, ease: EASE } },
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </motion.span>
  );
}

/** Small mono label with a glowing molten dot. */
export function Kicker({ children, dark = true, className = "" }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`mono inline-flex items-center gap-2.5 ${dark ? "text-on-dark-muted" : "text-text-muted"} ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="pulse-ring absolute inset-0 rounded-full bg-molten" />
        <span className="relative h-2 w-2 rounded-full bg-molten" />
      </span>
      {children}
    </p>
  );
}

/** Counts up from zero when scrolled into view. */
export function Counter({ to, decimals = 0, duration = 2, after = 0 }: { to: number; decimals?: number; duration?: number; after?: number }) {
  // `after`: earliest start, in seconds since page load (e.g. to wait for the intro).
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, {
      duration,
      delay: Math.max(0, after - performance.now() / 1000),
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })),
    });
    return () => c.stop();
  }, [inView, to, decimals, duration, after]);
  return <span ref={ref}>{(0).toFixed(decimals)}</span>;
}
