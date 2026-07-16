# Repository Assessment

## Stack (existing, kept)
- TanStack Start v1 + TanStack Router (file-based routing, SSR)
- React 19, TypeScript strict
- Tailwind CSS v4 via @tailwindcss/vite; tokens in `src/styles.css`
- Radix + shadcn components already installed
- QueryClient wired in `src/router.tsx`

## Existing files
- `src/routes/__root.tsx` — root shell + error/notfound boundaries (kept, metadata will be updated)
- `src/routes/index.tsx` — blank template placeholder (to replace)
- `src/styles.css` — shadcn default light/dark tokens (to extend with brand tokens)

## Decision
Structure-only rebuild of moonrank.ai. Brand replaced with **Wonderscore** (sparkle wordmark), all copy rewritten, testimonials/logos/avatars replaced with generic placeholders. Layout, section order, spacing scale, typography scale, and interactions mirror the reference.

## Files created / modified
- `src/styles.css` — added brand tokens (m-ink, m-bg, m-accent, m-accent-2, m-border, mono/heading fonts)
- `src/routes/__root.tsx` — real title/description/OG; global font links
- `src/routes/index.tsx` — homepage rebuild
- `src/routes/pricing.tsx`, `about.tsx`, `success-stories.index.tsx`, `success-stories.$slug.tsx`, `integrations.index.tsx`, `integrations.$slug.tsx`, `solutions.$slug.tsx`, `blog.index.tsx`, `blog.$slug.tsx`, `tools.index.tsx`, `seo-for.index.tsx`, `seo-for.$slug.tsx`
- `src/components/site/*` — Header, Footer, AnnouncementBar, Section, Container, Button, Eyebrow, MarkerFrame
- `src/data/site.ts` — nav, footer links, testimonials, agents, faqs, integrations, solutions, stories

## Risks / limitations
- 163 blog posts + 100 seo-for pages are represented via a dynamic `$slug` template and 6 representative entries — remaining URLs render the same template with slug-derived titles.
- No motion library installed; subtle CSS transitions only.
