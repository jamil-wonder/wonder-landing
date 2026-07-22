import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, Database, KeyRound, Mail, Settings, Trash2 } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Section, Eyebrow, RocketMark } from "@/components/site/primitives";
import { brand } from "@/data/site";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy - Wonderscore" },
      {
        name: "description",
        content:
          "Read how Wonderscore collects, uses, protects, and deletes personal, business, Google Analytics, and Search Console data.",
      },
    ],
  }),
  component: PrivacyPolicy,
});

const updatedAt = "July 21, 2026";

const sections = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
    body: [
      "Account information, such as your name, email address, login method, and account settings.",
      "Business profile information, such as website URL, business name, category, location, description, logo, services, target audience, competitors, and pages you choose to track.",
      "Website scan data, such as publicly available page metadata, structured data, contact information, visibility scores, generated recommendations, and AI prompt results.",
      "Content you provide or generate in the product, including blog voice, suggested keywords, content drafts, AI prompts, and notes.",
      "Usage and technical information, such as browser type, device information, IP address, logs, authentication events, feature usage, and error diagnostics.",
    ],
  },
  {
    id: "google-data",
    title: "2. Google Analytics and Search Console Data",
    body: [
      "If you connect Google, Wonderscore requests read-only access to Google Analytics and Google Search Console so we can show website traffic, clicks, impressions, search queries, and related reporting inside your dashboard.",
      "The requested Google scopes are used only to read reporting data and account/property lists that you choose to connect. Wonderscore does not request permission to edit your Google Analytics, Search Console, Google Ads, Gmail, Drive, Calendar, or any other Google product.",
      "Google OAuth tokens are stored encrypted. You can disconnect Google from your profile settings at any time, which removes the stored integration token from Wonderscore.",
      "Wonderscore's use and transfer of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.",
    ],
  },
  {
    id: "how-we-use-data",
    title: "3. How We Use Information",
    body: [
      "To create and manage your account, authenticate you, and provide the Wonderscore dashboard.",
      "To scan your business website and generate AI visibility scores, recommendations, prompts, content suggestions, schema, analytics reports, and competitor insights.",
      "To personalize results for your saved business profiles, categories, locations, and selected settings.",
      "To maintain security, prevent abuse, diagnose errors, improve reliability, and monitor product performance.",
      "To communicate important product, account, billing, security, or support information.",
    ],
  },
  {
    id: "ai-providers",
    title: "4. AI and Third-Party Providers",
    body: [
      "Wonderscore may process business and website data through AI providers to produce analysis, recommendations, content drafts, and prompt results.",
      "We aim to send only the information needed for the requested feature. We do not intentionally send payment card details, government IDs, or sensitive personal information to AI providers.",
      "Third-party providers may include cloud hosting, database, analytics, email, security, and AI infrastructure providers that help us operate the service.",
    ],
  },
  {
    id: "sharing",
    title: "5. Sharing Information",
    body: [
      "We do not sell your personal information.",
      "We may share information with service providers that help us run Wonderscore, such as hosting, database, analytics, email, authentication, and AI processing providers.",
      "We may disclose information if required by law, to protect rights and safety, to investigate abuse, or in connection with a business transfer such as a merger, acquisition, or sale of assets.",
    ],
  },
  {
    id: "retention",
    title: "6. Data Retention and Deletion",
    body: [
      "We keep account, business profile, scan, analytics, and generated content data for as long as needed to provide the service, comply with legal obligations, resolve disputes, and improve product reliability.",
      "You may delete saved business profiles or disconnect Google integrations from your dashboard. You may also contact us to request account deletion or data removal.",
      "Some logs, backups, or security records may be retained for a limited period where required for security, legal, or operational reasons.",
    ],
  },
  {
    id: "security",
    title: "7. Security",
    body: [
      "We use reasonable technical and organizational measures to protect information, including authentication, access controls, encryption for sensitive integration tokens, and limited internal access.",
      "No system is completely secure. You are responsible for keeping your login credentials safe and telling us promptly if you believe your account has been compromised.",
    ],
  },
  {
    id: "rights",
    title: "8. Your Choices and Rights",
    body: [
      "You can update profile and business information inside your dashboard.",
      "You can disconnect Google Analytics and Search Console access from the Integrations area.",
      "Depending on your location, you may have rights to access, correct, delete, restrict, or export certain personal information.",
      "To make a privacy request, contact us using the email address below.",
    ],
  },
  {
    id: "cookies",
    title: "9. Cookies and Local Storage",
    body: [
      "We use cookies, browser storage, and similar technologies for login sessions, security, preferences, product functionality, diagnostics, and analytics.",
      "You can control cookies through your browser settings, but disabling them may prevent parts of Wonderscore from working correctly.",
    ],
  },
  {
    id: "children",
    title: "10. Children",
    body: [
      "Wonderscore is intended for business users and is not directed to children under 13. We do not knowingly collect personal information from children under 13.",
    ],
  },
  {
    id: "changes",
    title: "11. Changes to This Policy",
    body: [
      "We may update this Privacy Policy from time to time. When we make material changes, we will update the date above and may provide additional notice inside the product or by email.",
    ],
  },
  {
    id: "contact",
    title: "12. Contact",
    body: [
      "For privacy questions, data requests, or Google integration removal requests, contact us at jamil@thewonder.group.",
    ],
  },
];

const highlights = [
  { icon: Shield, title: "Read-only Google access", body: "Analytics and Search Console data is used for reporting, not editing." },
  { icon: KeyRound, title: "Encrypted tokens", body: "Google OAuth tokens are encrypted before storage." },
  { icon: Trash2, title: "Disconnect anytime", body: "Users can remove Google access from Profile Settings." },
];

function PrivacyPolicy() {
  return (
    <SiteLayout>
      <Section className="!pb-10 !pt-20 md:!pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <Eyebrow>Legal</Eyebrow>
          <div className="mt-6 flex justify-center">
            <RocketMark className="h-10 w-10" />
          </div>
          <h1 className="mt-5 font-heading font-semibold tracking-tight" style={{ fontSize: "clamp(38px,5.8vw,72px)", lineHeight: 1.02 }}>
            Privacy Policy
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[var(--m-ink-muted)] md:text-lg">
            This policy explains how {brand.name} collects, uses, protects, and deletes information when you use our website, dashboard, scans, AI tools, and Google integrations.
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
                <Database className="h-4 w-4 text-[var(--m-accent)]" />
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
                  <h2 className="font-heading text-xl font-semibold">Questions about your data?</h2>
                  <p className="mt-1 text-sm text-[var(--m-ink-muted)]">We can help with access, deletion, or Google integration removal requests.</p>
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
            Need the commercial terms too? Read our{" "}
            <Link to="/terms-of-service" className="font-semibold text-[var(--m-accent-2)] hover:underline">
              Terms of Service
            </Link>
            .
          </p>
        </div>
      </Section>
    </SiteLayout>
  );
}
