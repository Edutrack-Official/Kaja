import { Logo } from "@/components/ui/logo";
import { navLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 pt-20 text-on-dark-muted sm:pb-10">
      <div className="wrap">
        <div className="grid gap-12 border-t border-white/10 pt-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo className="h-14" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed">{site.description}</p>
          </div>
          <div>
            <p className="mono text-[0.6rem] text-molten">Explore</p>
            <ul className="mt-4 grid gap-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/kaja-iso-9001-2015-certificate.pdf" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  ISO certificate (PDF)
                </a>
              </li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="mono text-[0.6rem] text-molten">Contact</p>
            <p className="mt-4 leading-relaxed">
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.region}
            </p>
            <p className="mt-4 grid gap-1">
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="font-semibold text-white hover:text-molten">
                  {p.label}
                </a>
              ))}
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Giant wordmark that fills with molten metal on hover */}
      <div className="group relative mt-16 select-none overflow-hidden" aria-hidden>
        <p className="display whitespace-nowrap text-center text-[26vw] leading-[0.8] text-white/[0.035]">KAJA</p>
        <p className="display molten-text absolute inset-0 whitespace-nowrap text-center text-[26vw] leading-[0.8] [clip-path:inset(100%_0_0_0)] transition-[clip-path] duration-[1.4s] ease-out-expo group-hover:[clip-path:inset(0_0_0_0)]">
          KAJA
        </p>
      </div>

      <div className="wrap mt-8 flex flex-wrap justify-between gap-3 text-xs">
        <p>
          © {new Date().getFullYear()} {site.name} · Proprietor {site.proprietor}
        </p>
        <p>
          GSTIN {site.gst} · {site.iso.standard} · Cert. {site.iso.number}
        </p>
      </div>
    </footer>
  );
}
