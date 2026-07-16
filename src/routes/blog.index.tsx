import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, ArrowRight } from "@/components/site/primitives";

const posts = [
  { slug: "answer-engine-optimization", title: "Answer Engine Optimization: the 2026 playbook", tag: "Guides" },
  { slug: "chatgpt-citations", title: "How to earn ChatGPT citations (without gaming the system)", tag: "GEO" },
  { slug: "ai-overviews-strategy", title: "Ranking inside Google AI Overviews: what actually works", tag: "SEO" },
  { slug: "perplexity-visibility", title: "The Perplexity visibility checklist for small teams", tag: "GEO" },
  { slug: "schema-for-ai", title: "Schema markup for AI: minimum viable JSON-LD", tag: "Technical" },
  { slug: "reddit-marketing-2026", title: "Reddit is the new organic — a founder's guide", tag: "Community" },
];

export const Route = createFileRoute("/blog/")({
  head: () => ({ meta: [{ title: "Blog — Wonderscore" }, { name: "description", content: "Playbooks, teardowns, and case studies on winning the answer-engine era." }] }),
  component: BlogList,
});

function BlogList() {
  return (
    <SiteLayout>
      <Section className="!pt-24">
        <Eyebrow>Blog</Eyebrow>
        <h1 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(36px,5vw,58px)", lineHeight: 1.1 }}>Writing on the answer-engine era.</h1>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group rounded-2xl border border-[var(--m-border)] bg-white p-6 hover:border-[var(--m-accent)]">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--m-accent-2)]">{p.tag}</div>
              <h3 className="mt-3 font-heading text-xl font-semibold group-hover:text-[var(--m-accent-2)]" style={{ lineHeight: 1.2 }}>{p.title}</h3>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-[var(--m-accent-2)]">Read <ArrowRight /></span>
            </Link>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
