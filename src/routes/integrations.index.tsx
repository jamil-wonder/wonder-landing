import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, ArrowRight } from "@/components/site/primitives";
import { integrations } from "@/data/site";

export const Route = createFileRoute("/integrations/")({
  head: () => ({ meta: [{ title: "Integrations — Wonderscore" }, { name: "description", content: "Wonderscore publishes to your CMS natively. Shopify, Webflow, Framer, WordPress and more." }] }),
  component: List,
});

function List() {
  return (
    <SiteLayout>
      <Section className="!pt-24">
        <div className="text-center max-w-3xl mx-auto">
          <Eyebrow>Integrations</Eyebrow>
          <h1 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(36px,5vw,58px)", lineHeight: 1.1 }}>Works with the site you already have.</h1>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {integrations.map((it) => (
            <Link key={it.slug} to="/integrations/$slug" params={{ slug: it.slug }} className="rounded-2xl border border-[var(--m-border)] bg-white p-6 hover:border-[var(--m-accent)]">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--m-bg-2)] font-heading font-semibold">{it.name[0]}</span>
                <span className="font-heading text-lg font-semibold">{it.name}</span>
              </div>
              <p className="mt-3 text-sm text-[var(--m-ink-muted)]">{it.blurb}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-[var(--m-accent-2)]">Learn more <ArrowRight /></span>
            </Link>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
