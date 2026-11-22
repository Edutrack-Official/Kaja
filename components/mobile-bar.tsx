"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { site } from "@/lib/site";
import { scrollToId } from "@/lib/scroll";

/** Phone-only action bar, shown once the hero has scrolled away. */
export function MobileBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 520));

  return (
    <motion.div
      initial={false}
      animate={{ y: show ? 0 : 120 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-3 bottom-3 z-[60] grid grid-cols-[auto_auto_1fr] gap-2 rounded-2xl border border-white/10 bg-ink/85 p-2 shadow-2xl backdrop-blur-xl sm:hidden"
    >
      <a href={`tel:${site.phones[0].tel}`} aria-label="Call" className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-white">
        <Phone className="h-5 w-5" />
      </a>
      <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-12 w-12 place-items-center rounded-xl bg-[#25d366] text-white">
        <WhatsAppIcon className="h-5 w-5" />
      </a>
      <a
        href="#quote"
        onClick={(e) => {
          e.preventDefault();
          scrollToId("quote");
        }}
        className="grid place-items-center rounded-xl bg-molten text-sm font-bold text-white"
      >
        Request a quote
      </a>
    </motion.div>
  );
}
