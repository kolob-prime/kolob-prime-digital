# Kolob Prime Digital

A modern, fast, dark-themed marketing site for a Portugal-based digital agency.

Built for performance: minimal JS, no heavy 3D, clean production-ready code.

## Tech stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** — scroll reveals + micro-interactions

## Design tokens

| Token | Value |
| --- | --- |
| Background | `#070A12` |
| Section background | `#0B1220` |
| Accent (cyan) | `#00E5FF` |
| Accent (violet) | `#7C3AED` |
| Text | `#F8FAFC` |
| Muted text | `#94A3B8` |

Typography: **Inter** (body) + **JetBrains Mono** (eyebrows, labels, technical accents) loaded via `next/font/google` — zero layout shift, self-hosted automatically.

## Performance choices

- **No Spline / WebGL.** The hero "core" is a pure SVG + CSS animation — animated rings, glow halos, orbiting particles. ~0 KB of extra JS. The exact same futuristic feel without the 1.5MB+ Spline runtime.
- **Server components by default**, client components only where motion or interactivity is needed (Navbar, Hero, Services, WhatWeBuild, WhyUs, HowWeWork, FAQ, FinalCTA).
- **`text-wrap: balance`** for headlines, **`pretty`** for body — better typography for free.
- **`prefers-reduced-motion`** respected globally.
- **Fonts via `next/font`** (no external requests, no FOUT).
- **No images shipped** — all project visuals are inline SVG, so the page is essentially text + a tiny amount of vector graphics.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx        # Fonts + metadata
  page.tsx          # Section composition
  api/contact/route.ts   # POST → Resend email
  globals.css       # Tailwind + base styles + utilities
components/
  Navbar.tsx        # Sticky nav, mobile menu
  Hero.tsx          # Headline, CTAs, orb
  Orb.tsx           # Pure SVG/CSS animated core
  Services.tsx      # 4 service cards
  WhatWeBuild.tsx   # Project-type cards (marketing sites, systems, tools, MVPs)
  WhyUs.tsx         # Value prop + 4-point grid
  HowWeWork.tsx     # Three-step process + CTA
  FAQ.tsx           # Accordion FAQ
  FinalCTA.tsx      # Contact form → /api/contact
  Footer.tsx        # Footer
  ui/Reveal.tsx     # Reusable scroll-reveal wrapper
lib/
  motion.ts         # Shared Framer Motion variants
tailwind.config.ts  # Design tokens
```

## Customization

- **Copy** lives inside each section component — easy to edit without touching layout code.
- **Icons** in Services / What we build are inline SVGs — swap or extend as needed without adding runtime dependencies.
- **Contact email** — copy `.env.example` to `.env.local` and set `RESEND_API_KEY` from [Resend](https://resend.com). Production also uses `hello@kolobprime.digital` in copy and footer.
- **Add a Spline orb later** — drop a Spline `<iframe>` or the `@splinetool/react-spline` package into `components/Orb.tsx`. Keep the current SVG as a fallback and lazy-load Spline with `next/dynamic({ ssr: false, loading: () => <SvgOrb /> })` so the page still feels instant.

## License

Private — all rights reserved.
