import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, ArrowRight } from "@/components/site/primitives";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — Wonderscore" }, { name: "description", content: "We build AI marketing agents so small teams can outrank enterprises in the answer-engine era." }] }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <Section className="!pt-24 text-center">
        <Eyebrow>About</Eyebrow>
        <h1 className="mt-5 mx-auto max-w-3xl font-heading font-semibold" style={{ fontSize: "clamp(36px,5.4vw,64px)", lineHeight: 1.08 }}>
          Small teams. Big footprint. Every answer engine.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-[var(--m-ink-muted)]">
          Wonderscore started when two founders realised their best customers were coming from ChatGPT, not Google. We built agents so any team could show up the same way.
        </p>
      </Section>
      <Section>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { k: "Founded", v: "2024" },
            { k: "Team", v: "18 across 6 countries" },
            { k: "Customers", v: "220+ businesses" },
          ].map((s) => (
            <div key={s.k} className="rounded-2xl border border-[var(--m-border)] bg-white p-6">
              <div className="text-sm text-[var(--m-ink-muted)]">{s.k}</div>
              <div className="mt-1 font-heading text-3xl font-semibold">{s.v}</div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/pricing" className="btn-primary">Start for free <ArrowRight /></Link>
        </div>
      </Section>
    </SiteLayout>
  );
}
