# DESIGN.md — Vertical Cutting Room (2026)

Synthesizes the craft bar of **Awwwards** (`awwwards`), **Hallmark** (`hallmark`), **Taste Skill** (`design-taste-frontend`), and **Jury** (`jury`).

## Concept Card

```text
Idea:        A bright editorial cutting room built strictly around the 9:16 vertical film gate, where hundreds of agency reels are distilled into a tactile contact strip and deep case studies.
Metaphor:    An independent film rushes table (RUSHES Swiss paper & vertical masthead) paired with an austere gallery contact filmstrip (SERIN. L negative space & bottom edge-to-edge reel rail).
Signature:   The Living 9:16 Contact Filmstrip + Single-Clock SMPTE Timecode Driver: a quiet 24fps edit counter breathes at rest on GSAP's ticker while the 9:16 filmstrip glides with Lenis velocity, tightens on hover, opens an instant zero-watermark Cloudflare R2 cinema lightbox, or wipes via a film-shutter curtain into dedicated case studies.
Emotion:     Calm editorial confidence in the first 3 seconds: gallery paper, monumental vertical type, zero visual noise, crisp razor cuts.
Motion verb: Cut and lock (expo.inOut shutter wipes, expo.out masked line rises, power3.out pointer-side ink fills, clipped 1.03 gate zooms).
Screenshot:  1440x900 above-the-fold Hero: warm gallery paper (#F5F4EF), monumental rotated "VERTICAL" spine on the left, tight sentence-case positioning statement, crisp single CTA with pointer-side fill, and the edge-to-edge 9:16 commercial contact strip running across the bottom half.
```

## Concept Selection (3 Territories Evaluated)

| Concept | Territory | Originality | Fit | Feasibility | Portability (lower better) | Pick |
|---|---|:-:|:-:|:-:|:-:|:-:|
| **1. 9:16 Cutting Room Contact Sheet** | Profession's material (vertical film gate, rushes table, SMPTE counter) | 5 | 5 | 5 | 1 | **Winner** — directly fuses the owner's 99% vertical specialization with both visual references (`RUSHES` + `SERIN. L`). |
| 2. Kinetic Daily Counter (8/Day Feed) | Work rhythm / throughput metaphor | 4 | 4 | 4 | 2 | Runner-up — risks feeling frantic rather than high-ticket editorial. |
| 3. Dark Cinema Reel Wall | Industry convention | 2 | 4 | 5 | 5 | Rejected — generic video editor default; user explicitly committed to Light Mode. |

## Art Direction System

### Palette (Named by Role in `:root`)
- `--c-bg`: `#F5F4EF` (Gallery paper ground — RUSHES DNA)
- `--c-surface`: `#FFFFFF` (Light table sheet)
- `--c-subtle`: `#EAE9E2` (Recessed hairline rail)
- `--c-fg`: `#0E0E0D` (Film leader ink)
- `--c-muted`: `#55554F` (Secondary editorial copy — >6.8:1 WCAG AA contrast on `#F5F4EF`)
- `--c-line`: `rgb(14 14 13 / 0.14)` (Architectural 1px crop line)
- `--c-accent`: `#C9381E` (16mm tally / safelight vermilion — reserved strictly for focus rings, active gate marker, and live recording pulse)
- `--c-curtain`: `#0E0E0D` (Shutter transition curtain)

### Typography (Self-Hosted WOFF2 in `public/fonts/`)
- `--f-display`: `'Archivo'`, bold/black grotesque (weights 700, 800, 900) — negative tracking (`-0.03em` to `-0.045em`), tight leading (`0.9` to `1.05`).
- `--f-body`: `'Switzer'` (Fontshare neo-grotesk, weights 400, 500, 600) — body 16px–18px (`1.55` leading), sentence-case UI labels, zero reflexive `Inter`.
- `--f-mono`: `'JetBrains Mono'` (weight 400, 500) — strictly reserved for real video timecodes (`00:24`), aspect gates (`9:16`), and tabular frame indices. Never used for decorative section eyebrows.

### Shape, Grid & Rhythm
- **Radius rule:** `--radius: 0px` everywhere (sharp architectural film gate).
- **Container:** Capped at `1440px`, centred, equal left/right edges (`--gutter: clamp(1rem, 0.7rem + 1.4vw, 2.5rem)`), `overflow-x: clip` on `html` and `body`.
- **Varied Section Families (Zero Repeated Layouts):**
  1. `Hero`: Left vertical spine + editorial statement + full-bleed bottom 9:16 contact filmstrip (`100svh`, headline + sentence + primary CTA visible at `1280×800`).
  2. `Works`: Filterable 9:16 editorial showcase grid (dual action: quick Cinema Lightbox OR dedicated `/work/[slug]` case study with continuous shutter wipe).
  3. `Clients`: Typographic industry-grouped client index (21 real brands) with floating cursor-tracked 9:16 preview gate on desktop.
  4. `Practice`: Asymmetric split sticky ledger (left: hybrid toolstack truth; right: three stacked expandable collaboration rows — NOT three equal boxes).
  5. `Closing & Footer`: First-person ex-agency note + oversized direct inquiry panel (Email with pointer fill & copy, WhatsApp, LinkedIn) + monumental footer wordmark with live Jakarta WIB clock & colophon.

### Motion Language & Micro-Interactions (One Treatment per Role)
- **Single Clock:** `gsap.ticker` drives Lenis smooth scroll, ScrollTrigger, and the subtle 24fps SMPTE hero timecode idle driver (paused off-screen and disabled under `prefers-reduced-motion`).
- **Loader → Hero Continuity:** Short (1.1s–1.8s) frame-counter leader (`00:00:00` → `00:00:24`) that wipes vertically like a film shutter to reveal the Hero intro (`data-split` + `data-intro`).
- **Page Transitions:** Astro `ClientRouter` + `src/engine/astro.ts` parallel shutter curtain wipe between `/`, `/id/`, `/work/[slug]/`, `/id/work/[slug]/`, and `/404`.
- **Primary Buttons / CTAs:** Pointer-side ink flood fill (`data-fill`, `.btn__fill`).
- **Nav Links:** Crisp kinetic letter-roll (`.roll`) with reduced-motion underline fallback.
- **9:16 Work Cards:** Clipped image scale (`1.035`), corner crop-mark tightening, RUSHES-style white watch pill lift, plus lazy Cloudflare R2 hover playback.
- **Inline Links:** Persistent underline at rest that rises cleanly on hover.
- **Utility Links (Footer/Social):** Clean underline/ink shift.

### Genericness Test — What We Stripped from v1
1. Removed all tracked uppercase eyebrows (`01 / SELECTED CLIENTS`) above headings.
2. Removed all em/en dashes (`—`), middle-dot meta chains (`A · B · C`), pulsing status dots, and glued link arrows (`→`).
3. Replaced reflexive `Inter` + Google Fonts CDN with self-hosted `Switzer` + `Archivo` + `JetBrains Mono` WOFF2 files.
4. Replaced three identical `Services` boxes with an asymmetric sticky Practice & Toolstack ledger.
5. Replaced placeholder-labeled SVGs with studio-grade 9:16 commercial visual stills (marked `placeholder: true` in `projects.ts` and credited in colophon until Cloudflare R2 uploads replace them).
6. Added dedicated bilingual case-study pages (`/work/[slug]/`, `/id/work/[slug]/`), designed `404.astro`, `@astrojs/sitemap`, `robots.txt`, JSON-LD `Person` schema, skip-link, and generated `public/og.png`.
