import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";
import { Intro } from "@/components/intro";
import { Cursor } from "@/components/cursor";
import { MobileBar } from "@/components/mobile-bar";
import { Footer } from "@/components/sections/footer";
import { site } from "@/lib/site";
import "./globals.css";

// Fonts are bundled with the site (no build-time download from Google Fonts).
const unbounded = localFont({ src: "./fonts/unbounded-latin-wght-normal.woff2", weight: "200 900", variable: "--font-unbounded", display: "swap", fallback: ["Arial Black", "sans-serif"] });
const manrope = localFont({ src: "./fonts/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--font-manrope", display: "swap", fallback: ["system-ui", "sans-serif"] });
const jetbrains = localFont({ src: "./fonts/jetbrains-mono-latin-wght-normal.woff2", weight: "100 800", variable: "--font-jetbrains", display: "swap", fallback: ["ui-monospace", "monospace"] });

const title = `${site.name} — Aluminium Die Casting Manufacturer, Coimbatore`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.short}` },
  description: site.description,
  keywords: [
    "aluminium die casting Coimbatore",
    "high pressure die casting manufacturer",
    "sand casting Coimbatore",
    "gravity die casting Coimbatore",
    "PDC components supplier Tamil Nadu",
    "GDC components manufacturer",
    "die casting company Malumichampatti",
    "SIDCO Malumichampatti die casting",
    "aluminium casting machining Coimbatore",
    "PDC die and tooling manufacturer",
    "ADC12 LM6 LM24 die casting",
    "ISO 9001:2015 die casting company",
  ],
  openGraph: { title, description: site.description, url: site.url, siteName: site.name, locale: "en_IN", type: "website", images: ["/img/logo.png"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#05072a", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/img/logo.png`,
  email: site.email,
  telephone: site.phones.map((p) => p.tel),
  foundingDate: String(site.founded),
  founder: { "@type": "Person", name: site.founder },
  employee: { "@type": "Person", name: site.proprietor, jobTitle: "Proprietor" },
  taxID: site.gst,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: "Malumichampatti, Coimbatore",
    addressRegion: "Tamil Nadu",
    postalCode: "641050",
    addressCountry: "IN",
  },
  hasCredential: { "@type": "EducationalOccupationalCredential", name: `${site.iso.standard} — ${site.iso.number}` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${unbounded.variable} ${manrope.variable} ${jetbrains.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only rounded-lg bg-molten px-4 py-2 font-bold text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[400]">
          Skip to content
        </a>
        <Intro />
        <Providers>
          <ScrollProgress />
          <Cursor />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <MobileBar />
        </Providers>
      </body>
    </html>
  );
}
