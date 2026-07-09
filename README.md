# Bussal Landing Page (Video Recreation)

A standalone, single-scroll marketing landing page recreating the section flow and motion patterns from the reference video: hero split panel, infinite marquee ticker, dark portfolio grid with tabs, gallery+map pairing, stats/about section, "Path to Smart Ownership" overlapping-circles diagram, feature grid, property-type explorer grid, and an animated FAQ accordion.

**Important note on fidelity:** this recreates the *structure and motion* of every section in the video — same section order, same animation techniques (scroll-reveal, staggered grids, marquee scroll, shared spacing rhythm, accordion expand). It does **not** use the original video's exact brand name, copy, or photos, since those belong to whoever produced that video/template. Everything here uses Bussal's own name, bilingual AR/EN copy, and stock photography as placeholders for your real property photos.

## Requirements

- Node.js 20+
- pnpm 9 (`corepack prepare pnpm@9 --activate`)

## Run it

```bash
pnpm install
pnpm dev
```
Open the printed URL (typically `http://localhost:5173`).

## Production build

```bash
pnpm build
pnpm preview
```

## What's inside

| File | Section |
|---|---|
| `src/components/Hero.tsx` | Opening split hero panel |
| `src/components/MarqueeStrip.tsx` | Infinite scrolling ticker over a skyline image |
| `src/components/PortfolioSection.tsx` | Dark tabbed portfolio grid |
| `src/components/GalleryMapSection.tsx` | Image + decorative map pairing |
| `src/components/AboutSection.tsx` | Stats/about split panel |
| `src/components/ProcessSection.tsx` | "Path to Smart Ownership" overlapping circles |
| `src/components/WhyUsSection.tsx` | Feature grid |
| `src/components/PropertyTypesSection.tsx` | Masonry-style property type explorer |
| `src/components/FaqSection.tsx` | Animated FAQ accordion |
| `src/components/Reveal.tsx` | Shared scroll-reveal + stagger motion primitives used everywhere above |

## Toggle language

Click **EN** / **AR** top-right of the hero — flips the whole page between Arabic (RTL) and English (LTR), including the marquee's scroll direction.

## Swapping in real content

- Photos: replace the Unsplash URLs in each component with your own property photography.
- Copy: edit `src/lib/i18n.ts` — every section's AR and EN text lives there.
- Colors/fonts: edit the `@theme` block in `src/index.css`.
- Numbers (70+, 68%, 350, etc.) in `AboutSection`: replace with your real figures once available.
