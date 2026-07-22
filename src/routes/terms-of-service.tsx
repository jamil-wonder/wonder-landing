import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, FileText, Mail, Scale, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, RocketMark } from "@/components/site/primitives";
import { brand } from "@/data/site";

export const Route = createFileRoute("/terms-of-service")({
  head: () => ({
    meta: [
      { title: "Terms of Service - Wonderscore" },
      {
        name: "description",
        content:
          "Read the terms that govern use of Wonderscore's AI visibility, analytics, content, and dashboard services.",
      },
    ],
  }),
  component: TermsOfService,
});

const updatedAt = "July 21, 2026";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    body: [
      "These Terms of Service govern your access to and use of Wonderscore's website, dashboard, scans, AI tools, content tools, analytics features, and related services.",
      "By creating an account, connecting integrations, running a scan, or using the service, you agree to these terms. If you do not agree, do not use Wonderscore.",
    ],
  },
  {
    id: "service",
    title: "2. The Service",
    body: [
      "Wonderscore helps businesses understand and improve visibility across search engines, AI answer engines, website content, structured data, competitor signals, and connected reporting tools.",
      "Features may include website scanning, AI prompt testing, content suggestions, blog drafts, schema generation, competitor tracking, Google Analytics reporting, Google Search Console reporting, and related dashboard tools.",
      "We may update, improve, suspend, or discontinue features from time to time as the product develops.",
    ],
  },
  {
    id: "accounts",
    title: "3. Accounts and Security",
    body: [
      "You must provide accurate account information and keep your login credentials secure.",
      "You are responsible for activity under your account, including business profiles, connected integrations, scans, prompts, generated content, and exports.",
      "You must notify us promptly if you believe your account has been compromised.",
    ],
  },
  {
    id: "integrations",
    title: "4. Google and Third-Party Integrations",
    body: [
      "If you connect Google Analytics or Google Search Console, you authorize Wonderscore to read reporting data from the selected Google account, properties, and sites.",
      "Wonderscore requests read-only Google access for reporting and analysis. We do not request permission to edit your Google properties or Search Console settings.",
      "You are responsible for ensuring you have permission to connect any Google account, website, property, business profile, CMS, or third-party account to Wonderscore.",
      "Third-party services are governed by their own terms and policies. We are not responsible for outages, changes, limits, or decisions made by third-party providers.",
    ],
  },
  {
    id: "ai-output",
    title: "5. AI Output and Recommendations",
    body: [
      "Wonderscore uses AI systems and external data sources to generate scores, recommendations, summaries, prompts, schema, content drafts, competitor insights, and analytics interpretations.",
      "AI output may be incomplete, inaccurate, outdated, or unsuitable for a specific use. You are responsible for reviewing, editing, verifying, and approving any output before relying on it or publishing it.",
      "Wonderscore does not guarantee search rankings, traffic, revenue, AI mentions, citations, conversions, or business outcomes.",
    ],
  },
  {
    id: "acceptable-use",
    title: "6. Acceptable Use",
    body: [
      "You may not use Wonderscore to break the law, infringe rights, scrape or attack systems unlawfully, send spam, upload malicious code, misrepresent ownership, or generate deceptive, harmful, or illegal content.",
      "You may not attempt to reverse engineer, overload, bypass limits, abuse rate limits, resell access without permission, or interfere with the service.",
      "We may suspend or restrict accounts that violate these terms, create security risk, or abuse the platform.",
    ],
  },
  {
    id: "customer-data",
    title: "7. Customer Data",
    body: [
      "You retain ownership of the business information, website URLs, content, prompts, and other materials you provide to Wonderscore.",
      "You grant Wonderscore permission to process this data as needed to provide, maintain, secure, improve, and support the service.",
      "Our handling of personal information is described in our Privacy Policy.",
    ],
  },
  {
    id: "billing",
    title: "8. Plans, Trials, and Billing",
    body: [
      "Some features may be free, trial-based, usage-limited, or paid. Pricing, limits, and plan terms may change over time.",
      "If paid plans are introduced or selected, billing terms shown at checkout or in the order form will apply.",
      "You are responsible for applicable taxes and for keeping payment information accurate where billing is enabled.",
    ],
  },
  {
    id: "availability",
    title: "9. Availability and Changes",
    body: [
      "We work to keep Wonderscore reliable, but we do not guarantee uninterrupted or error-free service.",
      "Features that rely on third-party APIs, AI providers, search engines, crawlers, or connected accounts may be delayed, unavailable, limited, or changed by those providers.",
      "We may perform maintenance, deploy updates, or limit usage to protect service stability.",
    ],
  },
  {
    id: "intellectual-property",
    title: "10. Intellectual Property",
    body: [
      "Wonderscore, its software, design, branding, workflows, models, dashboards, and documentation are owned by us or our licensors.",
      "You may not copy, modify, distribute, or create derivative products from Wonderscore except as allowed by these terms or with written permission.",
      "Generated outputs may be used for your business, subject to your responsibility to review and comply with applicable laws and third-party rights.",
    ],
  },
  {
    id: "disclaimers",
    title: "11. Disclaimers",
    body: [
      "The service is provided on an as-is and as-available basis.",
      "To the fullest extent permitted by law, we disclaim warranties of merchantability, fitness for a particular purpose, non-infringement, and uninterrupted availability.",
      "Wonderscore is not legal, financial, tax, or professional advice.",
    ],
  },
  {
    id: "liability",
    title: "12. Limitation of Liability",
    body: [
      "To the fullest extent permitted by law, Wonderscore will not be liable for indirect, incidental, special, consequential, punitive, or lost-profit damages.",
      "Our total liability for claims relating to the service will be limited to the amount you paid to Wonderscore for the service in the three months before the claim, or GBP 100 if no amount was paid.",
    ],
  },
  {
    id: "termination",
    title: "13. Termination",
    body: [
      "You may stop using Wonderscore at any time. You can disconnect integrations and request account deletion.",
      "We may suspend or terminate access if you violate these terms, create risk, fail to pay where payment is required, or misuse the service.",
      "Sections that by their nature should survive termination will continue to apply, including ownership, disclaimers, liability limits, and data handling provisions.",
    ],
  },
  {
    id: "changes",
    title: "14. Changes to These Terms",
    body: [
      "We may update these Terms of Service from time to time. When we make material changes, we will update the date above and may provide additional notice.",
      "Continuing to use Wonderscore after updated terms become effective means you accept the updated terms.",
    ],
  },
  {
    id: "contact",
    title: "15. Contact",
    body: [
      "Questions about these terms can be sent to jamil@thewonder.group.",
    ],
  },
];

const highlights = [
  { icon: ShieldCheck, title: "Business dashboard terms", body: "Covers scans, AI prompts, content tools, reporting, and integrations." },
  { icon: AlertTriangle, title: "Review AI output", body: "Users must verify AI-generated recommendations before publishing or relying on them." },
  { icon: Scale, title: "Clear integration rules", body: "Connected Google data is read-only and controlled by the user." },
];

function TermsOfService() {
  return (
    <SiteLayout>
      <Section className="!pb-10 !pt-20 md:!pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <Eyebrow>Legal</Eyebrow>
          <div className="mt-6 flex justify-center">
            <RocketMark className="h-10 w-10" />
          </div>
          <h1 className="mt-5 font-heading font-semibold tracking-tight" style={{ fontSize: "clamp(38px,5.8vw,72px)", lineHeight: 1.02 }}>
            Terms of Service
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[var(--m-ink-muted)] md:text-lg">
            These terms explain the rules for using {brand.name}, including dashboard access, AI output, website scans, connected Google reporting, and generated content.
          </p>
          <p className="mt-4 text-sm font-medium text-[var(--m-ink-muted)]">Last updated: {updatedAt}</p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.title} className="rounded-2xl border border-[var(--m-border)] bg-white p-5">
              <item.icon className="h-5 w-5 text-[var(--m-accent)]" />
              <h2 className="mt-4 font-heading text-lg font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--m-ink-muted)]">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="!pt-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-2xl border border-[var(--m-border)] bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <FileText className="h-4 w-4 text-[var(--m-accent)]" />
                Contents
              </div>
              <nav className="grid gap-1 text-sm">
                {sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`} className="rounded-xl px-3 py-2 text-[var(--m-ink-muted)] hover:bg-[var(--m-bg-2)] hover:text-[var(--m-ink)]">
                    {section.title.replace(/^\d+\.\s*/, "")}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article className="rounded-3xl border border-[var(--m-border)] bg-white p-5 sm:p-8 md:p-10">
            <div className="space-y-10">
              {sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2 className="font-heading text-2xl font-semibold tracking-tight text-[var(--m-ink)]">{section.title}</h2>
                  <ul className="mt-4 space-y-3">
                    {section.body.map((text) => (
                      <li key={text} className="flex gap-3 text-sm leading-7 text-[var(--m-ink-muted)] md:text-base">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--m-accent)]" />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-[var(--m-border)] bg-[var(--m-bg-2)] p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-heading text-xl font-semibold">Need help with these terms?</h2>
                  <p className="mt-1 text-sm text-[var(--m-ink-muted)]">Contact us before using the service if anything is unclear.</p>
                </div>
                <a href="mailto:jamil@thewonder.group" className="btn-primary">
                  <Mail className="h-4 w-4" />
                  Contact us
                </a>
              </div>
            </div>
          </article>
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm text-[var(--m-ink-muted)]">
            To understand how we handle data, read our{" "}
            <Link to="/privacy-policy" className="font-semibold text-[var(--m-accent-2)] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </Section>
    </SiteLayout>
  );
}
