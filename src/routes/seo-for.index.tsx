import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, ArrowRight } from "@/components/site/primitives";

const industries = [
  "shopify-stores", "hotels", "law-firms", "saas-startups", "restaurants",
  "dental-practices", "gyms", "real-estate", "coaches", "agencies",
];

export const Route = createFileRoute("/seo-for/")({
  head: () => ({ meta: [{ title: "SEO for every industry — Wonderscore" }, { name: "description", content: "AI SEO playbooks tailored to your industry." }] }),
  component: Idx,
});

function Idx() {
  return (
    <SiteLayout>
      <Section className="!pt-24">
        <Eyebrow>SEO Directory</Eyebrow>
        <h1 className="mt-5 font-heading font-semibold" style={{ fontSize: "clamp(36px,5vw,58px)", lineHeight: 1.1 }}>AI SEO, tailored to your industry.</h1>
        <div className="mt-14 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {industries.map((i) => (
            <Link key={i} to="/seo-for/$slug" params={{ slug: i }} className="rounded-xl border border-[var(--m-border)] bg-white p-4 text-sm hover:border-[var(--m-accent)]">
              <span className="capitalize">SEO for {i.replace(/-/g, " ")}</span>
              <ArrowRight className="inline ml-1 h-3 w-3" />
            </Link>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
