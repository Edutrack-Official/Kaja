"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Embers } from "@/components/ui/embers";
import { WhatsAppIcon } from "@/components/ui/icons";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const PROCESSES = ["Pressure die casting", "Gravity die casting", "Sand / CO₂ casting", "Tooling / die", "Machining only", "Not sure"];

type Form = { name: string; company: string; phone: string; process: string; alloy: string; qty: string; details: string };

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2">
      <span className="mono text-[0.6rem] text-on-dark-muted">{label}</span>
      {children}
    </label>
  );
}

const input =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white outline-none transition-colors placeholder:text-on-dark-muted/50 focus:border-molten focus:bg-white/[0.07]";

export function Quote() {
  const [f, setF] = useState<Form>({ name: "", company: "", phone: "", process: PROCESSES[0], alloy: "", qty: "", details: "" });
  const [tried, setTried] = useState(false);
  const up = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const message = () =>
    [
      "Quote request — Kaja Precisions website",
      `Name: ${f.name}`,
      f.company && `Company: ${f.company}`,
      f.phone && `Phone: ${f.phone}`,
      `Process: ${f.process}`,
      f.alloy && `Alloy: ${f.alloy}`,
      f.qty && `Annual quantity: ${f.qty}`,
      f.details && `Details: ${f.details}`,
      "",
      "(I'll share the drawing / photos in this chat.)",
    ]
      .filter((l): l is string => typeof l === "string")
      .join("\n");

  const valid = f.name.trim().length > 1;
  const send = (via: "wa" | "mail") => {
    setTried(true);
    if (!valid) return;
    const text = message();
    if (via === "wa") window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Quote request — ${f.company || f.name}`)}&body=${encodeURIComponent(text)}`;
  };

  return (
    <section id="quote" className="grain relative overflow-hidden bg-ink py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-[-30%] left-1/2 h-[46rem] w-[70rem] -translate-x-1/2 rounded-full bg-molten/20 blur-[170px]" />
        <div className="grid-dark absolute inset-0 opacity-50 [mask-image:linear-gradient(to_top,black,transparent)]" />
        <Embers density={0.6} />
      </div>

      <div className="wrap relative">
        <div className="text-center">
          <Kicker className="justify-center">Request a quote</Kicker>
          <h2 className="display mx-auto mt-6 max-w-5xl text-[clamp(2.6rem,7vw,6.4rem)]">
            <Words text="Send a drawing. Get a quote." hot={["quote."]} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-on-dark-muted">Share your part details — we will come back with process advice, tooling cost and piece price.</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send("wa");
              }}
              className="rounded-[28px] border border-white/10 bg-ink-2/80 p-6 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] backdrop-blur-xl sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name *">
                  <input className={cn(input, tried && !valid && "border-molten")} value={f.name} onChange={up("name")} placeholder="Full name" autoComplete="name" />
                </Field>
                <Field label="Company">
                  <input className={input} value={f.company} onChange={up("company")} placeholder="Company name" autoComplete="organization" />
                </Field>
                <Field label="Phone">
                  <input className={input} value={f.phone} onChange={up("phone")} placeholder="+91" inputMode="tel" autoComplete="tel" />
                </Field>
                <Field label="Annual quantity">
                  <input className={input} value={f.qty} onChange={up("qty")} placeholder="e.g. 5,000 pcs / year" />
                </Field>
              </div>

              <div className="mt-6">
                <span className="mono text-[0.6rem] text-on-dark-muted">Process</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PROCESSES.map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => setF({ ...f, process: p })}
                      className={cn(
                        "relative rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                        f.process === p ? "border-molten text-white" : "border-white/15 text-on-dark-muted hover:border-white/40 hover:text-white",
                      )}
                    >
                      {f.process === p && <motion.span layoutId="proc-pill" className="absolute inset-0 rounded-full bg-molten" transition={{ duration: 0.4, ease: EASE }} />}
                      <span className="relative">{p}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-5">
                <Field label="Alloy grade">
                  <input className={input} value={f.alloy} onChange={up("alloy")} placeholder="e.g. ADC12, LM6, LM25 — or leave blank" />
                </Field>
                <Field label="Part details">
                  <textarea className={cn(input, "min-h-28 resize-y")} value={f.details} onChange={up("details")} placeholder="Part name, approximate size and weight, machining required…" />
                </Field>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button type="submit" className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-[#25d366] px-6 py-4 font-bold text-white">
                  <span className="absolute inset-0 translate-y-full bg-[#1da851] transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
                  <WhatsAppIcon className="relative h-5 w-5" />
                  <span className="relative">Send on WhatsApp</span>
                </button>
                <button type="button" onClick={() => send("mail")} className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 px-6 py-4 font-bold text-white transition-colors hover:border-molten hover:text-molten">
                  <Send className="h-4 w-4" aria-hidden /> Send by email
                </button>
                {tried && !valid && <p className="text-sm text-molten">Please add your name.</p>}
              </div>
              <p className="mt-4 text-xs text-on-dark-muted">Drawings (PDF, STEP, DWG) or photos can be attached in the WhatsApp chat or email that opens.</p>
            </form>
          </Reveal>

          <div className="grid gap-4">
            {site.phones.map((p, i) => (
              <Reveal key={p.tel} delay={0.05 * i}>
                <a href={`tel:${p.tel}`} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-molten/50">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-molten/15 text-molten transition-colors group-hover:bg-molten group-hover:text-white">
                    <Phone className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="mono text-[0.55rem] text-on-dark-muted">Call {i === 0 ? "· WhatsApp" : ""}</p>
                    <p className="display mt-1 text-lg">{p.label}</p>
                  </div>
                </a>
              </Reveal>
            ))}
            <Reveal delay={0.1}>
              <a href={`mailto:${site.email}`} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-molten/50">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-molten/15 text-molten transition-colors group-hover:bg-molten group-hover:text-white">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="mono text-[0.55rem] text-on-dark-muted">Email</p>
                  <p className="mt-1 truncate font-bold">{site.email}</p>
                </div>
              </a>
            </Reveal>
            <Reveal delay={0.15}>
              <a href={site.maps} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-molten/50">
                <div className="relative h-44 overflow-hidden">
                  <iframe
                    title="Map to Kaja Precisions, SIDCO Industrial Estate, Malumichampatti"
                    src={site.mapEmbed}
                    className="pointer-events-none h-full w-full border-0 opacity-80 [filter:invert(0.9)_hue-rotate(190deg)_saturate(0.6)]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                </div>
                <div className="flex items-start gap-4 p-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-molten" aria-hidden />
                  <p className="text-sm leading-relaxed text-on-dark-muted">
                    <span className="font-bold text-white">{site.address.line1}</span>
                    <br />
                    {site.address.line2}, {site.address.region}
                  </p>
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
