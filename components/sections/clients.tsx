import { clients } from "@/lib/site";

function Row({ reverse = false }: { reverse?: boolean }) {
  const list = reverse ? [...clients].reverse() : clients;
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className={`marquee flex shrink-0 gap-4 pr-4 group-hover:[animation-play-state:paused] ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {[...list, ...list].map((c, i) => (
          <div
            key={`${c.name}-${i}`}
            className="flex h-24 w-52 shrink-0 items-center justify-center rounded-2xl border border-navy/10 bg-white px-7 shadow-[0_10px_30px_-18px_rgb(13_20_120/0.35)] transition-all duration-500 hover:-translate-y-1 hover:border-molten/40 hover:shadow-[0_20px_40px_-18px_rgb(255_90_31/0.45)] sm:h-28 sm:w-60"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.img}
              alt={c.name}
              loading="lazy"
              className="max-h-14 w-auto max-w-full object-contain opacity-70 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Clients() {
  return (
    <section aria-label="Customers" className="relative overflow-hidden bg-paper py-16 text-text sm:py-20">
      <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-4">
        <p className="mono text-text-muted">Trusted on the production lines of</p>
        <p className="max-w-sm text-sm text-text-muted">Motor, pump, appliance and automotive manufacturers rely on Kaja castings every month.</p>
      </div>
      <div className="grid gap-4">
        <Row />
        <Row reverse />
      </div>
    </section>
  );
}
