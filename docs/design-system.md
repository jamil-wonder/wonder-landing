# Design System — extracted from moonrank.ai

## Colors (measured)
- `--m-bg` cream page bg: `oklch(0.985 0.008 85)` (≈ #FCFBF8)
- `--m-bg-2` warm off-white surface: `oklch(0.975 0.012 80)`
- `--m-ink` near-black body/heading: `oklch(0.16 0.02 60)` (≈ #14100C)
- `--m-ink-muted` secondary text: `oklch(0.45 0.02 60)`
- `--m-accent` brand orange: `oklch(0.72 0.19 45)` (≈ #F07A2A)
- `--m-accent-2` brand orange bold: `oklch(0.65 0.22 40)` (≈ #E65E1A)
- `--m-border` hairline: `oklch(0.9 0.01 70)`
- `--m-mark` faint peach highlight: `oklch(0.96 0.03 55)`

## Typography
- Heading: DM Sans (600), tight tracking (-0.015 to -0.02em), line-height 1.04–1.14, text-wrap balance
- Body: Inter (400/500), 16px base, muted-ink color
- Mono/label eyebrow: JetBrains Mono, uppercase, 12px, letterspacing 0.14em, orange dot prefix

## Type scale
- Hero H1: clamp(42px, 7.4vw, 92px) — italic serif accent on emphasized word (orange)
- Section H2: clamp(30px, 4.2vw, 50px) — some sections clamp(32px, 4.6vw, 56px) or up to 64px
- Body lg: 18–20px / 1.55
- Card title: 22px
- Eyebrow: 12px mono uppercase

## Layout
- Container max-w: 1200px, gutters 24px desktop / 20px mobile
- Section padding: 96–128px vertical desktop, 64px mobile
- Corner-marker frame: L-shaped 20px pen strokes at 4 corners, ~1px stroke color `--m-border`
- Cards: radius 24px, border 1px, subtle shadow

## Buttons
- Primary: pill, bg `--m-accent`, white text, radius 999px, padding 12/20
- Secondary: transparent, ink text
- Icon arrow after label

## Components
Announcement bar (black), Header (sticky, light bg), corner-marker eyebrow section, hero URL form, results tabs carousel, testimonial masonry grid, agent step cards (image+text 2-col), integrations grid, pricing cards, FAQ accordion, big final CTA, footer.

## Motion
Marquee for testimonials/logos, subtle fade/slide on section entry, no parallax.
