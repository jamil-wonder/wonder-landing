import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Container, Eyebrow, MarkerFrame, RocketMark, ArrowRight } from "@/components/site/primitives";
import { agents, faqs, stats, stories, testimonials, integrations } from "@/data/site";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <SiteLayout>
      <Hero />
      <TrustDots />
      <MoonrankEffect />
      <TestimonialsMarquee />
      <Shift />
      <Agents />
      <Integrations />
      <ReplaceStack />
      <PricingTeaser />
      <FinalCta />
      <FAQ />
    </SiteLayout>
  );
}

/* ------- Hero ------- */
function Hero() {
  const [url, setUrl] = useState("");
  return (
    <section className="relative overflow-hidden">
      {/* dot pattern */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(var(--m-border) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }} />
      <Container className="relative pt-24 pb-16 md:pt-36 md:pb-28 text-center">
        <MarkerFrame className="mx-auto inline-block px-6 py-2">
          <Eyebrow>Orbitrank — Your AI CMO</Eyebrow>
        </MarkerFrame>
        <h1
          className="mt-6 mx-auto max-w-4xl font-heading font-semibold"
          style={{ fontSize: "clamp(42px,7.4vw,92px)", lineHeight: 1.04, letterSpacing: "-0.02em", textWrap: "balance" as any }}
        >
          Be the <em className="not-italic text-[var(--m-accent)]" style={{ fontStyle: "italic" }}>answer</em>
          <br />AI gives.
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-lg text-[var(--m-ink-muted)]">
          Enter your website. Orbitrank learns your business and runs six agents to grow your organic
          traffic automatically — across Google, ChatGPT, Perplexity, and Claude.
        </p>
        <MarkerFrame className="mx-auto mt-8 max-w-xl p-3">
          <form className="flex items-center gap-2 rounded-full bg-white shadow-sm ring-1 ring-[var(--m-border)] p-1.5"
            onSubmit={(e) => e.preventDefault()}>
            <span className="pl-3 text-[var(--m-ink-muted)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 4 3 14 0 18M12 3c-3 4-3 14 0 18"/></svg>
            </span>
            <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="yourwebsite.com"
              className="flex-1 bg-transparent px-2 py-2 text-[15px] outline-none" />
            <button type="submit" className="btn-primary">Launch my agent for free <ArrowRight /></button>
          </form>
        </MarkerFrame>
        <p className="mt-3 text-xs font-mono uppercase tracking-widest text-[var(--m-ink-muted)]">7-day free trial</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="flex -space-x-2">
            {[0,1,2].map((i) => (
              <span key={i} className="inline-block h-7 w-7 rounded-full ring-2 ring-[var(--m-bg)] bg-gradient-to-br from-[var(--m-accent)] to-[var(--m-accent-2)]" />
            ))}
          </div>
          <p className="text-sm text-[var(--m-ink-muted)]">Trusted by 220+ small marketing teams and B2B founders</p>
        </div>
      </Container>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: "radial-gradient(60% 100% at 50% 100%, var(--m-mark), transparent)" }} />
    </section>
  );
}

/* ------- Trust ------- */
function TrustDots() {
  return (
    <div className="border-y border-[var(--m-border)] bg-[var(--m-bg-2)]">
      <div className="container-page overflow-hidden py-8">
        <div className="flex animate-marquee gap-14 whitespace-nowrap opacity-70">
          {[..."ABCDEFGHIJKLMN".split(""), ..."ABCDEFGHIJKLMN".split("")].map((c, i) => (
            <span key={i} className="font-heading text-2xl tracking-tight text-[var(--m-ink)]/70">
              Company{c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------- Moonrank effect (case study tabs) ------- */
function MoonrankEffect() {
  const [i, setI] = useState(0);
  const s = stories[i];
  return (
    <Section>
      <div className="text-center">
        <Eyebrow>Customer results</Eyebrow>
        <h2 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(30px,4.2vw,50px)", lineHeight: 1.14 }}>
          The Orbitrank effect
        </h2>
        <p className="mt-3 text-[var(--m-ink-muted)]">Orbitrank agents get your brand and make it rank.</p>
        <div className="mt-6 inline-flex items-center gap-1 rounded-full border border-[var(--m-border)] bg-white p-1">
          <button onClick={() => setI((i - 1 + stories.length) % stories.length)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-[var(--m-bg-2)]" aria-label="prev">‹</button>
          {stories.map((st, idx) => (
            <button key={st.slug} onClick={() => setI(idx)}
              className={`px-4 py-1.5 rounded-full text-sm ${idx === i ? "bg-[color-mix(in_oklab,var(--m-accent)_15%,white)] text-[var(--m-accent-2)]" : "text-[var(--m-ink)]"}`}>
              {st.brand}
            </button>
          ))}
          <button onClick={() => setI((i + 1) % stories.length)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-[var(--m-bg-2)]" aria-label="next">›</button>
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-[var(--m-border)] bg-white p-8 md:p-10 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[var(--m-ink)]/70">
              <RocketMark className="h-5 w-5" />
              <span className="font-heading font-semibold tracking-wide uppercase text-sm">{s.brand}</span>
            </div>
            <h3 className="mt-3 font-heading font-semibold" style={{ fontSize: "clamp(26px,3vw,36px)", lineHeight: 1.14 }}>
              {s.headline}
            </h3>
          </div>
          <Link to="/success-stories/$slug" params={{ slug: s.slug }} className="btn-ghost">
            View case study <ArrowRight />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {s.metrics.map((m) => (
            <div key={m.k} className="rounded-2xl border border-[var(--m-border)] bg-[var(--m-bg)] p-6">
              <div className="text-sm text-[var(--m-ink-muted)]">{m.k}</div>
              <div className="mt-1 font-heading text-3xl font-semibold">{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------- Testimonials marquee ------- */
function TestimonialsMarquee() {
  const row = [...testimonials, ...testimonials];
  return (
    <Section className="!py-16 md:!py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="font-heading font-semibold" style={{ fontSize: "clamp(30px,4.2vw,50px)", lineHeight: 1.14, textWrap: "balance" as any }}>
          Trusted by 220+ growing businesses across the US and Europe
        </h2>
      </div>
      <div className="mt-12 overflow-hidden">
        <div className="flex w-max animate-marquee gap-5">
          {row.map((t, i) => (
            <figure key={i} className="w-[380px] shrink-0 rounded-2xl border border-[var(--m-border)] bg-white p-6">
              <blockquote className="text-[15px] leading-relaxed">"{t.quote}"</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="inline-block h-9 w-9 rounded-full bg-gradient-to-br from-[var(--m-accent)] to-[var(--m-accent-2)]" />
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-[var(--m-ink-muted)]">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------- The shift + stats ------- */
function Shift() {
  return (
    <Section>
      <div className="text-center max-w-3xl mx-auto">
        <Eyebrow>The shift</Eyebrow>
        <h2 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(30px,4.4vw,54px)", lineHeight: 1.14 }}>
          Your customers stopped scrolling results.
          <br />They ask AI, and AI gives one answer.
          <br />
          <span className="text-[var(--m-accent)]">Orbitrank makes sure it's you.</span>
        </h2>
      </div>
      <MarkerFrame className="mx-auto mt-14 max-w-5xl px-6 md:px-10 py-10">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-heading text-5xl font-semibold">
                {s.v.replace(/(%|\+)/g, "")}
                <span className="text-[var(--m-accent)]">{s.v.match(/[%+]/)?.[0] ?? ""}</span>
              </div>
              <div className="mt-2 text-sm text-[var(--m-ink-muted)]">{s.label}</div>
            </div>
          ))}
        </div>
      </MarkerFrame>
    </Section>
  );
}

/* ------- Agents ------- */
function Agents() {
  return (
    <Section id="features">
      <div className="text-center max-w-3xl mx-auto">
        <Eyebrow>Your marketing team</Eyebrow>
        <h2 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(32px,4.8vw,58px)", lineHeight: 1.12 }}>
          6 marketing agents, one workspace.
        </h2>
        <p className="mt-4 text-[var(--m-ink-muted)]">Each agent handles a job you'd normally hire for. Together they run your whole funnel.</p>
      </div>
      <div className="mt-16 space-y-6">
        {agents.map((a, idx) => (
          <MarkerFrame key={a.n} className="rounded-3xl bg-white/60 p-8 md:p-12">
            <div className="grid gap-10 md:grid-cols-2 items-center">
              <div className={idx % 2 ? "md:order-2" : ""}>
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-mono text-[var(--m-ink-muted)]">{a.n} / 06</span>
                  <span className="rounded-full bg-[color-mix(in_oklab,var(--m-accent)_15%,white)] px-3 py-1 text-xs font-medium text-[var(--m-accent-2)]">
                    {a.kicker}
                  </span>
                </div>
                <h3 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(24px,2.6vw,36px)", lineHeight: 1.14 }}>
                  {a.title}
                </h3>
                <p className="mt-3 max-w-md text-[var(--m-ink-muted)]">{a.body}</p>
              </div>
              <div className={idx % 2 ? "md:order-1" : ""}>
                <AgentMock kind={a.kicker} />
              </div>
            </div>
          </MarkerFrame>
        ))}
      </div>
    </Section>
  );
}

function AgentMock({ kind }: { kind: string }) {
  return (
    <div className="rounded-2xl border border-[var(--m-border)] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono uppercase tracking-widest text-[var(--m-ink-muted)]">{kind}</span>
        <span className="rounded-full bg-[color-mix(in_oklab,var(--m-accent)_15%,white)] px-2 py-0.5 text-[10px] font-semibold text-[var(--m-accent-2)] uppercase">
          Live
        </span>
      </div>
      <div className="mt-4 space-y-2">
        {[92, 78, 64, 51].map((w, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg border border-[var(--m-border)] px-3 py-2">
            <div className="flex-1">
              <div className="text-sm font-medium">{["ChatGPT", "Perplexity", "Gemini", "Claude"][i]}</div>
              <div className="mt-1 h-1.5 rounded-full bg-[var(--m-bg-2)]">
                <div className="h-full rounded-full bg-[var(--m-accent)]" style={{ width: `${w}%` }} />
              </div>
            </div>
            <span className="ml-3 text-xs text-[var(--m-ink-muted)]">{w}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------- Integrations ------- */
function Integrations() {
  return (
    <Section>
      <div className="text-center max-w-3xl mx-auto">
        <Eyebrow>Integrations</Eyebrow>
        <h2 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(30px,4.2vw,50px)", lineHeight: 1.14 }}>
          Works with the website you already have.
        </h2>
        <p className="mt-3 text-[var(--m-ink-muted)]">Orbitrank connects natively to your CMS and publishes content for you. No manual setup.</p>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {integrations.map((it) => (
          <Link key={it.slug} to="/integrations/$slug" params={{ slug: it.slug }}
            className="group rounded-2xl border border-[var(--m-border)] bg-white p-6 transition hover:border-[var(--m-accent)]">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--m-bg-2)] font-heading font-semibold">
                {it.name[0]}
              </span>
              <span className="font-heading text-lg font-semibold">{it.name}</span>
            </div>
            <p className="mt-3 text-sm text-[var(--m-ink-muted)]">{it.blurb}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm text-[var(--m-accent-2)]">
              Learn more <ArrowRight />
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

/* ------- Everything you'd hire ------- */
function ReplaceStack() {
  const orbit = [
    { label: "Full-time marketing hire", price: "$5,000/mo" },
    { label: "Content writer", price: "$1,500/mo" },
    { label: "SEO agency", price: "$3,000/mo" },
    { label: "Backlink service", price: "$1,200/mo" },
    { label: "Community manager", price: "$2,000/mo" },
  ];
  return (
    <Section>
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="font-heading font-semibold" style={{ fontSize: "clamp(32px,4.6vw,56px)", lineHeight: 1.12 }}>
          Everything you'd hire, replaced.
        </h2>
        <p className="mt-4 text-[var(--m-ink-muted)]">
          A marketing hire, an SEO agency, a content writer, community growth — Orbitrank runs the whole stack on autopilot.
        </p>
      </div>
      <div className="relative mx-auto mt-16 h-[520px] max-w-3xl">
        <div className="absolute inset-0 rounded-full border border-dashed border-[var(--m-border)]" />
        <div className="absolute inset-8 rounded-full border border-dashed border-[var(--m-border)]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center h-40 w-40 rounded-full bg-white shadow-sm ring-1 ring-[var(--m-border)]">
          <div className="text-center">
            <RocketMark className="mx-auto h-6 w-6" />
            <div className="mt-1 font-heading font-semibold">Orbitrank</div>
            <div className="text-sm text-[var(--m-accent-2)]">$99 / mo</div>
          </div>
        </div>
        {orbit.map((o, i) => {
          const angle = (i / orbit.length) * Math.PI * 2 - Math.PI / 2;
          const r = 220;
          const x = 50 + (Math.cos(angle) * r) / 6;
          const y = 50 + (Math.sin(angle) * r) / 5;
          return (
            <div key={o.label}
              className="absolute inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm ring-1 ring-[var(--m-border)]"
              style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)" }}>
              <span>{o.label}</span>
              <span className="text-[var(--m-ink-muted)] line-through">{o.price}</span>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ------- Pricing teaser ------- */
function PricingTeaser() {
  const [annual, setAnnual] = useState(true);
  const price = annual ? 79 : 99;
  return (
    <Section>
      <div className="text-center max-w-3xl mx-auto">
        <Eyebrow>Pricing</Eyebrow>
        <h2 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(32px,4.6vw,56px)", lineHeight: 1.12 }}>
          One plan does it all
        </h2>
      </div>
      <div className="mt-8 flex items-center justify-center gap-3 text-sm">
        <button onClick={() => setAnnual(false)} className={`rounded-full px-4 py-1.5 ${!annual ? "bg-[var(--m-ink)] text-white" : ""}`}>Monthly</button>
        <button onClick={() => setAnnual(true)} className={`rounded-full px-4 py-1.5 ${annual ? "bg-[var(--m-ink)] text-white" : ""}`}>
          Annual <span className="ml-1 text-[var(--m-accent)]">−20%</span>
        </button>
      </div>
      <MarkerFrame className="mx-auto mt-8 max-w-lg p-8 md:p-10 rounded-3xl bg-white ring-1 ring-[var(--m-border)]">
        <div className="text-sm eyebrow">Growth</div>
        <div className="mt-3 flex items-baseline gap-1">
          <span className="font-heading text-6xl font-semibold">${price}</span>
          <span className="text-[var(--m-ink-muted)]">/ month</span>
        </div>
        <p className="mt-3 text-sm text-[var(--m-ink-muted)]">Everything included. Cancel anytime.</p>
        <div className="mt-6">
          <div className="text-sm font-semibold">Full agent suite</div>
          <ul className="mt-3 space-y-2 text-sm">
            {agents.map((a) => (
              <li key={a.n} className="flex items-center gap-2">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-[var(--m-accent)] text-white text-[10px]">✓</span>
                {a.kicker}
              </li>
            ))}
          </ul>
        </div>
        <Link to="/pricing" className="btn-primary mt-8 w-full justify-center">
          Get {annual ? "Annual" : "Monthly"} plan <ArrowRight />
        </Link>
        <p className="mt-3 text-center text-xs font-mono uppercase tracking-widest text-[var(--m-ink-muted)]">7-day free trial</p>
      </MarkerFrame>
      <p className="mt-6 text-center text-sm text-[var(--m-ink-muted)]">
        Need agency pricing for multiple clients? <Link to="/pricing" className="underline decoration-[var(--m-accent)]">See full pricing details</Link>
      </p>
    </Section>
  );
}

/* ------- Final CTA ------- */
function FinalCta() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0"
        style={{ background: "radial-gradient(60% 80% at 50% 0%, color-mix(in oklab, var(--m-accent) 20%, transparent), transparent)" }} />
      <Container className="relative py-24 md:py-32 text-center">
        <h2 className="font-heading font-semibold" style={{ fontSize: "clamp(34px,5.4vw,64px)", lineHeight: 1.08, textWrap: "balance" as any }}>
          Your next customers are already asking.
        </h2>
        <p className="mt-5 mx-auto max-w-xl text-[var(--m-ink-muted)]">
          Start free. See if Orbitrank can make your brand the answer.
        </p>
        <Link to="/pricing" className="btn-primary mt-8 inline-flex">Start for free <ArrowRight /></Link>
      </Container>
    </section>
  );
}

/* ------- FAQ ------- */
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section>
      <div className="text-center max-w-3xl mx-auto">
        <Eyebrow>FAQs</Eyebrow>
        <h2 className="mt-5 font-heading font-medium" style={{ fontSize: "clamp(32px,4.5vw,46px)", lineHeight: 1.1, letterSpacing: "-0.8px", textWrap: "balance" as any }}>
          Haven't found what you're looking for?
        </h2>
        <p className="mt-3 text-[var(--m-ink-muted)]">
          <a href="mailto:hello@orbitrank.example" className="text-[var(--m-accent-2)] underline">Send us an email</a> and we'll get back within a day.
        </p>
      </div>
      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="rounded-2xl border border-[var(--m-border)] bg-white">
            <button onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left">
              <span className="font-medium">{f.q}</span>
              <span className="text-[var(--m-ink-muted)]">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <div className="px-5 pb-5 text-sm text-[var(--m-ink-muted)]">{f.a}</div>}
          </div>
        ))}
      </div>
    </Section>
  );
}
