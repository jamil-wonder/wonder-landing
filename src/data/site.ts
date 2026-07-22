export const brand = {
  name: "Wonderscore",
  tagline: "Your AI CMO for ChatGPT, Claude & Gemini",
  domain: "wonderscore.ai",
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
      { label: "Terms", to: "/terms-of-service" },
      { label: "Privacy", to: "/privacy-policy" },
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
  { name: "Quentin B.", role: "Shopify owner", quote: "I run a Shopify store doing about £1.2M/year. Within 60 days Perplexity was recommending our products over competitors with 10× our budget." },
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
  {
    q: "I have zero SEO experience. Can I still use Wonderscore?",
    a: "Yes, absolutely! Wonderscore is designed to run on autopilot. Our agents autonomously discover opportunities, write content, and optimize your technical setup. You just review and approve drafts with a single click."
  },
  {
    q: "How is this different from a traditional SEO agency?",
    a: "Traditional agencies charge thousands of dollars a month for slow, manual reports. Wonderscore runs 24/7, continuously scans search models, generates optimized content briefs, deploys semantic changes, and builds authority instantly at a fraction of the cost."
  },
  {
    q: "Will Google or AI engines penalize AI-written content?",
    a: "No. Google's official guidelines state they reward high-quality content, regardless of how it is produced. Wonderscore writes authentic, fact-checked, human-grade articles that focus on searcher intent, which engines love."
  },
  {
    q: "Can AI-written content really rank in 2026?",
    a: "Yes, and it does every day. The key is original value, structured data, and depth. Wonderscore's agents research real-time data, integrate unique perspectives, and structure articles perfectly so they rank at the top."
  },
  {
    q: "What types of articles does Wonderscore produce?",
    a: "Wonderscore produces deep-dive guides, comparison articles, how-to tutorials, product reviews, and industry news. Every piece of content is custom-tailored to match your brand's voice and customer queries."
  },
  {
    q: "How does Wonderscore keep article quality high?",
    a: "We run a multi-agent validation process. One agent drafts, another fact-checks against live web sources, a third optimizes for SEO/GEO structures, and a final agent refines readability. This mimics an elite editorial newsroom."
  },
  {
    q: "Do I need to write or edit any of the articles myself?",
    a: "Only if you want to. Every article is generated as a fully formatted draft with images and links. You can edit them using our visual editor or simply hit 'Publish' to push them straight to your site."
  },
  {
    q: "What format are the articles delivered in?",
    a: "Articles are delivered directly into your Wonderscore dashboard as ready-to-publish rich-text pages. They are also automatically synced directly to your connected CMS (WordPress, Webflow, Shopify, etc.) as drafts."
  },
  {
    q: "Are internal links included automatically?",
    a: "Yes. Wonderscore maps your entire site structure and automatically inserts relevant, context-aware internal links into new articles to build a powerful crawlable hierarchy and transfer page authority."
  },
  {
    q: "Which languages do you support?",
    a: "We support over 50 languages natively, including Spanish, German, French, Japanese, Chinese, Arabic, and Portuguese. Content is written naturally by localized models, not just machine-translated."
  },
  {
    q: "Are non-English articles just translated from English?",
    a: "Never. Our agents write content from scratch in the target language to ensure correct idioms, local search intent, and native fluency, avoiding the awkward phrasing of simple machine translations."
  },
  {
    q: "How long until I see results?",
    a: "Most customers see their first crawled pages ranking in search engines and cited in AI models within 4 to 8 weeks. Organic traffic and authority build exponentially over 3 to 6 months of active publishing."
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes. Wonderscore is a month-to-month service with no contracts or commitments. You can cancel your subscription with a single click inside your account settings whenever you like."
  },
  {
    q: "What's your refund policy?",
    a: "We offer a 7-day free trial so you can experience Wonderscore risk-free. If you forget to cancel or change your mind, send us an email within 48 hours of billing and we'll issue a full refund."
  },
  {
    q: "Can I see a product walkthrough?",
    a: "Of course! You can watch our interactive platform walkthrough on our homepage or sign up for a free account to test drive all our tools, agents, and dashboards firsthand."
  }
];

export const stats = [
  { v: "40%", label: "of buyers now start their search with AI" },
  { v: "30", label: "articles written and published every month" },
  { v: "50+", label: "languages from a single workspace" },
  { v: "100+", label: "businesses already ranking with Wonderscore" },
];
