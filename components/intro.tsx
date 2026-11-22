/**
 * Page-load sequence, pure CSS so it plays before hydration:
 * the two die halves close, molten aluminium pours into a cavity shaped
 * like the word KAJA while the temperature climbs, the metal cools to
 * silver, then the die opens and the page is "ejected".
 */
const BOLTS = [12, 30, 50, 70, 88];

function DieHalf({ side }: { side: "l" | "r" }) {
  const left = side === "l";
  return (
    <div
      className={`intro-die-${side} absolute inset-y-0 ${left ? "left-0" : "right-0"} w-1/2 overflow-hidden bg-[linear-gradient(180deg,#121a5c,#070b33_55%,#0b1150)]`}
    >
      <div className="grid-dark absolute inset-0 opacity-60" />
      {/* Machined face highlight along the parting line */}
      <div className={`absolute inset-y-0 ${left ? "right-0" : "left-0"} w-24 ${left ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-white/[0.07] to-transparent`} />
      {/* Bolt heads */}
      {BOLTS.map((t) => (
        <span
          key={t}
          className={`absolute ${left ? "left-[12%]" : "right-[12%]"} h-5 w-5 rounded-full border border-white/15 bg-[radial-gradient(circle_at_35%_35%,#4a5590,#151c55)] shadow-[inset_0_-2px_3px_rgb(0_0_0/0.5)] sm:h-7 sm:w-7`}
          style={{ top: `${t}%` }}
        >
          <span className="absolute inset-[30%] rounded-[2px] bg-black/50" />
        </span>
      ))}
      {/* Guide pins */}
      {[18, 82].map((t) => (
        <span key={t} className={`absolute ${left ? "right-[6%]" : "left-[6%]"} h-3 w-14 rounded-full bg-gradient-to-b from-[#c9d0dc] to-[#5f6984]`} style={{ top: `${t}%` }} />
      ))}
      <p className={`mono absolute bottom-6 ${left ? "left-6" : "right-6"} text-[0.6rem] text-on-dark-muted`}>
        {left ? "Fixed half · Cover die" : "Moving half · Ejector die"}
      </p>
    </div>
  );
}

export function Intro() {
  return (
    <div aria-hidden className="intro pointer-events-none fixed inset-0 z-[200] overflow-hidden">
      <DieHalf side="l" />
      <DieHalf side="r" />

      {/* Parting line flash as the die opens */}
      <div className="intro-seam absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-molten-2 shadow-[0_0_30px_8px_rgb(255_90_31/0.7)]" />

      <div className="intro-center absolute inset-0 flex flex-col items-center justify-center px-4">
        <div className="relative w-[min(50rem,92vw)]">
          {/* Pour stream from the ladle into the cavity */}
          <div className="absolute -top-[40vh] left-[57%] h-[40vh] w-[6px] -translate-x-1/2 sm:w-2">
            <div className="intro-stream pour-stream h-full w-full rounded-full shadow-[0_0_24px_6px_rgb(255_120_40/0.55)]" />
          </div>

          {/* The cavity: an engraved KAJA that fills with molten metal, then cools to aluminium */}
          <div className="display relative select-none text-center text-[clamp(3.4rem,17.5vw,10.5rem)] font-extrabold leading-none tracking-[0.04em]">
            <span className="block text-black/50 [text-shadow:0_1px_0_rgb(255_255_255/0.12),0_-1px_0_rgb(0_0_0/0.6)]">KAJA</span>
            <span className="intro-fill-text absolute inset-0 block bg-[linear-gradient(180deg,#fff3cf_0%,#ffb547_22%,#ff5a1f_60%,#c2260a_100%)] bg-clip-text text-transparent">
              KAJA
            </span>
            <span className="intro-cool absolute inset-0 block bg-[linear-gradient(115deg,#f6f8fc_0%,#a9b2c4_35%,#ffffff_52%,#8c96aa_75%,#dfe3ec_100%)] bg-clip-text text-transparent">
              KAJA
            </span>
          </div>

          <div className="mt-6 flex items-end justify-between gap-6 sm:mt-8">
            <div>
              <p className="mono text-[0.6rem] text-on-dark-muted">Melt temperature</p>
              <p className="display mt-1 text-3xl tabular-nums text-molten-2 sm:text-4xl">
                <span className="intro-temp" />
                <span className="ml-1 text-base text-on-dark-muted">°C</span>
              </p>
            </div>
            <div className="text-right">
              <p className="mono text-[0.6rem] text-on-dark-muted">Precisions &amp; Die Casting</p>
              <p className="mono mt-1.5 text-[0.6rem] text-molten">ISO 9001:2015 · Coimbatore</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
