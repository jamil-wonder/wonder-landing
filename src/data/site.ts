export const brand = {
  name: "Orbitrank",
  tagline: "Your AI CMO for ChatGPT, Claude & Gemini",
  domain: "orbitrank.example",
};

export const nav = [
  { label: "Features", to: "/#features" },
  { label: "Pricing", to: "/pricing" },
  { label: "Success Stories", to: "/success-stories" },
  {
    label: "Solutions",
    to: "/solutions/agencies",
    children: [
      { label: "For Agencies", to: "/solutions/agencies" },
      { label: "For SEO Teams", to: "/solutions/seo-teams" },
      { label: "For Content Marketers", to: "/solutions/content-marketers" },
      { label: "For Founders", to: "/solutions/founders" },
    ],
  },
  { label: "Earn with Affiliate", to: "/affiliate" },
];

export const footerCols = [
  {
    title: "Product",
    links: [
      { label: "Features", to: "/#features" },
      { label: "Pricing", to: "/pricing" },
      { label: "Integrations", to: "/integrations" },
      { label: "Tools", to: "/tools" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Agencies", to: "/solutions/agencies" },
      { label: "SEO Teams", to: "/solutions/seo-teams" },
      { label: "Content Marketers", to: "/solutions/content-marketers" },
      { label: "Founders", to: "/solutions/founders" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Success Stories", to: "/success-stories" },
      { label: "Blog", to: "/blog" },
      { label: "SEO Directory", to: "/seo-for" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", to: "/legal/terms" },
      { label: "Privacy", to: "/legal/privacy" },
    ],
  },
];

export const agents = [
  {
    n: "01",
    kicker: "Research Agent",
    title: "Learns your business like a new hire.",
    body: "Reads your site, competitors, and category to build a working brief your other agents share.",
  },
  {
    n: "02",
    kicker: "Writer Agent",
    title: "Ships publish-ready articles.",
    body: "Drafts long-form content aligned to real intent, structured for both classic search and AI answers.",
  },
  {
    n: "03",
    kicker: "Community Agent",
    title: "Shows up where your buyers actually talk.",
    body: "Finds relevant threads and drafts reply ideas and posts for you to review before anything goes live.",
  },
  {
    n: "04",
    kicker: "Backlink Agent",
    title: "Builds the authority AI trusts.",
    body: "Automated, high-quality backlink prospecting and outreach to the domains that move the needle.",
  },
  {
    n: "05",
    kicker: "GEO Agent",
    title: "Gets you cited inside the answers.",
    body: "Structures your content so ChatGPT, Google AI Overviews, and Perplexity name you directly.",
  },
  {
    n: "06",
    kicker: "Analytics Agent",
    title: "Watches your visibility climb.",
    body: "Tracks brand mentions across Search Console, ChatGPT, Perplexity, and AI Overviews over time.",
  },
];

export const testimonials = [
  { name: "Alex R.", role: "Founder, Rethink Travel", quote: "Really like the interface — the initial setup was incredibly easy and the results showed up in weeks." },
  { name: "Marisol P.", role: "Owner, Gelato Bar", quote: "A friend told me people were using AI to find spots. Within weeks we started getting new customers who said they found us on Perplexity." },
  { name: "Elliot G.", role: "Co-founder, SaaSbench", quote: "Full SEO and GEO scans, an auto-blog feature, and a helpful community assistant. Already a big ROI." },
  { name: "Quentin B.", role: "Shopify owner", quote: "I run a Shopify store doing about $1.2M/year. Within 60 days Perplexity was recommending our products over competitors with 10× our budget." },
  { name: "Gus L.", role: "Owner, Château Sénéjac", quote: "We're a small boutique hotel competing with Booking and big chains. Two months in, guests started telling us they found us through ChatGPT." },
  { name: "Zeynep K.", role: "Owner, Panini & Fromage", quote: "We started with almost no online presence. Now when people ask ChatGPT for the best sandwich shop in town, we actually show up." },
  { name: "Noor A.", role: "Head of Growth, Upflex", quote: "Organic reach jumped from 82K to 230K in three months and it kept climbing. Real time saver." },
  { name: "Diego M.", role: "Marketing, DarePouch", quote: "Clear briefs, ready-to-ship drafts, and citations we can track. Feels like a full team." },
];

export const stories = [
  { slug: "upflex", brand: "Upflex", headline: "Organic reach from 82K to 230K in 3 months.", metrics: [{ k: "Organic impressions", v: "+182%" }, { k: "Impressions from content", v: "+138k" }, { k: "Articles on page one", v: "66" }] },
  { slug: "darepouch", brand: "DarePouch", headline: "From invisible to recommended by ChatGPT.", metrics: [{ k: "AI mentions", v: "+340%" }, { k: "Organic sessions", v: "+92%" }, { k: "Backlinks earned", v: "48" }] },
  { slug: "v-gelato", brand: "V Gelato", headline: "New customers finding a local shop through AI.", metrics: [{ k: "Foot traffic uplift", v: "+27%" }, { k: "Perplexity mentions", v: "12/wk" }, { k: "Local rankings", v: "top 3" }] },
];

export const integrations = [
  { slug: "shopify", name: "Shopify", blurb: "Auto-publish product-aware articles straight into your Shopify blog." },
  { slug: "webflow", name: "Webflow", blurb: "Native CMS collection sync — drafts land ready to schedule." },
  { slug: "framer", name: "Framer", blurb: "Push generated content to Framer CMS with structured metadata." },
  { slug: "wordpress", name: "WordPress", blurb: "Plugin-free connection with categories, tags, and featured images." },
  { slug: "wix", name: "Wix", blurb: "Sync articles and schema into your Wix blog." },
];

export const solutions = [
  { slug: "agencies", title: "For Agencies", subtitle: "Run AI SEO for every client from one workspace." },
  { slug: "seo-teams", title: "For SEO Teams", subtitle: "Extend your team with six always-on agents." },
  { slug: "content-marketers", title: "For Content Marketers", subtitle: "Ship the pipeline you can't hire fast enough to build." },
  { slug: "founders", title: "For Founders", subtitle: "Get organic traffic without a marketing hire." },
];

export const tools = [
  { slug: "ai-visibility-check", name: "AI Visibility Check", desc: "See if ChatGPT, Perplexity, and AI Overviews already mention you." },
  { slug: "geo-audit", name: "GEO Audit", desc: "Score how citable your pages are to answer engines." },
  { slug: "keyword-intent", name: "Keyword Intent Explorer", desc: "Cluster search intent across classic and AI search." },
  { slug: "schema-generator", name: "Schema Generator", desc: "Generate JSON-LD your AI crawlers actually pick up." },
  { slug: "brand-mention-tracker", name: "Brand Mention Tracker", desc: "Track your brand across LLM answers over time." },
  { slug: "content-brief", name: "AI Content Brief", desc: "Turn a query into a shippable, citation-ready brief." },
];

export const faqs = [
  { q: "I have zero SEO experience. Can I still use Orbitrank?", a: "Yes. Every agent is opinionated — you approve, we do the work. Setup takes under 10 minutes." },
  { q: "How is this different from a traditional SEO agency?", a: "Instead of one person on retainer, six agents run in parallel, publish continuously, and give you a shared brief across research, writing, backlinks, and analytics." },
  { q: "Will Google or AI engines penalize AI-written content?", a: "Search engines penalize thin, low-value content — not AI-assisted content. Orbitrank ships briefs and drafts you review before publishing." },
  { q: "Can AI-written content really rank in 2026?", a: "Yes, when it's built on real research, structured for answer engines, and reviewed by a human. That's exactly the workflow we automate." },
  { q: "What types of articles does Orbitrank produce?", a: "Comparisons, category guides, city and use-case pages, product deep-dives, and long-form pillars — with citations and schema." },
  { q: "How does Orbitrank keep article quality high?", a: "Every draft passes through a Writer + Research pair with brand voice, source-checks, and a manual approval step." },
];

export const stats = [
  { v: "40%", label: "of buyers now start their search with AI" },
  { v: "30", label: "articles written and published every month" },
  { v: "50+", label: "languages from a single workspace" },
  { v: "100+", label: "businesses already ranking with Orbitrank" },
];
