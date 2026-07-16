# Design System — extracted from moonrank.ai

## Colors (measured)
- `--m-bg` cool ice-blue bg: `oklch(0.985 0.006 250)` (≈ #FAFBFD)
- `--m-bg-2` cool off-white surface: `oklch(0.97 0.012 250)` (≈ #F3F6FA)
- `--m-ink` cool slate-black body/heading: `oklch(0.18 0.02 250)` (≈ #1B1E24)
- `--m-ink-muted` cool slate-gray text: `oklch(0.48 0.02 250)` (≈ #6E7582)
- `--m-accent` brand blue: `oklch(0.60 0.18 250)` (≈ #2563EB)
- `--m-accent-2` brand blue bold: `oklch(0.52 0.21 250)` (≈ #1D4ED8)
- `--m-border` hairline: `oklch(0.91 0.01 250)` (≈ #ECEFF3)
- `--m-mark` faint blue highlight: `oklch(0.94 0.04 250)` (≈ #E0F2FE)

## Typography
- Heading: DM Sans (600), tight tracking (-0.03em), line-height 1.04–1.14, text-wrap balance
- Body: Poppins (400/500), 16px base, tight tracking (-0.015em), muted-ink color
- Mono/label eyebrow: JetBrains Mono, uppercase, 12px, letterspacing 0.14em, blue dot prefix

## Type scale
- Hero H1: clamp(42px, 7.4vw, 92px) — italic serif accent on emphasized word (blue)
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
