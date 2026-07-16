import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, ArrowRight } from "@/components/site/primitives";
import { tools } from "@/data/site";

export const Route = createFileRoute("/tools/")({
  head: () => ({ meta: [{ title: "Free tools — Wonderscore" }, { name: "description", content: "Free tools to check your AI visibility, GEO score, and content structure." }] }),
  component: ToolsPage,
});

function ToolsPage() {
  return (
    <SiteLayout>
      <Section className="!pt-24">
        <Eyebrow>Free tools</Eyebrow>
        <h1 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(36px,5vw,58px)", lineHeight: 1.1 }}>Free tools for the answer-engine era.</h1>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {tools.map((t) => (
            <Link key={t.slug} to="/pricing" className="rounded-2xl border border-[var(--m-border)] bg-white p-6 hover:border-[var(--m-accent)]">
              <div className="font-heading text-lg font-semibold">{t.name}</div>
              <p className="mt-2 text-sm text-[var(--m-ink-muted)]">{t.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-[var(--m-accent-2)]">Use tool <ArrowRight /></span>
            </Link>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
