import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, MarkerFrame, ArrowRight } from "@/components/site/primitives";
import { agents, faqs } from "@/data/site";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [{ title: "Pricing — Wonderscore" }, { name: "description", content: "One flat plan with all six AI marketing agents included. 7-day free trial." }] }),
  component: Pricing,
});

function Pricing() {
  const [annual, setAnnual] = useState(true);
  const p = annual ? 79 : 99;
  return (
    <SiteLayout>
      <Section className="!pt-24">
        <div className="text-center max-w-3xl mx-auto">
          <Eyebrow>Pricing</Eyebrow>
          <h1 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(36px,5.4vw,64px)", lineHeight: 1.08 }}>
            One plan. Everything included.
          </h1>
          <p className="mt-5 text-[var(--m-ink-muted)]">Try Wonderscore free for 7 days. Cancel anytime.</p>
          <div className="mt-8 inline-flex items-center gap-1 rounded-full bg-white p-1 ring-1 ring-[var(--m-border)]">
            <button onClick={() => setAnnual(false)} className={`rounded-full px-4 py-1.5 text-sm ${!annual ? "bg-[var(--m-ink)] text-white" : ""}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`rounded-full px-4 py-1.5 text-sm ${annual ? "bg-[var(--m-ink)] text-white" : ""}`}>Annual −20%</button>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          <MarkerFrame className="rounded-3xl bg-white ring-1 ring-[var(--m-accent)] p-8">
            <div className="eyebrow">Growth</div>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="font-heading text-6xl font-semibold">${p}</span>
              <span className="text-[var(--m-ink-muted)]">/ month</span>
            </div>
            {annual && (
              <div className="mt-2 flex flex-col gap-0.5 text-xs text-[var(--m-ink-muted)]">
                <div>Billed as $948 once a year</div>
                <div className="text-[var(--m-accent-2)] font-semibold">Save $240 a year</div>
              </div>
            )}
            <p className="mt-3 text-sm text-[var(--m-ink-muted)]">All six agents. Unlimited articles. 50+ languages.</p>
            <Link to="/pricing" className="btn-primary mt-6 w-full justify-center">Start free trial <ArrowRight /></Link>
            <ul className="mt-8 space-y-2 text-sm">
              {agents.map((a) => <li key={a.n} className="flex items-center gap-2"><span className="text-[var(--m-accent)]">✓</span>{a.kicker}</li>)}
            </ul>
          </MarkerFrame>
          <div className="rounded-3xl bg-[var(--m-ink)] text-white p-8">
            <div className="eyebrow" style={{ color: "white" }}>Agency</div>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="font-heading text-6xl font-semibold">Custom</span>
            </div>
            <p className="mt-3 text-sm text-white/70">For teams managing 5+ client sites.</p>
            <a href="mailto:sales@wonderscore.ai" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-medium hover:bg-white/20">Talk to sales <ArrowRight /></a>
            <ul className="mt-8 space-y-2 text-sm text-white/80">
              <li>Multi-workspace management</li>
              <li>Client-facing reporting</li>
              <li>Shared brand voices</li>
              <li>Priority support</li>
            </ul>
          </div>
        </div>
      </Section>
      <Section>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-center font-semibold" style={{ fontSize: "clamp(28px,3.6vw,42px)" }}>Frequently asked</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-[var(--m-border)] bg-white p-5">
                <summary className="cursor-pointer list-none flex items-center justify-between font-medium">
                  {f.q}<span className="text-[var(--m-ink-muted)] group-open:rotate-45 transition">+</span>
                </summary>
                <div className="mt-3 text-sm text-[var(--m-ink-muted)]">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
