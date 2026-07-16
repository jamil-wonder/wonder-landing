import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, ArrowRight } from "@/components/site/primitives";
import { solutions } from "@/data/site";

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const s = solutions.find((x) => x.slug === params.slug);
    if (!s) throw notFound();
    return { s };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [{ title: `${loaderData.s.title} — Wonderscore` }, { name: "description", content: loaderData.s.subtitle }] : [{ title: "Solutions" }, { name: "robots", content: "noindex" }],
  }),
  component: Detail,
  notFoundComponent: () => <SiteLayout><Section><h1 className="font-heading text-4xl">Solution not found.</h1></Section></SiteLayout>,
});

function Detail() {
  const { s } = Route.useLoaderData();
  return (
    <SiteLayout>
      <Section className="!pt-24">
        <Eyebrow>Solutions</Eyebrow>
        <h1 className="mt-5 max-w-3xl font-heading font-semibold" style={{ fontSize: "clamp(36px,5.2vw,62px)", lineHeight: 1.08 }}>{s.title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-[var(--m-ink-muted)]">{s.subtitle}</p>
        <div className="mt-8"><Link to="/pricing" className="btn-primary">Start free <ArrowRight /></Link></div>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {["Consolidate your stack", "Publish daily, review weekly", "Report to leadership with real numbers"].map((k) => (
            <div key={k} className="rounded-2xl border border-[var(--m-border)] bg-white p-6">
              <div className="font-heading text-lg font-semibold">{k}</div>
              <p className="mt-2 text-sm text-[var(--m-ink-muted)]">Every agent tuned to your workflow.</p>
            </div>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
