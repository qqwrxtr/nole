# NOLE Service GmbH — Scraped Homepage Data

Everything scraped from **https://www.noleservice.de** (homepage) on **2026-07-08**, ready to feed into the new React rebuild.
The original site runs on **Wix**; the redesign will be a clean, professional, custom React build.

## What is this company?

**NOLE Service GmbH** — a *Gebäudetechnik* (building-services / HVAC) specialist based in Göppingen, Germany.
Core areas: heat pumps (Wärmepumpen), air conditioning (Klimaanlagen), ventilation (Lüftung), chillers
(Kaltwassersatz), ventilation-duct cleaning per VDI 6022, facility management, photovoltaics and rental solutions.
Claim: **“INVESTING IN THE FUTURE.”**

## Quick contact facts

| | |
|---|---|
| **Phone** | +49 (0)7161-65166-60 |
| **Toll-free** | 0800-6516660 (KOSTENFREI) |
| **Email** | info@noleservice.de |
| **Address** | Hermannstraße 4, 73033 Göppingen, Deutschland |
| **Availability** | 24/7 |
| **Instagram** | https://www.instagram.com/nole.service/ |
| **Facebook** | https://www.facebook.com/noleservicegmbh |
| **LinkedIn** | https://www.linkedin.com/company/nole-service-gmbh |
| **Xing** | https://www.xing.com/pages/noleservicegmbh |

## Folder structure

```
data/
├── README.md                     ← this file
├── raw/
│   └── homepage.html             ← full raw HTML source (554 KB)
├── content/
│   ├── content.json              ← ★ structured content: business, contact, nav, services,
│   │                                 every section, stats, certifications, footer
│   └── homepage-copy.md          ← verbatim German copy, section by section (source of truth for text)
├── images/
│   ├── manifest.json             ← every image: role, dimensions, original Wix name + source URL
│   ├── logo/                     ← nole-logo.png (4000×2631 transparent), square logo, favicon
│   ├── hero/                     ← heat-pump project photo (1600×1200)
│   ├── certifications/           ← certifications banner (3000×1396)
│   ├── partners/                 ← BWP, HWK Stuttgart, Wirtschaftsrat, DFLW logos
│   └── social/                   ← Instagram, Facebook, LinkedIn, Xing icons
└── documents/                    ← Impressum, AGB, Datenschutz + 5 certificate PDFs
```

## How to use it in the rebuild

- **Text** → pull from `content/content.json` (machine-readable) or read `content/homepage-copy.md` (human-readable). All copy is the original German — keep it verbatim unless the client asks to rewrite.
- **Images** → import straight from `images/…`. All are original full-resolution, so they downscale cleanly for any layout. The transparent `logo/nole-logo.png` is the one to use in the header/nav.
- **Nav & services** → the full menu tree (with sub-items and target URLs) is in `content.json → navigation`.
- **Legal** → link the PDFs in `documents/` for Impressum / AGB / Datenschutz, or transcribe them into proper pages.

## Certifications (with source PDFs in `documents/`)

- Zertifizierung nach § 6022 VDI → `zertifikat-vdi-6022.pdf`
- Zertifizierung gem. § 6 ChemKlimaschutzV → `zertifikat-chemklimaschutzv.pdf`
- Zertifizierung amtl. Verz. präqualifizierter Unternehmen → `zertifikat-praequalifizierte-unternehmen.pdf`
- Zertifizierung nach § 6454 VDI → `zertifikat-vdi-6454.pdf`
- Zertifizierung Sachkunde für ASI-Arbeiten an Asbest → `zertifikat-asi-asbest.pdf`

## Notes & caveats

- Only the **homepage** was scraped, as requested. The site has ~15 sub-pages (Über uns, each service, Karriere, Kontakt) — say the word and I'll scrape those too.
- Statistics on the page (“20 Jahre Erfahrung”, “3 Standorte”, “30 Einzel-Dienstleistungen”) are copied verbatim; verify with the client before publishing.
- The original site is a Wix template — treat its layout as reference only; the new build is a fresh, custom design.
