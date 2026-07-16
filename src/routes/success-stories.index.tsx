import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, ArrowRight } from "@/components/site/primitives";
import { stories } from "@/data/site";

export const Route = createFileRoute("/success-stories/")({
  head: () => ({ meta: [{ title: "Success stories — Orbitrank" }, { name: "description", content: "Real teams growing their organic and AI traffic with Orbitrank." }] }),
  component: List,
});

function List() {
  return (
    <SiteLayout>
      <Section className="!pt-24">
        <div className="text-center max-w-3xl mx-auto">
          <Eyebrow>Customer results</Eyebrow>
          <h1 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(36px,5vw,58px)", lineHeight: 1.1 }}>Real teams. Real rankings.</h1>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <Link key={s.slug} to="/success-stories/$slug" params={{ slug: s.slug }}
              className="group rounded-3xl border border-[var(--m-border)] bg-white p-7 hover:border-[var(--m-accent)]">
              <div className="eyebrow">{s.brand}</div>
              <h3 className="mt-3 font-heading text-2xl font-semibold" style={{ lineHeight: 1.15 }}>{s.headline}</h3>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {s.metrics.map((m) => (
                  <div key={m.k}>
                    <div className="font-heading text-2xl font-semibold text-[var(--m-accent-2)]">{m.v}</div>
                    <div className="text-[11px] text-[var(--m-ink-muted)]">{m.k}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 inline-flex items-center gap-1 text-sm text-[var(--m-accent-2)]">Read story <ArrowRight /></div>
            </Link>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
