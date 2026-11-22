"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { EASE } from "@/components/ui/reveal";
import { navLinks, site } from "@/lib/site";
import { scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 500 && y > prev && !open);
  });

  useEffect(() => {
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    setTimeout(() => scrollToId(id), wasOpen ? 350 : 0);
  };

  return (
    <>
      <header
        className={cn("enter fixed inset-x-0 top-0 z-[80] transition-transform duration-500 ease-out-expo", hidden && "-translate-y-full")}
        style={{ "--d": "3.2s" } as React.CSSProperties}
      >
        <div className="wrap pt-3 sm:pt-4">
          <nav
            className={cn(
              "flex items-center justify-between gap-4 rounded-2xl border px-3 py-2 transition-all duration-500 sm:px-4",
              solid ? "border-white/10 bg-ink/70 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl" : "border-transparent",
            )}
          >
            <a href="#top" onClick={go("top")} className="shrink-0" aria-label="Kaja Precisions — home">
              <Logo className="h-10 sm:h-12" />
            </a>
            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={go(l.id)}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      active === l.id ? "text-white" : "text-on-dark-muted hover:text-white",
                    )}
                  >
                    {active === l.id && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ duration: 0.5, ease: EASE }} />
                    )}
                    <span className="relative">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <a href={`tel:${site.phones[0].tel}`} className="hidden items-center gap-2 px-3 py-2 text-sm font-semibold text-on-dark-muted transition-colors hover:text-white xl:flex">
                <Phone className="h-4 w-4" aria-hidden /> {site.phones[0].label}
              </a>
              <a
                href="#quote"
                onClick={go("quote")}
                className="group relative hidden items-center gap-2 overflow-hidden rounded-xl bg-molten px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_30px_-8px_rgb(255_90_31/0.7)] sm:inline-flex"
              >
                <span className="absolute inset-0 translate-y-full bg-ember transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
                <span className="relative">Request a quote</span>
                <ArrowUpRight className="relative h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
              </a>
              <button
                onClick={() => setOpen((o) => !o)}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 text-white lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-ink px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="grid-dark pointer-events-none absolute inset-0 opacity-50" />
            <div className="pointer-events-none absolute -bottom-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-molten/30 blur-[120px]" />
            <ul className="relative grid gap-1">
              {[...navLinks, { id: "quote", label: "Get a quote" }].map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05, duration: 0.7, ease: EASE }}>
                  <a href={`#${l.id}`} onClick={go(l.id)} className="display flex items-baseline gap-4 py-2.5 text-4xl">
                    <span className="mono text-[0.65rem] text-molten">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="relative mt-auto grid gap-2 text-on-dark-muted">
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="text-lg font-semibold text-white">
                  {p.label}
                </a>
              ))}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
