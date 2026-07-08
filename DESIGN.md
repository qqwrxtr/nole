# NOLE Service GmbH — Design System

A precision-engineered, automotive-grade design language (BMW / Mercedes energy):
cinematic, generous whitespace, razor-sharp corners, restrained but bold, with the
brand's **electric green** as a high-tech accent.

> Stack: React (CRA) + **Tailwind (Play CDN)** + **AOS** (scroll reveals) + Google Fonts.
> The whole system lives in the Tailwind config in [public/index.html](public/index.html)
> and the custom effects layer in [src/index.css](src/index.css).

---

## 1. Color

The brand green `#00FB00` is genuinely electric. Rule: **green never carries text on white**
(fails contrast) — it's an accent on near-black, or a fill block with dark text. On white,
green text uses the deepened `nole.deep`.

| Token | Hex | Use |
|-------|-----|-----|
| `nole-green` | `#00FB00` | Accent on dark, button fills, highlights, hairlines |
| `nole-deep` | `#05661D` | Green **text on white** (accessible) |
| `nole-acid` | `#8CFF00` | Rare hover/energy variant |
| `ink-950` | `#070907` | Darkest sections (hero, contact, footer) |
| `ink-900` | `#0A0C0A` | Primary text on white; dark bands |
| `ink-500` | `#5B6560` | Body / muted text |
| `ink-300/400` | `#B7BEB8` / `#8A938C` | Captions, numerals, disabled |
| `paper` | `#FFFFFF` | Base surface |
| `paper-50/100/200` | off-whites | Alternating section surfaces |
| `line` | `#E4E8E4` | Hairline borders |

**Light/dark rhythm:** dark hero → dark marquee → light about → light services → dark stats →
light certs → light partners → dark contact → dark footer. Contrast paces the scroll.

## 2. Typography

- **Display + UI:** `Manrope` (300–800). Big headlines at 800 weight, tracking `-0.045em`, line-height ~0.9–1.05.
- **Technical / labels:** `Space Grotesk` (`font-mono` token) — eyebrows, stat units, indices,
  button labels. Always UPPERCASE with wide tracking (`0.12–0.3em`). This is the "instrument cluster" voice.

Type scale is fluid (`clamp()` / viewport units) — hero up to ~7.5rem, section titles ~3.4rem.

## 3. Geometry — sharp on purpose

Border-radius is **capped at 2–4px** across the whole Tailwind scale (client request):
`rounded-sm` = 2px, `rounded-md` = 3px, `rounded-lg`/`xl`/`2xl` = 4px. `rounded-full` kept
only for dots/pills. Everything reads engineered and precise.

- Container: `max-w-container` (1440px), gutter `clamp(1.25rem → 4rem)`.
- Layout: 12-column grid, generous vertical rhythm (`py-24` → `py-36`).
- Borders: 1px hairlines; grids built with `gap-px` over a `line`-colored background.

## 4. Motion

- Easing: `ease-premium` = `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Hero**: pure-CSS `.rise` entrance (never depends on the CDN, so it can't get stuck hidden).
- **On scroll**: AOS `fade-up` / `fade-left` with staggered delays. Fail-safe: if AOS's CDN
  doesn't load, `.no-aos` reveals everything.
- **Signatures**: count-up stats (IntersectionObserver + rAF), duotone image hover, service-card
  lift + green accent bar, marquee ticker, pulsing 24/7 dot, button shine sweep, animated nav underline.

## 5. Signature techniques

- **Duotone image wash** (`.duotone`) — grayscale + ink→green gradient over photography, so the
  client's phone-quality photos read as intentional, designed brand imagery.
- **Engineered grid + radial glow** (`.bg-grid`, `.glow-radial`) behind dark sections.
- **Ghost wordmark** — giant outlined `NOLE` (`text-stroke`) behind the hero.
- **CSS wordmark** ([Wordmark.jsx](src/components/Wordmark.jsx)) — the logo rebuilt in type so it
  adapts to light/dark (the original PNG is white-on-transparent, illegible on white).

## 6. Components

`src/components/` — `Header` (sticky, transparent→solid, mega-menu, mobile drawer), `Hero`,
`Marquee`, `Mission`, `Services` (9-card grid), `Stats`, `Certifications`, `Partners`, `Contact`
(form + success state), `Footer`. Primitives: `Icon` (inline SVG set), `Wordmark`, `Button`
(primary / dark / ghost / ghost-light).

All copy is in [src/content/site.js](src/content/site.js) — one source of truth, real German text
from the scrape. Service blurbs are professional drafts for the client to refine.

## 7. Production note

The Tailwind **Play CDN** is used for this design phase (instant iteration, no build step). It
prints a console warning and ships the whole engine. **Before launch**, compile Tailwind properly
(PostCSS build or migrate to Vite/Next) so only used classes ship. Everything else stays identical.
