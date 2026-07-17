export interface ScrapedBusinessDetails {
  businessName: string;
  niche: string;
  logoText: string;
  title: string;
  description: string;
  color: string;
  techStack: string[];
  seoScore: number;
  offerings: string[];
  competitors: string[];
  blogUrl: string;
  logoUrl: string;
  location: string;
  language: string;
}

// Normalize domain helpers
export const getCleanDomain = (urlStr: string): string => {
  try {
    return urlStr
      .replace("https://", "")
      .replace("http://", "")
      .replace("www.", "")
      .split("/")[0];
  } catch {
    return "website.com";
  }
};

export const getDomainName = (urlStr: string): string => {
  try {
    const clean = getCleanDomain(urlStr).split(".")[0];
    return clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : "Your Business";
  } catch {
    return "Your Business";
  }
};

// Location detection helper
const detectLocation = (urlStr: string, text: string, html: string): string => {
  const domain = urlStr.toLowerCase();
  const content = (text + " " + html).toLowerCase();

  // 1. Check TLD
  if (domain.endsWith(".uk") || domain.endsWith(".co.uk")) return "United Kingdom";
  if (domain.endsWith(".ca")) return "Canada";
  if (domain.endsWith(".au") || domain.endsWith(".com.au")) return "Australia";
  if (domain.endsWith(".nz") || domain.endsWith(".co.nz")) return "New Zealand";
  if (domain.endsWith(".de")) return "Germany";
  if (domain.endsWith(".fr")) return "France";
  if (domain.endsWith(".in") || domain.endsWith(".co.in")) return "India";
  if (domain.endsWith(".bd") || domain.endsWith(".com.bd")) return "Bangladesh";
  if (domain.endsWith(".sg")) return "Singapore";
  if (domain.endsWith(".nl")) return "Netherlands";
  if (domain.endsWith(".se")) return "Sweden";
  if (domain.endsWith(".ch")) return "Switzerland";
  if (domain.endsWith(".es")) return "Spain";
  if (domain.endsWith(".it")) return "Italy";
  if (domain.endsWith(".jp")) return "Japan";
  if (domain.endsWith(".br")) return "Brazil";

  // 2. Check content text for country names
  if (content.includes("united states") || content.includes(" u.s.a.") || content.includes(" u.s. ") || content.includes("new york") || content.includes("california")) return "United States";
  if (content.includes("united kingdom") || content.includes(" london") || content.includes(" great britain")) return "United Kingdom";
  if (content.includes("canada") || content.includes("toronto") || content.includes("vancouver")) return "Canada";
  if (content.includes("australia") || content.includes("sydney") || content.includes("melbourne")) return "Australia";
  if (content.includes("germany") || content.includes("deutschland") || content.includes("berlin")) return "Germany";
  if (content.includes("france") || content.includes("paris")) return "France";
  if (content.includes("india") || content.includes("delhi") || content.includes("mumbai") || content.includes("bangalore")) return "India";
  if (content.includes("bangladesh") || content.includes("dhaka")) return "Bangladesh";
  if (content.includes("singapore")) return "Singapore";
  if (content.includes("netherlands") || content.includes("amsterdam")) return "Netherlands";
  if (content.includes("sweden") || content.includes("stockholm")) return "Sweden";
  if (content.includes("switzerland") || content.includes("zurich")) return "Switzerland";
  if (content.includes("spain") || content.includes("madrid") || content.includes("barcelona")) return "Spain";
  if (content.includes("italy") || content.includes("rome") || content.includes("milan")) return "Italy";
  if (content.includes("japan") || content.includes("tokyo")) return "Japan";

  return ""; // If not found, return empty!
};

// Language detection helper
const detectLanguage = (html: string): string => {
  const langMatch = html.match(/<html[^>]*lang=["']([^"']+)["']/i);
  if (langMatch && langMatch[1]) {
    const code = langMatch[1].toLowerCase().split("-")[0];
    const langMap: Record<string, string> = {
      en: "English",
      fr: "French",
      de: "German",
      es: "Spanish",
      it: "Italian",
      ja: "Japanese",
      zh: "Chinese",
      pt: "Portuguese",
      ru: "Russian",
      nl: "Dutch",
      sv: "Swedish",
      bn: "Bengali",
      hi: "Hindi",
    };
    if (langMap[code]) return langMap[code];
  }
  return "English";
};

// Blog detection helper
const detectBlogUrl = (html: string, normalizedUrl: string): string => {
  const blogLinkMatch = html.match(/href=["']([^"']*(?:\/blog)(?:[^"']*)?)["']/i);
  if (blogLinkMatch && blogLinkMatch[1]) {
    let blogLink = blogLinkMatch[1].trim();
    if (!blogLink.startsWith("http") && !blogLink.startsWith("data:")) {
      const base = normalizedUrl.endsWith("/") ? normalizedUrl.slice(0, -1) : normalizedUrl;
      blogLink = blogLink.startsWith("/") ? `${base}${blogLink}` : `${base}/${blogLink}`;
    }
    return blogLink;
  }
  return ""; // Empty if not found
};

// Keyword classifier helper
const classifyNicheAndData = (
  text: string,
  name: string
): {
  niche: string;
  description: string;
  color: string;
  offerings: string[];
  competitors: string[];
} => {
  const content = text.toLowerCase();

  // Food & Beverage / Restaurant
  if (
    content.includes("restaurant") ||
    content.includes("dining") ||
    content.includes("food") ||
    content.includes("cafe") ||
    content.includes("cuisine") ||
    content.includes("bistro") ||
    content.includes("eatery") ||
    content.includes("menu") ||
    content.includes("chef")
  ) {
    return {
      niche: "Food & Beverage / Restaurant",
      description: `Premium dining, curated menu options, and exceptional culinary experiences served at ${name}.`,
      color: "oklch(0.62 0.22 55)", // Warm dining/orange-brown
      offerings: ["Table Reservations", "Online Food Ordering", "Catering & Special Events"],
      competitors: ["opentable.com", "yelp.com"],
    };
  }

  // Hospitality / Lodging
  if (
    content.includes("hotel") ||
    content.includes("stay") ||
    content.includes("inn") ||
    content.includes("resort") ||
    content.includes("lodging") ||
    content.includes("guesthouse") ||
    content.includes("camber") ||
    content.includes("gallivant")
  ) {
    return {
      niche: "Hospitality & Lodging",
      description: `Boutique hotel, rooms, and premium accommodations designed to provide comfortable stays and coastal hospitality at ${name}.`,
      color: "oklch(0.61 0.16 45)", // Warm Brownish/Amber
      offerings: ["Room Booking & Stays", "Spa & Wellness Packages", "Event Space Rental"],
      competitors: ["booking.com", "tripadvisor.com"],
    };
  }

  // Tech / Software
  if (
    content.includes("software") ||
    content.includes("saas") ||
    content.includes("cloud") ||
    content.includes("platform") ||
    content.includes("api") ||
    content.includes("tech") ||
    content.includes("app") ||
    content.includes("data") ||
    content.includes("security") ||
    content.includes("cyber") ||
    content.includes("ai")
  ) {
    return {
      niche: "Technology & SaaS",
      description: `Innovative cloud integrations, developer tools, and automated software platforms designed to optimize operational scale for ${name}.`,
      color: "oklch(0.60 0.21 210)", // Cyber Blue
      offerings: ["API Integrations", "Developer Toolkits", "Automated Workflows"],
      competitors: ["stripe.com", "vercel.app"],
    };
  }

  // E-Commerce
  if (
    content.includes("shop") ||
    content.includes("store") ||
    content.includes("boutique") ||
    content.includes("clothing") ||
    content.includes("shoe") ||
    content.includes("apparel") ||
    content.includes("retail") ||
    content.includes("buy") ||
    content.includes("checkout")
  ) {
    return {
      niche: "E-Commerce & Retail",
      description: `Modern retail storefront and curated online marketplace delivering premium lifestyle products and accessories branded under ${name}.`,
      color: "oklch(0.62 0.24 35)", // Orange/Coral
      offerings: ["Product Shipping & Delivery", "Seasonal Product Collections", "Customer Loyalty Program"],
      competitors: ["shopify.store", "amazon.com"],
    };
  }

  // Creative / Agency
  if (
    content.includes("agency") ||
    content.includes("marketing") ||
    content.includes("design") ||
    content.includes("creative") ||
    content.includes("studio") ||
    content.includes("consulting") ||
    content.includes("media") ||
    content.includes("organic")
  ) {
    return {
      niche: "Creative & Marketing Agency",
      description: `Full-service creative agency providing high-converting design systems, strategic branding campaigns, and organic SEO growth models for ${name}.`,
      color: "oklch(0.61 0.23 310)", // Pink/Purple
      offerings: ["Brand Identity Design", "UX/UI Website Design", "Organic Search Campaigns"],
      competitors: ["agency-x.com", "design-studio.co"],
    };
  }

  // Fallback (Business Services)
  return {
    niche: "Business Services & Consulting",
    description: `Premium operations strategy, growth advisory, and specialized business solutions designed to optimize customer retention and organic traffic for ${name}.`,
    color: "oklch(0.55 0.18 250)", // Indigo
    offerings: ["Strategy Consultations", "Operational Audits", "Lead Generation Setup"],
    competitors: ["industry-competitor.com", "local-alternative.co"],
  };
};

// Live Scraper
export const scrapeBusinessDetails = async (urlStr: string): Promise<ScrapedBusinessDetails> => {
  const cleanUrl = getCleanDomain(urlStr);
  const name = getDomainName(urlStr);
  const normalizedUrl = urlStr.startsWith("http") ? urlStr : `https://${cleanUrl}`;

  let fetchedTitle = "";
  let fetchedDescription = "";
  let fetchedLogo = "";
  let techStack: string[] = ["React", "Vercel", "Tailwind CSS"];
  let htmlContent = "";

  // 1. First attempt: Microlink Metadata API (No CORS)
  try {
    const res = await fetch(`https://api.microlink.io/?url=${encodeURIComponent(normalizedUrl)}`, {
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const json = await res.json();
      if (json.status === "success" && json.data) {
        fetchedTitle = json.data.title || "";
        fetchedDescription = json.data.description || "";
        fetchedLogo = json.data.logo?.url || json.data.icon?.url || "";
      }
    }
  } catch (err) {
    console.warn("Microlink fetch failed, trying CORS proxy fallback...", err);
  }

  // 2. Fallback: Parse HTML from AllOrigins CORS Proxy
  try {
    const res = await fetch(
      `https://api.allorigins.win/get?url=${encodeURIComponent(normalizedUrl)}`
    );
    if (res.ok) {
      const json = await res.json();
      const html = json.contents || "";
      htmlContent = html;

      // Simple Regex HTML meta tag parsers
      if (!fetchedTitle) {
        const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
        if (titleMatch && titleMatch[1]) {
          fetchedTitle = titleMatch[1].trim();
        }
      }

      if (!fetchedDescription) {
        const descMatch = html.match(
          /<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i
        ) || html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i);
        if (descMatch && descMatch[1]) {
          fetchedDescription = descMatch[1].trim();
        }
      }

      // Simple Regex favicon finder
      if (!fetchedLogo) {
        const faviconMatch = html.match(/<link[^>]*rel=["'](?:shortcut )?icon["'][^>]*href=["']([^"']+)["']/i) ||
                             html.match(/<link[^>]*href=["']([^"']+)["'][^>]*rel=["'](?:shortcut )?icon["']/i);
        if (faviconMatch && faviconMatch[1]) {
          let favUrl = faviconMatch[1].trim();
          if (!favUrl.startsWith("http") && !favUrl.startsWith("data:")) {
            const base = normalizedUrl.endsWith("/") ? normalizedUrl.slice(0, -1) : normalizedUrl;
            favUrl = favUrl.startsWith("/") ? `${base}${favUrl}` : `${base}/${favUrl}`;
          }
          fetchedLogo = favUrl;
        }
      }

      // Detect stacks by keywords in HTML source
      if (html.includes("wp-content") || html.includes("wp-includes")) {
        techStack.push("WordPress");
      }
      if (html.includes("_next/static") || html.includes("__NEXT_DATA__")) {
        techStack.push("Next.js");
      }
      if (html.includes("shopify")) {
        techStack.push("Shopify");
      }
      if (html.includes("webflow")) {
        techStack.push("Webflow");
      }
      if (html.includes("googletagmanager.com")) {
        techStack.push("Google Analytics");
      }
      if (html.includes("stripe.com")) {
        techStack.push("Stripe");
      }
    }
  } catch (err) {
    console.warn("AllOrigins proxy fetch failed...", err);
  }

  // Clean title/desc fallback if nothing retrieved
  const title = fetchedTitle || `${name} — Professional Services & Brand`;
  const textToClassify = `${title} ${fetchedDescription}`;
  const classification = classifyNicheAndData(textToClassify, name);

  const description = fetchedDescription || classification.description;
  const logoText = name.substring(0, 2).toUpperCase();

  // Generate dynamic SEO score from domain hash (70 - 95 range)
  let scoreHash = 0;
  for (let i = 0; i < cleanUrl.length; i++) {
    scoreHash += cleanUrl.charCodeAt(i);
  }
  const seoScore = 70 + (scoreHash % 26);

  // Resolve final favicon logo URL, falling back to /favicon.ico direct path
  const logoUrl = fetchedLogo || `https://${cleanUrl}/favicon.ico`;

  // Detect location, language, and blog
  const location = detectLocation(cleanUrl, textToClassify, htmlContent);
  const language = detectLanguage(htmlContent);
  const blogUrl = detectBlogUrl(htmlContent, normalizedUrl);

  return {
    businessName: name,
    niche: classification.niche,
    logoText,
    title,
    description,
    color: classification.color,
    techStack: Array.from(new Set(techStack)),
    seoScore,
    offerings: classification.offerings,
    competitors: classification.competitors,
    blogUrl,
    logoUrl,
    location,
    language,
  };
};
