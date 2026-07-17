import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, MarkerFrame, ArrowRight } from "@/components/site/primitives";
import { agents, faqs } from "@/data/site";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [{ title: "Pricing — Wonderscore" }, { name: "description", content: "One flat plan with all six AI marketing agents included. 7-day free trial." }] }),
  component: Pricing,
});

function Pricing() {
  const [annual, setAnnual] = useState(true);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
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
          {/* Monthly/Annual Selector */}
          <div className="mt-8 flex items-center justify-center gap-3">
            {/* Toggle Switch Container */}
            <div className="relative flex items-center justify-between w-[240px] h-11 bg-[#f0f7ff] border border-[oklch(0.91_0.01_250)] p-1 rounded-full select-none">
              {/* Sliding Pill Indicator - Brand Accent colored switch */}
              <div
                className="absolute top-1 bottom-1 w-[114px] bg-[var(--m-accent)] shadow-sm rounded-full transition-all duration-300 ease-out z-0"
                style={{
                  left: annual ? "121px" : "4px",
                }}
              />

              {/* Option: Monthly */}
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`w-[114px] h-full rounded-full text-xs font-semibold text-center z-10 transition-all duration-300 select-none cursor-pointer ${
                  !annual
                    ? "text-white font-bold"
                    : "text-[var(--m-ink-muted)] hover:text-[var(--m-ink)]"
                }`}
              >
                Monthly
              </button>

              {/* Option: Annual */}
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`w-[114px] h-full rounded-full text-xs font-semibold text-center z-10 transition-all duration-300 select-none cursor-pointer ${
                  annual
                    ? "text-white font-bold"
                    : "text-[var(--m-ink-muted)] hover:text-[var(--m-ink)]"
                }`}
              >
                Annual
              </button>
            </div>

            {/* Save 20% Badge */}
            <span className="rounded-full bg-[#e0efff] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[var(--m-accent-2)]">
              Save 20%
            </span>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          <MarkerFrame className="rounded-3xl bg-white ring-1 ring-[var(--m-accent)] p-8">
            <div className="eyebrow">Growth</div>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="font-heading text-6xl font-semibold">£{p}</span>
              <span className="text-[var(--m-ink-muted)]">/ month</span>
            </div>
            {annual && (
              <div className="mt-2 flex flex-col gap-0.5 text-xs text-[var(--m-ink-muted)]">
                <div>Billed as £948 once a year</div>
                <div className="text-[var(--m-accent-2)] font-semibold">Save £240 a year</div>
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
            {faqs.map((f, i) => (
              <div key={f.q} className="rounded-2xl border border-[var(--m-border)] bg-white">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                >
                  <span className="font-medium">{f.q}</span>
                  <span className="text-[var(--m-ink-muted)]">{openIndex === i ? "−" : "+"}</span>
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: "auto" },
                        collapsed: { opacity: 0, height: 0 },
                      }}
                      transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-sm text-[var(--m-ink-muted)]">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
