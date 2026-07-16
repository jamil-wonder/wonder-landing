import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, ArrowRight } from "@/components/site/primitives";

function titleFromSlug(slug: string) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => ({ title: titleFromSlug(params.slug), slug: params.slug }),
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? "Article"} — Wonderscore blog` }, { name: "description", content: "A field guide from the Wonderscore team on winning the answer-engine era." }] }),
  component: Post,
});

function Post() {
  const { title } = Route.useLoaderData();
  return (
    <SiteLayout>
      <Section className="!pt-24">
        <article className="mx-auto max-w-3xl">
          <Eyebrow>Article</Eyebrow>
          <h1 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(32px,4.6vw,54px)", lineHeight: 1.1 }}>{title}</h1>
          <p className="mt-5 text-[var(--m-ink-muted)]">A short field guide from the Wonderscore team.</p>
          <div className="prose prose-neutral mt-8 max-w-none">
            <p>Answer engines changed how people find you. Instead of scrolling, they ask. The winners will be the brands cited by name inside the response.</p>
            <h2>What that means for your content</h2>
            <p>Structure matters more than volume. A single deeply structured page with schema, citations, and clear entity relationships beats ten thin ones.</p>
            <h2>The three moves that actually work</h2>
            <ol><li>Publish topic clusters with strong internal linking.</li><li>Add JSON-LD to every page an answer engine could quote.</li><li>Earn mentions on the pages LLMs read most.</li></ol>
            <p>Wonderscore handles all three automatically.</p>
          </div>
          <div className="mt-10"><Link to="/pricing" className="btn-primary">Try Wonderscore free <ArrowRight /></Link></div>
        </article>
      </Section>
    </SiteLayout>
  );
}
