import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, MarkerFrame, ArrowRight } from "@/components/site/primitives";
import { stories } from "@/data/site";

export const Route = createFileRoute("/success-stories/$slug")({
  loader: ({ params }) => {
    const s = stories.find((x) => x.slug === params.slug);
    if (!s) throw notFound();
    return { story: s };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `${loaderData.story.brand} — Wonderscore case study` }, { name: "description", content: loaderData.story.headline }]
      : [{ title: "Case study" }, { name: "robots", content: "noindex" }],
  }),
  component: Detail,
  notFoundComponent: () => <SiteLayout><Section><h1 className="font-heading text-4xl">Case study not found.</h1><Link to="/success-stories" className="btn-ghost mt-4">Back to stories</Link></Section></SiteLayout>,
});

function Detail() {
  const { story } = Route.useLoaderData();
  return (
    <SiteLayout>
      <Section className="!pt-24">
        <Eyebrow>Case study</Eyebrow>
        <h1 className="mt-4 max-w-3xl font-heading font-semibold" style={{ fontSize: "clamp(36px,5.2vw,62px)", lineHeight: 1.08 }}>{story.headline}</h1>
        <div className="mt-3 text-[var(--m-ink-muted)]">{story.brand}</div>
        <MarkerFrame className="mt-12 p-8 md:p-10">
          <div className="grid gap-6 md:grid-cols-3">
            {story.metrics.map((m: { k: string; v: string }) => (
              <div key={m.k}>
                <div className="font-heading text-5xl font-semibold text-[var(--m-ink)]">{m.v}</div>
                <div className="mt-1 text-sm text-[var(--m-ink-muted)]">{m.k}</div>
              </div>
            ))}
          </div>
        </MarkerFrame>
        <div className="mt-12 grid gap-10 md:grid-cols-2 max-w-4xl">
          <div>
            <h2 className="font-heading text-2xl font-semibold">The challenge</h2>
            <p className="mt-3 text-[var(--m-ink-muted)]">{story.brand} was invisible to AI answer engines despite ranking well on classic search. Their content wasn't structured for citation.</p>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-semibold">What Wonderscore did</h2>
            <p className="mt-3 text-[var(--m-ink-muted)]">We ran the full agent suite: a research pass, weekly publishing cadence, structured schema, and a targeted backlink push. Analytics tracked lift across ChatGPT, Perplexity, and Google.</p>
          </div>
        </div>
        <div className="mt-14">
          <Link to="/pricing" className="btn-primary">Try Wonderscore free <ArrowRight /></Link>
        </div>
      </Section>
    </SiteLayout>
  );
}
