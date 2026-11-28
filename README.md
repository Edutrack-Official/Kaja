# Kaja Precisions & Die Casting — website

Static Next.js site (App Router, Tailwind v4, framer-motion, Lenis). `npm run build` exports to `./out`; `render.yaml` deploys it as a Render Static Site.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
```

All copy and data live in `lib/site.ts`.

## Sources

Content is taken from the client's own material: company brochure, ISO 9001:2015 certificate (LMS IN240723026, also served as `/kaja-iso-9001-2015-certificate.pdf`), machine specification sheet, alloy list, customer logos and product photos.

## Please verify with the client

- **Founder / proprietor** — Founder Kaliappan Aruchamy, Proprietor Yogeshwaran Kaliappan (per client change document).
- **Domain** — `site.url` is set to `https://kajaprecisions.in` (placeholder for metadata only).
- **WhatsApp** — the quote form and WhatsApp buttons use 97882 88374.
- **Customer logos** — confirm permission to display G Plast, Rabwin Jainidhi, Chain Tools, V-Guard, Audhe, ADC, SAEW, Penta and Sri Ayyappan Die Casting (shown in this order, as requested).
- **Part names** — several photos had no names; names like "Diaphragm plate", "Perforated ring", "Tee fitting" and the PDC/GDC tags were inferred from the brochure. The 12 parts added from the client's second image batch (gearbox housing, fan cover frame, valve bodies, covers, lever, etc.) also have inferred names and PDC/GDC tags. Several of those images look like they were downloaded from supplier listings (e.g. 500×500 marketplace files) — confirm they are Kaja's own parts.
- **Quality wording** — the inspection steps in the Quality section (first-piece checks, visual inspection) describe typical practice; confirm they match the shop.
- **ISO surveillance** — the certificate's surveillance audit was due 22 July 2025; confirm it was completed so the certificate is current.
- **TDC 250 locking force** — the spec sheet lists 150 T for the TDC 250, which conflicts with its "250 T" name, so locking force is left off the site.
- **Iron castings / ingots** — listed under "Alloys & castings supply" from the client's description; not in the ISO scope.
