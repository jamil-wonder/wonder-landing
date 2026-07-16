import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, ArrowRight } from "@/components/site/primitives";

function pretty(slug: string) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export const Route = createFileRoute("/seo-for/$slug")({
  loader: ({ params }) => ({ name: pretty(params.slug), slug: params.slug }),
  head: ({ loaderData }) => ({
    meta: [
      { title: `AI SEO for ${loaderData?.name} — Wonderscore` },
      { name: "description", content: `Grow organic and AI traffic for ${loaderData?.name}. Automated content, schema, and citations.` },
    ],
  }),
  component: Landing,
});

function Landing() {
  const { name } = Route.useLoaderData();
  return (
    <SiteLayout>
      <Section className="!pt-24">
        <div className="max-w-3xl">
          <Eyebrow>Industry playbook</Eyebrow>
          <h1 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(36px,5.2vw,62px)", lineHeight: 1.08 }}>AI SEO for {name}.</h1>
          <p className="mt-5 text-lg text-[var(--m-ink-muted)]">Wonderscore runs the six agents that put {name} businesses inside every answer engine — automatically.</p>
          <div className="mt-8 flex gap-3">
            <Link to="/pricing" className="btn-primary">Start free <ArrowRight /></Link>
            <Link to="/seo-for" className="btn-ghost">All industries</Link>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
