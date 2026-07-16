import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, ArrowRight } from "@/components/site/primitives";
import { integrations } from "@/data/site";

export const Route = createFileRoute("/integrations/$slug")({
  loader: ({ params }) => {
    const it = integrations.find((x) => x.slug === params.slug);
    if (!it) throw notFound();
    return { it };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `${loaderData.it.name} integration — Wonderscore` }, { name: "description", content: loaderData.it.blurb }]
      : [{ title: "Integration" }, { name: "robots", content: "noindex" }],
  }),
  component: Detail,
  notFoundComponent: () => <SiteLayout><Section><h1 className="font-heading text-4xl">Integration not found.</h1></Section></SiteLayout>,
});

function Detail() {
  const { it } = Route.useLoaderData();
  return (
    <SiteLayout>
      <Section className="!pt-24">
        <div className="max-w-3xl">
          <Eyebrow>Integration · {it.name}</Eyebrow>
          <h1 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(36px,5vw,58px)", lineHeight: 1.1 }}>Wonderscore for {it.name}.</h1>
          <p className="mt-5 text-lg text-[var(--m-ink-muted)]">{it.blurb} Set it up once and every draft your Writer Agent finishes lands ready to schedule.</p>
          <div className="mt-8 flex gap-3">
            <Link to="/pricing" className="btn-primary">Try it free <ArrowRight /></Link>
            <Link to="/integrations" className="btn-ghost">All integrations</Link>
          </div>
        </div>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {["Connect in one click", "Native CMS mapping", "Schema + featured images"].map((k) => (
            <div key={k} className="rounded-2xl border border-[var(--m-border)] bg-white p-6">
              <div className="font-heading text-lg font-semibold">{k}</div>
              <p className="mt-2 text-sm text-[var(--m-ink-muted)]">Everything you need to publish daily without leaving your CMS.</p>
            </div>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
