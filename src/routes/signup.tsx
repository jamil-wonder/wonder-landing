import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/site/Header";
import { scrapeBusinessDetails, getCleanDomain, getDomainName } from "@/utils/scraper";
import { PasswordField } from "@/components/auth/PasswordField";
import {
  Globe,
  Building,
  Check,
  Settings,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Trash,
  Plus,
  Edit2,
  CheckCircle2,
  Mail,
  User,
  Loader2,
  ChevronRight,
  ShieldCheck,
  HelpCircle,
  Compass,
  Languages,
  FileText,
  Zap,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import {
  findWonderCompetitors,
  openWonderApp,
  saveWonderBusiness,
  scrapeWonderBusiness,
  signupToWonder,
} from "@/lib/wonderApi";

export const Route = createFileRoute("/signup")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      url: (search.url as string) || undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Get Started — Wonderscore" },
      { name: "description", content: "Build your personalized citation growth plan." },
    ],
  }),
  component: SignupOnboarding,
});

interface Offering {
  id: string;
  name: string;
  url: string;
}const highlightText = (text: string, highlight: string) => {
  if (!highlight) return text;
  const parts = text.split(new RegExp(`(${highlight})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === highlight.toLowerCase() ? (
      <span key={i} className="text-[var(--m-accent)] font-semibold not-italic">
        {part}
      </span>
    ) : (
      part
    )
  );
};

const CRAWLER_STEPS = [
  "Analyzing business profile...",
  "Scanning homepage SEO tags...",
  "Checking competitor backlink matrices...",
  "Finding high-intent content gaps...",
  "Querying ChatGPT, Claude & Gemini search models...",
  "Compiling personalized 12-month citation growth plan...",
];

const COMPETITOR_LOOKUP_STEPS = [
  "Preparing search prompts",
  "Checking AI recommendations",
  "Reading competitor signals",
  "Verifying domains",
];

const formatElapsedTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
};

const buildOfferingsFromScrape = (title: string, description: string) => {
  const text = `${title} ${description}`.toLowerCase();
  if (text.includes("restaurant") || text.includes("dining") || text.includes("menu") || text.includes("chef")) {
    return ["Reservations", "Menu", "Private dining"];
  }
  if (text.includes("hotel") || text.includes("stay") || text.includes("rooms") || text.includes("spa")) {
    return ["Room booking", "Restaurant", "Wellness"];
  }
  if (text.includes("shop") || text.includes("store") || text.includes("retail")) {
    return ["Products", "Delivery", "Customer support"];
  }
  if (text.includes("agency") || text.includes("marketing") || text.includes("design")) {
    return ["Strategy", "Creative services", "Campaigns"];
  }
  return ["Core service", "Contact page", "About page"];
};

const extractCategoryFromBackendScrape = (data: { title?: string; description?: string; schemas?: Array<Record<string, unknown>> }) => {
  for (const schema of data.schemas || []) {
    const rawType = schema["@type"];
    const types = Array.isArray(rawType) ? rawType : [rawType];
    const match = types.find((item) => typeof item === "string" && item.toLowerCase() !== "organization");
    if (typeof match === "string") {
      return match.replace(/([a-z])([A-Z])/g, "$1 $2");
    }
  }

  const text = `${data.title || ""} ${data.description || ""}`.toLowerCase();
  if (text.includes("restaurant") || text.includes("dining") || text.includes("menu")) return "Restaurant";
  if (text.includes("hotel") || text.includes("rooms") || text.includes("stay")) return "Hotel";
  if (text.includes("cafe") || text.includes("coffee")) return "Cafe";
  if (text.includes("shop") || text.includes("store") || text.includes("retail")) return "Retail";
  if (text.includes("agency") || text.includes("marketing")) return "Marketing agency";
  return "";
};

const extractLocationFromBackendScrape = (data: { addresses?: string[]; schemas?: Array<Record<string, unknown>> }) => {
  for (const schema of data.schemas || []) {
    const address = schema.address;
    if (!address || typeof address !== "object") continue;
    const values = [
      (address as Record<string, unknown>).addressLocality,
      (address as Record<string, unknown>).addressRegion,
      (address as Record<string, unknown>).addressCountry,
    ]
      .map((item) => String(item || "").trim())
      .filter(Boolean);
    if (values.length) return values.join(", ");
  }

  for (const rawAddress of data.addresses || []) {
    const cleaned = cleanScrapedLocation(rawAddress);
    if (cleaned) return cleaned;
  }

  return "";
};

const cleanScrapedLocation = (value: unknown) => {
  const raw = String(value || "")
    .replace(/\s+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .trim();
  if (!raw) return "";

  const postcodeMatch = raw.match(/[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}/i);
  if (postcodeMatch) {
    const before = raw.slice(0, postcodeMatch.index).trim();
    const postcode = postcodeMatch[0].toUpperCase().replace(/\s+/, " ");
    const streetMatch = before.match(/(?:\d+[a-z]?\s+)?[A-Za-z0-9'&., -]{3,80}?(?:Road|Rd|Street|St|Avenue|Ave|Lane|Ln|Drive|Dr|Way|Park|Square|Sq|Place|Pl|Gardens|Gdns),?\s+[A-Za-z .'-]{3,40}$/i);
    if (streetMatch) {
      return `${streetMatch[0].replace(/\s+,/g, ",").trim()}, ${postcode}`;
    }
    const tail = before.split(/where to find us|find us|contact|opening hours|mon -|monday/i).pop()?.trim();
    if (tail && tail.length <= 90) return `${tail}, ${postcode}`;
    return postcode;
  }

  const cityCountryMatch = raw.match(/\b([A-Za-z .'-]{3,40}),\s*(UK|United Kingdom|England|Scotland|Wales|Ireland|United States|USA|Canada|Australia)\b/i);
  if (cityCountryMatch) return cityCountryMatch[0].trim();

  const cityOnlyMatch = raw.match(/\b(London|Manchester|Birmingham|Edinburgh|Glasgow|Bristol|Liverpool|Leeds|Cardiff|Dublin|Paris|New York|Los Angeles|Toronto|Sydney|Melbourne)\b/i);
  if (cityOnlyMatch) return cityOnlyMatch[0];

  return raw.length <= 60 && !/where to find us|mon|sat|sun|opening|book|menu/i.test(raw) ? raw : "";
};

function SignupOnboarding() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [step, setStep] = useState(1);
  // Onboarding Form State
  const [website, setWebsite] = useState(() => {
    const raw = search.url || "";
    let cleaned = raw.replace(/https?:\/\//gi, "").replace(/www\./gi, "").trim();
    if (cleaned.endsWith("/")) {
      cleaned = cleaned.slice(0, -1);
    }
    return cleaned ? "https://" + cleaned : "https://";
  });
  const [briefDescription, setBriefDescription] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [googleAccessToken, setGoogleAccessToken] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [businessName, setBusinessName] = useState("");
  const [niche, setNiche] = useState("");
  const [location, setLocation] = useState("");
  const [language, setLanguage] = useState("");
  const [blogUrl, setBlogUrl] = useState("");

  const [offerings, setOfferings] = useState<Offering[]>([]);
  const [newOfferingName, setNewOfferingName] = useState("");
  const [newOfferingUrl, setNewOfferingUrl] = useState("");

  const [competitors, setCompetitors] = useState<string[]>([]);
  const [newCompetitor, setNewCompetitor] = useState("");
  const [isFindingCompetitors, setIsFindingCompetitors] = useState(false);
  const [competitorMessage, setCompetitorMessage] = useState("");
  const [competitorLookupSeconds, setCompetitorLookupSeconds] = useState(0);

  // Plan generation progress state
  const [progress, setProgress] = useState(0);
  const [progressLogs, setProgressLogs] = useState<{ time: string; text: string }[]>([]);
  const [spinnerFrame, setSpinnerFrame] = useState(0);
  const [isAnnual, setIsAnnual] = useState(true);

  // Scraper Simulation State
  const [isScraping, setIsScraping] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [logoSrc, setLogoSrc] = useState("");
  const [scrapedData, setScrapedData] = useState<{
    logoText: string;
    title: string;
    description: string;
    color: string;
    techStack: string[];
    seoScore: number;
    logoUrl?: string;
  } | null>(null);

  const terminalRef = useRef<HTMLDivElement>(null);
  const competitorLookupRef = useRef(0);

  // Auto-scroll terminal logs to bottom when progressLogs changes
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [progressLogs]);

  const loadCompetitors = async (options?: {
    force?: boolean;
    url?: string;
    businessName?: string;
    category?: string;
    location?: string;
    description?: string;
  }) => {
    const sourceUrl = options?.url || website;
    const cleanUrl = getCleanDomain(sourceUrl);
    if (!cleanUrl || sourceUrl === "https://") return;
    if (!options?.force && competitors.length > 0) return;

    const normalizedUrl = sourceUrl.startsWith("http") ? sourceUrl : `https://${cleanUrl}`;
    const lookupId = competitorLookupRef.current + 1;
    competitorLookupRef.current = lookupId;
    setIsFindingCompetitors(true);
    setCompetitorLookupSeconds(0);
    setCompetitorMessage("");
    try {
      const competitorData = await findWonderCompetitors({
        url: normalizedUrl,
        businessName: options?.businessName || businessName || getDomainName(normalizedUrl),
        category: options?.category || niche || undefined,
        location: options?.location || location || undefined,
        description: options?.description || briefDescription || scrapedData?.description || undefined,
      });
      if (lookupId !== competitorLookupRef.current) return;
      const domains = competitorData.map((item) => item.domain).filter(Boolean);
      setCompetitors(domains);
      setCompetitorMessage(
        domains.length
          ? domains.length >= 4
            ? "Found 4 competitor suggestions."
            : `Found ${domains.length} verified competitor${domains.length === 1 ? "" : "s"}. Add ${4 - domains.length} more manually if you want a full set.`
          : "No verified competitors returned yet. Add competitor domains manually or try again.",
      );
    } catch (err) {
      if (lookupId !== competitorLookupRef.current) return;
      console.warn("Backend competitor lookup failed:", err);
      setCompetitorMessage(
        err instanceof Error
          ? `Competitor lookup did not return results: ${err.message}. Add domains manually to continue.`
          : "Competitor lookup did not return results. Add competitor domains manually.",
      );
    } finally {
      if (lookupId === competitorLookupRef.current) {
        setIsFindingCompetitors(false);
      }
    }
  };

  // Trigger backend scraper when website URL changes
  useEffect(() => {
    let active = true;
    const cleanUrl = getCleanDomain(website);
    if (cleanUrl && cleanUrl.length > 3 && website !== "https://") {
      competitorLookupRef.current += 1;
      setIsScraping(true);
      setScrapedData(null);
      setLogoError(false);
      setLogoSrc("");
      setCompetitors([]);
      setCompetitorMessage("");
      
      const runScraper = async () => {
        try {
          const normalizedUrl = website.startsWith("http") ? website : `https://${cleanUrl}`;
          const data = await scrapeWonderBusiness({ url: normalizedUrl });
          if (!active) return;

          const nextBusinessName = data.businessName || getDomainName(normalizedUrl);
          const nextDescription = data.description || data.rawMeta?.description || "";
          const nextCategory = extractCategoryFromBackendScrape(data);
          const nextLocation = extractLocationFromBackendScrape(data);
          setBusinessName(nextBusinessName);
          setNiche(nextCategory);
          setBlogUrl("");
          setBriefDescription(nextDescription);
          setLocation(nextLocation);
          setLanguage(data.language || "English");

          const inferredOfferings = buildOfferingsFromScrape(data.title || "", nextDescription);
          setOfferings(
            inferredOfferings.map((o, idx) => ({
              id: String(idx + 1),
              name: o,
              url: "/" + o.toLowerCase().replace(/ /g, "-"),
            }))
          );

          setCompetitorMessage("Finding competitor suggestions while you review the setup.");

          setLogoSrc(data.logoUrl || "");
          
          setScrapedData({
            logoText: nextBusinessName.slice(0, 2).toUpperCase(),
            title: data.title || nextBusinessName,
            description: nextDescription,
            color: "oklch(0.55 0.18 250)",
            techStack: data.technologies || [],
            seoScore: Number(data.scores?.total || 0),
            logoUrl: data.logoUrl,
          });

          void loadCompetitors({
            force: true,
            url: normalizedUrl,
            businessName: nextBusinessName,
            category: nextCategory,
            location: nextLocation,
            description: nextDescription,
          });
        } catch (err) {
          console.error("Backend scraper failed; using local fallback:", err);
          try {
            const fallback = await scrapeBusinessDetails(website);
            if (!active) return;
            setBusinessName(fallback.businessName);
            setNiche(fallback.niche);
            setBlogUrl(fallback.blogUrl);
            setBriefDescription(fallback.description);
            setLocation(fallback.location);
            setLanguage(fallback.language);
            setOfferings(
              fallback.offerings.map((o, idx) => ({
                id: String(idx + 1),
                name: o,
                url: "/" + o.toLowerCase().replace(/ /g, "-"),
              }))
            );
            setCompetitorMessage("Finding competitor suggestions while you review the setup.");
            setLogoSrc(fallback.logoUrl || "");
            setScrapedData({
              logoText: fallback.logoText,
              title: fallback.title,
              description: fallback.description,
              color: fallback.color,
              techStack: fallback.techStack,
              seoScore: fallback.seoScore,
              logoUrl: fallback.logoUrl,
            });

            const normalizedUrl = website.startsWith("http") ? website : `https://${cleanUrl}`;
            void loadCompetitors({
              force: true,
              url: normalizedUrl,
              businessName: fallback.businessName,
              category: fallback.niche,
              location: fallback.location,
              description: fallback.description,
            });
          } catch (fallbackErr) {
            console.error("Fallback scraper failed:", fallbackErr);
          }
        } finally {
          if (active) {
            setIsScraping(false);
          }
        }
      };

      runScraper();
    } else {
      competitorLookupRef.current += 1;
      setScrapedData(null);
      setCompetitors([]);
      setCompetitorMessage("");
      setIsFindingCompetitors(false);
    }

    return () => {
      active = false;
    };
  }, [website]);

  useEffect(() => {
    if (step === 5 && !isFindingCompetitors && competitors.length === 0) {
      void loadCompetitors();
    }
  }, [step]);

  useEffect(() => {
    if (!isFindingCompetitors) return;

    const timer = window.setInterval(() => {
      setCompetitorLookupSeconds((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isFindingCompetitors]);

  // CLI Spinner Animation Loop
  useEffect(() => {
    if (step === 7 && progress < 100) {
      const timer = setInterval(() => {
        setSpinnerFrame((f) => (f + 1) % 10);
      }, 80);
      return () => clearInterval(timer);
    }
  }, [step, progress]);

  // Simulate Step 7 Plan Generation Progress (Milestone-based to prevent duplicates)
  useEffect(() => {
    if (step === 7) {
      setProgress(0);
      setProgressLogs([]);

      const milestones = [0, 15, 35, 55, 75, 90];
      let currentProgress = 0;
      const addedLogs = new Set<number>();

      const interval = setInterval(() => {
        currentProgress += 1;
        setProgress(currentProgress);

        // Check milestones
        milestones.forEach((m, idx) => {
          if (currentProgress >= m && !addedLogs.has(idx)) {
            addedLogs.add(idx);
            setProgressLogs((prev) => [
              ...prev,
              { time: new Date().toLocaleTimeString(), text: `[INFO] ${CRAWLER_STEPS[idx]}` }
            ]);
          }
        });

        if (currentProgress >= 100) {
          clearInterval(interval);
          setProgressLogs((prev) => [
            ...prev,
            { time: new Date().toLocaleTimeString(), text: "[SUCCESS] Plan compiled successfully! Ready for launch." }
          ]);
        }
      }, 70);

      return () => clearInterval(interval);
    }
  }, [step]);

  const addOffering = () => {
    if (newOfferingName.trim()) {
      setOfferings([
        ...offerings,
        {
          id: Math.random().toString(),
          name: newOfferingName.trim(),
          url: newOfferingUrl.trim() || "/service",
        },
      ]);
      setNewOfferingName("");
      setNewOfferingUrl("");
    }
  };

  const removeOffering = (id: string) => {
    setOfferings(offerings.filter((o) => o.id !== id));
  };

  const addCompetitor = () => {
    const cleanCompetitor = getCleanDomain(newCompetitor);
    if (competitors.length >= 4) {
      setCompetitorMessage("You already have 4 competitors saved for onboarding.");
      return;
    }
    if (cleanCompetitor && !competitors.includes(cleanCompetitor)) {
      setCompetitors([...competitors, cleanCompetitor]);
      setCompetitorMessage("");
      setNewCompetitor("");
    }
  };

  const removeCompetitor = (comp: string) => {
    setCompetitors(competitors.filter((c) => c !== comp));
  };

  const completeOnboarding = async () => {
    setSubmitError("");

    if (!googleAccessToken && (!email.trim() || !password)) {
      setSubmitError("Please add your email and password before opening the dashboard.");
      setStep(2);
      return;
    }
    if (!googleAccessToken && password.length < 8) {
      setSubmitError("Password must be at least 8 characters.");
      setStep(2);
      return;
    }
    if (!googleAccessToken && password !== confirmPassword) {
      setSubmitError("Password and confirm password do not match.");
      setStep(2);
      return;
    }

    setIsSubmitting(true);
    try {
      const cleanWebsite = website.startsWith("http") ? website : `https://${getCleanDomain(website)}`;
      const accessToken =
        googleAccessToken ||
        (
          await signupToWonder({
            name: businessName.trim() || email.trim().split("@")[0] || "Wonderscore user",
            email: email.trim().toLowerCase(),
            password,
          })
        ).access_token;

      await saveWonderBusiness(accessToken, {
        url: cleanWebsite,
        businessName: businessName.trim() || getDomainName(cleanWebsite),
        category: niche.trim(),
        location: location.trim(),
        logoUrl: logoSrc || scrapedData?.logoUrl || undefined,
        businessDescription: briefDescription.trim() || scrapedData?.description || undefined,
        services: offerings.map((item) => item.name).filter(Boolean),
        competitors,
        trackedPages: offerings.map((item) => item.url).filter(Boolean).slice(0, 5),
      });

      await openWonderApp(accessToken, "/");
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Unable to complete signup.");
      setIsSubmitting(false);
    }
  };

  // Pricing Plans (Matches Landing Page Growth Plan)
  const plans = [
    {
      name: "Growth",
      desc: "All six agents. Unlimited articles. 50+ languages.",
      priceMonthly: 99,
      priceAnnual: 79,
      features: [
        { title: "All 6 AI Marketing Agents", detail: "Factual Writer, Citation Auditor, Internal Linker & more." },
        { title: "Unlimited Drafts & Edits", detail: "Write and revise search-citation content infinitely." },
        { title: "Multi-CMS Native Sync", detail: "Direct publication to WordPress, Webflow & Shopify." },
        { title: "Real-time Citations Dashboard", detail: "Track brand citation changes across AI engines." },
      ],
    },
  ];

  const continueDisabled =
    (step === 1 && (isScraping || !scrapedData)) ||
    (step === 2 &&
      !googleAccessToken &&
      (!email.trim() ||
        password.length < 8 ||
        password !== confirmPassword)) ||
    (step === 5 && (isFindingCompetitors || competitors.length === 0));
  const competitorProgress = isFindingCompetitors
    ? Math.min(92, 8 + competitorLookupSeconds * 0.28)
    : competitors.length > 0
      ? 100
      : 0;
  const competitorLookupStep =
    COMPETITOR_LOOKUP_STEPS[
      Math.min(
        COMPETITOR_LOOKUP_STEPS.length - 1,
        Math.floor(competitorLookupSeconds / 60),
      )
    ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-[var(--m-accent)] selection:text-white">
      {/* Main Website Header */}
      <Header />

      {/* Step Progress Circles Bar */}
      {step < 8 && (
        <div className="border-b border-slate-200 bg-white py-3.5 select-none shrink-0 sticky top-16 z-20">
          <div className="container-page flex items-center justify-center gap-2 text-xs font-mono font-medium text-slate-400">
            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
              <div key={num} className="flex items-center gap-2">
                <div
                  className={`h-6 w-6 rounded-full flex items-center justify-center text-xs transition-all ${
                    step === num
                      ? "bg-[var(--m-accent)] text-white font-bold ring-4 ring-blue-100"
                      : step > num
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-400 border border-slate-200"
                  }`}
                >
                  {step > num ? "✓" : num}
                </div>
                {num < 7 && <ChevronRight className="h-3 w-3 text-slate-300" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Grid Container */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Step 8 is Full Width Pricing */}
        {step === 8 ? (
          <div className="w-full bg-slate-50 px-6 py-12 md:py-20 flex flex-col items-center">
            <div className="max-w-4xl text-center">
              <h1 className="mt-5 font-heading font-bold text-slate-900 text-4xl sm:text-5xl tracking-tight">
                Unlock Your Citation <em className="not-italic text-[var(--m-accent)]" style={{ fontStyle: "italic" }}>Growth Plan</em>
              </h1>
              <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
                Get Wonderscore on our launch offer. Get 50% off all options. All subscriptions include a 7-day free trial. Cancel anytime.
              </p>

              {/* Monthly/Annual Selector */}
              <div className="mt-8 flex items-center justify-center gap-3">
                {/* Toggle Switch Container */}
                <div className="relative flex items-center justify-between w-[240px] h-11 bg-[#f0f7ff] border border-[oklch(0.91_0.01_250)] p-1 rounded-full select-none">
                  {/* Sliding Pill Indicator - Brand Accent colored switch */}
                  <div
                    className="absolute top-1 bottom-1 w-[114px] bg-[var(--m-accent)] shadow-sm rounded-full transition-all duration-300 ease-out z-0"
                    style={{
                      left: isAnnual ? "121px" : "4px",
                    }}
                  />

                  {/* Option: Monthly */}
                  <button
                    type="button"
                    onClick={() => setIsAnnual(false)}
                    className={`w-[114px] h-full rounded-full text-xs font-semibold text-center z-10 transition-all duration-300 select-none cursor-pointer ${
                      !isAnnual
                        ? "text-white font-bold"
                        : "text-[var(--m-ink-muted)] hover:text-[var(--m-ink)]"
                    }`}
                  >
                    Monthly
                  </button>

                  {/* Option: Annual */}
                  <button
                    type="button"
                    onClick={() => setIsAnnual(true)}
                    className={`w-[114px] h-full rounded-full text-xs font-semibold text-center z-10 transition-all duration-300 select-none cursor-pointer ${
                      isAnnual
                        ? "text-white font-bold"
                        : "text-[var(--m-ink-muted)] hover:text-[var(--m-ink)]"
                    }`}
                  >
                    Annual
                  </button>
                </div>

                {/* Save 20% Badge */}
                <span className="rounded-full bg-[#e0efff] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[var(--m-accent-2)]">
                  Save 20%
                </span>
              </div>
            </div>

            {/* Pricing Cards Container */}
            <div className="mt-12 flex justify-center w-full">
              {plans.map((p, idx) => {
                const currentPrice = isAnnual ? p.priceAnnual : p.priceMonthly;
                return (
                  <div
                    key={p.name}
                    className="relative rounded-md border border-[var(--m-accent)] ring-1 ring-[var(--m-accent)] bg-white p-8 flex flex-col justify-between max-w-md w-full"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-heading font-bold text-slate-900">{p.name}</h3>
                        {isAnnual && (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                            Save 20%
                          </span>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm text-slate-500 leading-relaxed">{p.desc}</p>

                      {/* Pricing block */}
                      <div className="mt-6 flex flex-col">
                         <div className="flex items-baseline gap-1.5">
                           <span className="font-heading text-5xl font-bold text-slate-900 tracking-tight">
                             £{currentPrice}
                           </span>
                           <span className="text-slate-400 text-sm">/ month</span>
                         </div>
                         {isAnnual ? (
                           <div className="mt-2 flex flex-col gap-0.5 text-xs text-slate-400">
                             <div>Billed as £948 once a year</div>
                             <div className="text-[var(--m-accent-2)] font-semibold">Save £240 a year</div>
                           </div>
                         ) : (
                           <div className="mt-2 text-xs text-slate-400">
                             Billed monthly. Cancel anytime.
                           </div>
                         )}
                      </div>

                      {/* Feature Details List */}
                      <div className="mt-8 border-t border-slate-100 pt-6">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          What is included:
                        </h4>
                        <ul className="mt-4 space-y-4">
                          {p.features.map((feat) => (
                            <li key={feat.title} className="flex items-start gap-3 text-sm">
                              <span className="text-emerald-500 font-bold shrink-0 text-lg leading-none">✓</span>
                              <div>
                                <span className="block font-semibold text-slate-900 leading-normal">
                                  {feat.title}
                                </span>
                                <span className="block text-slate-500 text-xs mt-0.5 leading-normal">
                                  {feat.detail}
                                </span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link
                      to="/checkout"
                      search={{ billing: isAnnual ? "annual" : "monthly" }}
                      className="mt-8 w-full py-3.5 bg-[var(--m-accent)] hover:bg-blue-600 text-white font-semibold text-sm rounded-sm transition-all cursor-pointer flex items-center justify-center gap-2 text-center"
                    >
                      Start 7-Day Free Trial
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* Back button under the pricing card */}
            <button
              type="button"
              onClick={() => setStep(6)}
              className="mt-8 font-semibold text-xs text-slate-600 hover:text-slate-900 px-5 py-2.5 rounded-sm border border-slate-200 bg-white transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          </div>
        ) : (
          /* Steps 1 to 7 split layout */
          <>
            {/* Left Column (Inputs) */}
            <div className="w-full lg:w-1/2 lg:h-[calc(100vh-120px)] bg-slate-50 px-6 py-8 sm:px-10 flex flex-col justify-center border-b lg:border-b-0 border-slate-200 overflow-y-auto">
              <div className="max-w-lg w-full mx-auto flex flex-col justify-center my-auto">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.25 }}
                  >
                    {/* Step 1: Website URL & Description */}
                    {step === 1 && (
                      <div className="space-y-6">
                        <div>
                          <span className="font-mono text-xs font-bold text-[var(--m-accent-2)] uppercase tracking-wider">
                            Step 01 / 07
                          </span>
                          <h2 className="mt-2 font-heading font-bold text-slate-900 text-3xl tracking-tight">
                            What's your <em className="not-italic text-[var(--m-accent)]" style={{ fontStyle: "italic" }}>website?</em>
                          </h2>
                          <p className="mt-2.5 text-slate-500 text-sm leading-relaxed">
                            Wonderscore uses your homepage content to auto-detect your business profile, competitors, and products.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                              Website Domain URL
                            </label>
                            <div className="relative rounded-sm border border-slate-200 px-4 py-3 flex items-center bg-white focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-[var(--m-accent)] transition-all">
                              <span className="text-slate-400 select-none font-mono text-xs font-medium tracking-wider border-r border-slate-200 pr-3 mr-3 shrink-0">
                                https://
                              </span>
                              <input
                                type="text"
                                className="bg-transparent border-none outline-none text-slate-900 text-sm w-full font-medium"
                                placeholder="yourdomain.com"
                                value={website.replace("https://", "").replace("http://", "")}
                                onChange={(e) => {
                                  const raw = e.target.value;
                                  let cleaned = raw
                                    .replace(/https?:\/\//gi, "")
                                    .replace(/www\./gi, "")
                                    .trim();
                                  if (cleaned.endsWith("/")) {
                                    cleaned = cleaned.slice(0, -1);
                                  }
                                  setWebsite("https://" + cleaned);
                                }}
                              />
                            </div>
                            <span className="block text-[11px] text-slate-400 mt-2 italic leading-normal">
                              📌 Note: Input the domain of your active website or storefront. It can take <strong> 1 min - 5 mins</strong> to scrape your homepage and detect your business profile.
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Create Account */}
                    {step === 2 && (
                      <div className="space-y-6">
                        <div>
                          <span className="font-mono text-xs font-bold text-[var(--m-accent-2)] uppercase tracking-wider">
                            Step 02 / 07
                          </span>
                          <h2 className="mt-2 font-heading font-bold text-slate-900 text-3xl tracking-tight">
                            Create your <em className="not-italic text-[var(--m-accent)]" style={{ fontStyle: "italic" }}>account</em>
                          </h2>
                          <p className="mt-2.5 text-slate-500 text-sm leading-relaxed">
                            Save your scan metrics and manage your AI optimization agents from a secure workspace.
                          </p>
                        </div>

                        {googleAccessToken ? (
                          <div className="rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-3">
                            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                              <CheckCircle2 className="h-4 w-4" />
                              Google account connected
                            </div>
                            <p className="mt-1 text-xs text-emerald-700">{email}</p>
                            <button
                              type="button"
                              onClick={() => {
                                setGoogleAccessToken("");
                                setEmail("");
                              }}
                              className="mt-2 text-xs font-semibold text-emerald-800 underline"
                            >
                              Use email signup instead
                            </button>
                          </div>
                        ) : (
                          <>
                            <GoogleAuthButton
                              onAuthenticated={(auth) => {
                                setSubmitError("");
                                setGoogleAccessToken(auth.access_token);
                                setEmail(auth.user.email);
                                setStep(3);
                              }}
                              onError={setSubmitError}
                            />

                            <div className="relative flex py-2 items-center">
                              <div className="flex-grow border-t border-slate-100"></div>
                              <span className="flex-shrink mx-4 text-slate-400 font-mono text-[10px] uppercase font-bold tracking-wider">
                                or email signup
                              </span>
                              <div className="flex-grow border-t border-slate-100"></div>
                            </div>

                            <div className="space-y-3">
                          <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                              Email Address
                            </label>
                            <div className="relative rounded-sm border border-slate-200 bg-white px-4 py-3 flex items-center focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-[var(--m-accent)] transition-all">
                              <Mail className="h-4 w-4 text-slate-400 mr-2.5 shrink-0" />
                              <input
                                type="email"
                                className="bg-transparent border-none outline-none text-slate-900 text-sm w-full font-medium"
                                placeholder="you@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                              />
                            </div>
                          </div>

                          <PasswordField
                            label="Password"
                            value={password}
                            onChange={setPassword}
                            autoComplete="new-password"
                            placeholder="Create a password"
                            showStrength
                          />
                          <PasswordField
                            label="Confirm Password"
                            value={confirmPassword}
                            onChange={setConfirmPassword}
                            autoComplete="new-password"
                            placeholder="Confirm your password"
                          />
                            </div>
                          </>
                        )}

                        <div className="pt-2 text-center">
                          <Link
                            to="/login"
                            className="text-xs font-semibold text-[var(--m-accent)] hover:underline cursor-pointer"
                          >
                            Already have an account? Log in
                          </Link>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Tell us about your business */}
                    {step === 3 && (
                      <div className="space-y-6">
                        <div>
                          <span className="font-mono text-xs font-bold text-[var(--m-accent-2)] uppercase tracking-wider">
                            Step 03 / 07
                          </span>
                          <h2 className="mt-2 font-heading font-bold text-slate-900 text-3xl tracking-tight">
                            Tell us about your <em className="not-italic text-[var(--m-accent)]" style={{ fontStyle: "italic" }}>business</em>
                          </h2>
                          <p className="mt-2.5 text-slate-500 text-sm leading-relaxed">
                            Review the metadata we scraped from your site. We will auto-generate copy and link structures based on these.
                          </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                              Business Name
                            </label>
                            <input
                              type="text"
                              className="w-full rounded-sm border border-slate-200 bg-white px-3.5 py-2.5 text-slate-900 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[var(--m-accent)] transition-all font-semibold"
                              placeholder="My Business"
                              value={businessName}
                              onChange={(e) => setBusinessName(e.target.value)}
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                              Business Description
                            </label>
                            <textarea
                              rows={3}
                              className="w-full rounded-sm border border-slate-200 bg-white px-3.5 py-2.5 text-slate-900 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[var(--m-accent)] transition-all font-medium resize-none leading-relaxed"
                              placeholder="Provide a short description of your business..."
                              value={briefDescription}
                              onChange={(e) => setBriefDescription(e.target.value)}
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                              Industry / Niche
                            </label>
                            <input
                              type="text"
                              className="w-full rounded-sm border border-slate-200 bg-white px-3.5 py-2.5 text-slate-900 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[var(--m-accent)] transition-all font-medium"
                              placeholder="E-commerce"
                              value={niche}
                              onChange={(e) => setNiche(e.target.value)}
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                              Primary Target Location
                            </label>
                            <input
                              type="text"
                              className="w-full rounded-sm border border-slate-200 bg-white px-3.5 py-2.5 text-slate-900 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[var(--m-accent)] transition-all font-medium"
                              placeholder="United States"
                              value={location}
                              onChange={(e) => setLocation(e.target.value)}
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                              Primary Language
                            </label>
                            <input
                              type="text"
                              className="w-full rounded-sm border border-slate-200 bg-white px-3.5 py-2.5 text-slate-900 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[var(--m-accent)] transition-all font-medium"
                              placeholder="English"
                              value={language}
                              onChange={(e) => setLanguage(e.target.value)}
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                              Blog URL Path
                            </label>
                            <input
                              type="text"
                              className="w-full rounded-sm border border-slate-200 bg-white px-3.5 py-2.5 text-slate-900 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[var(--m-accent)] transition-all font-medium"
                              placeholder="https://mybusiness.com/blog"
                              value={blogUrl}
                              onChange={(e) => setBlogUrl(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="rounded-sm bg-blue-50/50 border border-blue-100 p-4 flex items-start gap-3">
                          <ShieldCheck className="h-5 w-5 text-[var(--m-accent)] shrink-0 mt-0.5" />
                          <span className="text-[12px] text-slate-600 leading-normal">
                            We auto-detected these details from your domain homepage markup. Correct any fields as necessary.
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Step 4: Your Offering */}
                    {step === 4 && (
                      <div className="space-y-6">
                        <div>
                          <span className="font-mono text-xs font-bold text-[var(--m-accent-2)] uppercase tracking-wider">
                            Step 04 / 07
                          </span>
                          <h2 className="mt-2 font-heading font-bold text-slate-900 text-3xl tracking-tight">
                            Define your core <em className="not-italic text-[var(--m-accent)]" style={{ fontStyle: "italic" }}>offerings</em>
                          </h2>
                          <p className="mt-2.5 text-slate-500 text-sm leading-relaxed">
                            Wonderscore highlights these products, plans, or key features inside the articles and drafts it generates.
                          </p>
                        </div>

                        {/* Add offering input */}
                        <div className="space-y-4">
                          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Add Offering (Max 5)
                          </h3>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <input
                              type="text"
                              className="w-full rounded-sm border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                              placeholder="Offering Name (e.g. Pro Plan)"
                              value={newOfferingName}
                              onChange={(e) => setNewOfferingName(e.target.value)}
                            />
                            <input
                              type="text"
                              className="w-full rounded-sm border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                              placeholder="Offer URL Path (e.g. /pricing)"
                              value={newOfferingUrl}
                              onChange={(e) => setNewOfferingUrl(e.target.value)}
                            />
                          </div>
                          <button
                            onClick={addOffering}
                            disabled={offerings.length >= 5}
                            className="w-full py-2.5 px-4 rounded-sm bg-slate-950 text-white font-semibold text-xs transition-colors hover:bg-slate-850 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Add Offering
                          </button>
                        </div>

                        {/* Offerings list */}
                        <div className="space-y-2">
                          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Current Offerings ({offerings.length}/5)
                          </h4>
                          {offerings.length === 0 ? (
                            <p className="text-xs text-slate-400 italic">No offerings defined. Add one above.</p>
                          ) : (
                            <div className="grid gap-2">
                              {offerings.map((o) => (
                                <div
                                  key={o.id}
                                  className="flex items-center justify-between border border-slate-200 rounded-sm bg-white p-3"
                                >
                                  <div>
                                    <span className="text-sm font-semibold text-slate-900">{o.name}</span>
                                    <span className="text-[10px] text-slate-400 block mt-0.5">{o.url}</span>
                                  </div>
                                  <button
                                    onClick={() => removeOffering(o.id)}
                                    className="p-1.5 rounded-lg hover:bg-slate-200/60 text-slate-400 hover:text-red-600 transition-colors"
                                  >
                                    <Trash className="h-4 w-4" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Step 5: Who are your competitors */}
                    {step === 5 && (
                      <div className="space-y-6">
                        <div>
                          <span className="font-mono text-xs font-bold text-[var(--m-accent-2)] uppercase tracking-wider">
                            Step 05 / 07
                          </span>
                          <h2 className="mt-2 font-heading font-bold text-slate-900 text-3xl tracking-tight">
                            Who are your <em className="not-italic text-[var(--m-accent)]" style={{ fontStyle: "italic" }}>competitors?</em>
                          </h2>
                          <p className="mt-2.5 text-slate-500 text-sm leading-relaxed">
                            Wonderscore suggests up to 4 competitors. If fewer are found, add the missing domains manually.
                          </p>
                        </div>

                        {/* Add competitor input */}
                        <div className="flex gap-2">
                          <div className="relative flex-1 rounded-sm border border-slate-200 bg-white px-4 py-2.5 flex items-center focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-[var(--m-accent)] transition-all">
                            <Globe className="h-4 w-4 text-slate-400 mr-2 shrink-0" />
                            <input
                              type="text"
                              className="bg-transparent border-none outline-none text-slate-900 text-sm w-full font-medium"
                              placeholder="competitor.com"
                              value={newCompetitor}
                              onChange={(e) => setNewCompetitor(e.target.value)}
                              onKeyDown={(e) => e.key === "Enter" && addCompetitor()}
                            />
                          </div>
                          <button
                            onClick={addCompetitor}
                            className="bg-slate-950 hover:bg-slate-850 text-white font-semibold text-xs px-5 rounded-sm transition-colors cursor-pointer flex items-center justify-center"
                          >
                            + Add
                          </button>
                        </div>

                        {/* Competitors list */}
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-3">
                            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                              Competitor domains
                            </h4>
                            <button
                              type="button"
                              onClick={() => loadCompetitors({ force: true })}
                              disabled={isFindingCompetitors}
                              className="inline-flex items-center gap-1.5 rounded-sm border border-blue-100 bg-blue-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-600 transition-colors hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                              {isFindingCompetitors ? (
                                <>
                                  <Loader2 className="h-3 w-3 animate-spin" />
                                  Checking
                                </>
                              ) : competitors.length ? "Refresh suggestions" : "Find competitors"}
                            </button>
                          </div>
                          {isFindingCompetitors && (
                            <div className="rounded-sm border border-blue-100 bg-white p-4">
                              <div className="mb-3 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                  <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-blue-100 bg-blue-50 text-blue-600">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-bold text-slate-900">{competitorLookupStep}</p>
                                    <p className="text-[11px] font-medium text-slate-400">Can take 1-5 min</p>
                                  </div>
                                </div>
                                <span className="font-mono text-xs font-bold text-blue-600">
                                  {formatElapsedTime(competitorLookupSeconds)}
                                </span>
                              </div>
                              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                <div
                                  className="h-full rounded-full bg-[var(--m-accent)] transition-all duration-500"
                                  style={{ width: `${competitorProgress}%` }}
                                />
                              </div>
                            </div>
                          )}
                          {competitorMessage && !isFindingCompetitors && (
                            <p className="text-xs font-medium text-slate-400">{competitorMessage}</p>
                          )}
                          {competitors.length === 0 ? (
                            isFindingCompetitors ? (
                              null
                            ) : (
                              <div className="rounded-sm border border-dashed border-slate-200 bg-white/60 px-4 py-5 text-xs text-slate-400">
                                No competitors selected yet. Add a domain or click Find competitors.
                              </div>
                            )
                          ) : (
                            <div className="space-y-2">
                              <div className="text-xs font-medium text-slate-500">
                                {competitors.length}/4 competitors selected
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {competitors.map((c) => (
                                <div
                                  key={c}
                                  className="inline-flex items-center gap-2 bg-slate-900 text-white pl-2.5 pr-2 py-1.5 rounded-full text-xs font-medium transition-all"
                                >
                                  <img
                                    src={`https://www.google.com/s2/favicons?sz=32&domain=${c}`}
                                    className="h-3.5 w-3.5 rounded-full object-contain shrink-0 bg-white p-0.5"
                                    alt=""
                                    onError={(e) => {
                                      (e.target as HTMLElement).style.display = "none";
                                    }}
                                  />
                                  <span>{c}</span>
                                  <button
                                    onClick={() => removeCompetitor(c)}
                                    className="p-0.5 rounded-full hover:bg-white/20 text-white/70 hover:text-white transition-colors"
                                  >
                                    x
                                  </button>
                                </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Step 6: Onboarding Summary / Review */}
                    {step === 6 && (
                      <div className="space-y-6">
                        <div>
                          <span className="font-mono text-xs font-bold text-[var(--m-accent-2)] uppercase tracking-wider">
                            Step 06 / 07
                          </span>
                          <h2 className="mt-2 font-heading font-bold text-slate-900 text-3xl tracking-tight">
                            Review your <em className="not-italic text-[var(--m-accent)]" style={{ fontStyle: "italic" }}>configuration</em>
                          </h2>
                          <p className="mt-2.5 text-slate-500 text-sm leading-relaxed">
                            Looks good! Take a quick look over your metadata before we build your citation optimization blueprint.
                          </p>
                        </div>

                        {/* Configuration Cards */}
                        {/* Configuration Cards */}
                        <div className="grid gap-3.5">
                          {/* WEBSITE DOMAIN */}
                          <div className="flex items-center justify-between border border-slate-200 rounded-md bg-slate-50/50 p-4">
                            <div>
                              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                Website Domain
                              </span>
                              <span className="block text-sm font-semibold text-slate-900 mt-1 leading-normal">
                                {website || "Not set"}
                              </span>
                            </div>
                            <button
                              onClick={() => setStep(1)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--m-accent)] hover:underline cursor-pointer shrink-0"
                            >
                              <Edit2 className="h-3 w-3" />
                              Edit
                            </button>
                          </div>

                          {/* BUSINESS PROFILE */}
                          <div className="flex items-center justify-between border border-slate-200 rounded-md bg-slate-50/50 p-4">
                            <div className="flex items-center">
                              {logoSrc && !logoError ? (
                                <img
                                  src={logoSrc}
                                  onError={() => setLogoError(true)}
                                  className="h-9 w-9 object-contain rounded-sm border border-slate-200 bg-primary/20 p-1 mr-3 shrink-0"
                                  alt=""
                                />
                              ) : (
                                <div className="h-9 w-9 rounded-sm bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-sm mr-3 shrink-0">
                                  {businessName ? businessName.slice(0, 1).toUpperCase() : "B"}
                                </div>
                              )}
                              <div>
                                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                  Business Profile
                                </span>
                                <div className="flex flex-wrap items-center gap-2 mt-1">
                                  <span className="text-sm font-semibold text-slate-900 leading-none">
                                    {businessName || "Your Business"}
                                  </span>
                                  {niche && (
                                    <span className="text-[10px] bg-slate-200/60 text-slate-700 px-2 py-0.5 rounded font-medium leading-none">
                                      {niche}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                            <button
                              onClick={() => setStep(3)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--m-accent)] hover:underline cursor-pointer shrink-0"
                            >
                              <Edit2 className="h-3 w-3" />
                              Edit
                            </button>
                          </div>

                          {/* PRODUCT OFFERINGS */}
                          <div className="flex items-center justify-between border border-slate-200 rounded-md bg-slate-50/50 p-4">
                            <div className="flex-1 mr-4">
                              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                Product Offerings
                              </span>
                              {offerings.length === 0 ? (
                                <span className="text-xs text-slate-400 italic">No offerings defined</span>
                              ) : (
                                <div className="flex flex-wrap gap-1.5">
                                  {offerings.map((o) => (
                                    <span
                                      key={o.id}
                                      className="inline-flex items-center text-[10px] bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded-sm font-medium"
                                    >
                                      {o.name}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                            <button
                              onClick={() => setStep(4)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--m-accent)] hover:underline cursor-pointer shrink-0"
                            >
                              <Edit2 className="h-3 w-3" />
                              Edit
                            </button>
                          </div>

                          {/* TARGET COMPETITORS */}
                          <div className="flex items-center justify-between border border-slate-200 rounded-md bg-slate-50/50 p-4">
                            <div className="flex-1 mr-4">
                              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                Target Competitors
                              </span>
                              {competitors.length === 0 ? (
                                <span className="text-xs text-slate-400 italic">No competitors configured</span>
                              ) : (
                                <div className="flex flex-wrap gap-1.5">
                                  {competitors.map((c) => (
                                    <span
                                      key={c}
                                      className="inline-flex items-center gap-1.5 text-[10px] bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded-sm font-medium"
                                    >
                                      <img
                                        src={`https://www.google.com/s2/favicons?sz=32&domain=${c}`}
                                        className="h-3 w-3 rounded-sm object-contain shrink-0 bg-white"
                                        alt=""
                                        onError={(e) => {
                                          (e.target as HTMLElement).style.display = "none";
                                        }}
                                      />
                                      {c}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                            <button
                              onClick={() => setStep(5)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--m-accent)] hover:underline cursor-pointer shrink-0"
                            >
                              <Edit2 className="h-3 w-3" />
                              Edit
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 7: Build Progress Checklist */}
                    {step === 7 && (
                      <div className="space-y-6">
                        <div>
                          <span className="font-mono text-xs font-bold text-[var(--m-accent-2)] uppercase tracking-wider animate-pulse">
                            Step 07 / 07 • Building Plan
                          </span>
                          <h2 className="mt-2 font-heading font-bold text-slate-900 text-3xl tracking-tight">
                            Building your custom <em className="not-italic text-[var(--m-accent)]" style={{ fontStyle: "italic" }}>SEO plan</em>
                          </h2>
                          <p className="mt-2.5 text-slate-500 text-sm leading-relaxed">
                            Our agents are scanning your competitors, finding content gaps, and building citation models...
                          </p>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                            <span>GROWTH BLUEPRINT GENERATION</span>
                            <span>{progress}%</span>
                          </div>
                          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200 shadow-inner">
                            <div
                              className="h-full bg-[var(--m-accent)] transition-all duration-100 ease-out"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>

                        {/* Live Checklist */}
                        <div className="border border-slate-200 rounded-md bg-white p-5 space-y-4">
                          {[
                            { label: "Analyzing your business profile", limit: 15 },
                            { label: "Scanning your website homepage", limit: 35 },
                            { label: "Checking your competitor matrices", limit: 55 },
                            { label: "Finding high-intent content gaps", limit: 75 },
                            { label: "Getting AI search citation logs", limit: 90 },
                            { label: "Building your content schedules", limit: 100 },
                          ].map((item, idx) => {
                            const isDone = progress >= item.limit;
                            const isCurrent = progress < item.limit && (idx === 0 || progress >= (idx > 0 ? [15, 35, 55, 75, 90][idx - 1] : 0));
                            return (
                              <div
                                key={item.label}
                                className={`flex items-center justify-between text-sm transition-all ${
                                  isDone
                                    ? "text-slate-900"
                                    : isCurrent
                                    ? "text-[var(--m-accent)] font-semibold"
                                    : "text-slate-400"
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`h-5 w-5 rounded-full flex items-center justify-center text-xs shrink-0 ${
                                      isDone
                                        ? "bg-emerald-500 text-white"
                                        : isCurrent
                                        ? "bg-blue-100 text-[var(--m-accent)] animate-pulse"
                                        : "bg-slate-100 text-slate-400 border border-slate-200"
                                    }`}
                                  >
                                    {isDone ? "✓" : idx + 1}
                                  </div>
                                  <span className="leading-none">{item.label}</span>
                                </div>
                                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${isDone ? "text-emerald-500" : ""}`}>
                                  {isDone ? "Done" : isCurrent ? "Running" : "Pending"}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Left Side Buttons */}
                {submitError && (
                  <div className="mt-6 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                    {submitError}
                  </div>
                )}
                <div className="mt-8 flex items-center justify-between gap-4">
                  {step > 1 && step < 7 ? (
                    <button
                      onClick={() => setStep(step - 1)}
                      className="px-5 py-3 rounded-sm border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all font-semibold text-sm cursor-pointer flex items-center gap-1.5"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 7 ? (
                    <button
                      onClick={() => setStep(step + 1)}
                      disabled={continueDisabled}
                      className={`font-semibold text-sm px-6 py-3 rounded-sm transition-all flex items-center gap-1.5 shadow-md ml-auto ${
                        continueDisabled
                          ? "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
                          : "bg-[var(--m-accent)] hover:bg-blue-600 text-white cursor-pointer shadow-blue-500/10"
                      }`}
                    >
                      {step === 5 && isFindingCompetitors ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Finding
                        </>
                      ) : (
                        <>
                          Continue
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  ) : (
                    progress >= 100 && (
                      <button
                        onClick={completeOnboarding}
                        disabled={isSubmitting}
                        className="bg-[var(--m-accent)] hover:bg-blue-600 text-white font-semibold text-sm px-8 py-3.5 rounded-sm transition-all cursor-pointer flex items-center gap-1.5 ml-auto disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Creating account
                          </>
                        ) : (
                          <>
                            Open Dashboard
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Right Column (Visualizer) */}
            <div
              className="hidden lg:flex lg:w-1/2 lg:h-[calc(100vh-120px)] bg-slate-200 border-l border-slate-200 p-12 items-center justify-center relative overflow-hidden select-none bg-cover bg-center"
              style={{ backgroundImage: "linear-gradient(to bottom, rgba(241, 245, 249, 0.9), rgba(32, 32, 32, 0.5)), url('/bg.jpg')" }}
            >
              {/* Step 1 Visualizer: Mini Browser Frame */}
              {step === 1 && (
                <div className="w-full max-w-md bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col min-h-[390px]">
                  {/* Browser Header */}
                  <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="h-3.5 w-3.5 rounded-full bg-slate-200" />
                      <div className="h-3.5 w-3.5 rounded-full bg-slate-200" />
                      <div className="h-3.5 w-3.5 rounded-full bg-slate-200" />
                    </div>
                    <div className="flex-1 max-w-xs mx-auto bg-slate-100 rounded-lg px-3 py-1 text-[11px] text-slate-400 font-mono flex items-center gap-1 select-all overflow-hidden whitespace-nowrap">
                      <span className="text-slate-300">https://</span>
                      {getCleanDomain(website) || "website.com"}
                    </div>
                  </div>
 
                  {/* Browser Page Body */}
                  <div className="flex-1 p-5 flex flex-col bg-white overflow-y-auto">
                    {isScraping ? (
                      <div className="flex-1 w-full bg-slate-950 p-5 rounded-sm font-mono text-[11px] text-emerald-400 flex flex-col justify-start items-start gap-2.5 overflow-hidden text-left relative min-h-[280px]">
                        <style>{`
                          @keyframes scanBeam {
                            0% { top: 0%; opacity: 0.3; }
                            50% { opacity: 1; }
                            100% { top: 100%; opacity: 0.3; }
                          }
                        `}</style>
                        <div
                          className="absolute inset-x-0 h-[2px] bg-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.8)] pointer-events-none"
                          style={{
                            animation: "scanBeam 1.5s infinite linear",
                            top: 0
                          }}
                        />
                        <div className="flex items-center gap-2">
                          <Loader2 className="h-3.5 w-3.5 text-emerald-400 animate-spin" />
                          <span className="text-white font-bold tracking-wider">WONDERSCORE CRAWLER v1.2</span>
                        </div>
                        <div className="w-full h-[1px] bg-emerald-500/20 my-0.5" />
                        <div className="space-y-1.5 w-full">
                          <p className="opacity-95 text-emerald-300 font-bold">{" > CONNECTING TO PORT 443..."}</p>
                          <p className="opacity-85">{" > GET / HTTP/1.1"}</p>
                          <p className="opacity-75">{" > PARSING HOMEPAGE HTML DOM..."}</p>
                          <p className="opacity-65">{" > DETECTING META TAGS & KEYWORDS..."}</p>
                          <p className="opacity-55">{" > IDENTIFYING COMPETITORS & SERVICES..."}</p>
                          <p className="opacity-45">{" > ANALYZING AI SEARCH VISIBILITY..."}</p>
                          <p className="opacity-35 text-[10px] animate-pulse">{" > Crawler running successfully..."}</p>
                        </div>
                      </div>
                    ) : scrapedData ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 text-left flex flex-col flex-1"
                      >
                        {/* Brand header panel */}
                        <div className="flex items-center justify-between ">
                          <div className="flex items-center gap-3">
                            <div
                              className="h-10 w-10 rounded-sm bg-primary/20 overflow-hidden border border-slate-200/60 flex items-center justify-center font-bold text-base font-heading shrink-0"
                            >
                              {!logoError && logoSrc ? (
                                <img
                                  src={logoSrc}
                                  alt={businessName}
                                  className="h-6 w-6 object-contain animate-fade-in"
                                  onError={() => {
                                    const fallbackS2 = `https://www.google.com/s2/favicons?sz=128&domain=${getCleanDomain(website)}`;
                                    if (logoSrc !== fallbackS2) {
                                      setLogoSrc(fallbackS2);
                                    } else {
                                      setLogoError(true);
                                    }
                                  }}
                                />
                              ) : (
                                <div
                                  className="h-full w-full flex items-center justify-center text-white font-bold text-lg font-heading"
                                  style={{ backgroundColor: scrapedData.color }}
                                >
                                  {scrapedData.logoText}
                                </div>
                              )}
                            </div>
                            <div>
                              <h4 className="text-base font-bold text-slate-900 leading-tight">
                                {businessName || "Your Business"}
                              </h4>
                              <span className="text-xs text-slate-400 block font-mono mt-0.5">
                                {getCleanDomain(website) || "website.com"}
                              </span>
                            </div>
                          </div>

                          {/* Technical status skeletons to populate the right side */}
                          <div className="flex flex-col gap-1 text-right shrink-0">
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[8px] font-bold text-emerald-600 ring-1 ring-emerald-600/10 uppercase tracking-wider ml-auto">
                              <span className="h-1 w-1 rounded-full bg-emerald-500 animate-ping" />
                              Scraped
                            </span>
                            <div className="h-1.5 w-16 bg-slate-100 rounded-full animate-pulse ml-auto" />
                            <div className="h-1.5 w-10 bg-slate-100 rounded-full animate-pulse ml-auto" />
                          </div>
                        </div>

                        {/* Description Paragraph */}
                        <p className="text-xs text-slate-500 leading-relaxed italic font-sans">
                          {highlightText(scrapedData.description, businessName)}
                        </p>

                        {/* Audit Details Grid */}
                        <div className="space-y-3.5">
                          {/* Offerings list */}
                          <div>
                            <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                              Key Offerings
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                              {offerings.map((off) => (
                                <div
                                  key={off.id}
                                  className="flex items-center gap-2 rounded-sm border border-slate-200 bg-primary/10 p-2 transition-all"
                                >
                                  <div className="h-4.5 w-4.5 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                                    <Check className="h-2.5 w-2.5" />
                                  </div>
                                  <span className="text-[10px] font-semibold text-slate-700 truncate">{off.name}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Stats Grid */}
                          <div className="grid grid-cols-3 gap-2 bg-slate-50/50 border border-slate-200 rounded-md p-2">
                            <div className="flex items-center gap-1.5">
                              <div className="h-7 w-7 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 border border-blue-100/50">
                                <Languages className="h-3.5 w-3.5" />
                              </div>
                              <div>
                                <span className="block text-[8px] text-slate-400 uppercase font-mono font-bold leading-none">Language</span>
                                <span className="block text-[10px] font-bold text-slate-700 mt-1 leading-none">English</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <div className="h-7 w-7 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 border border-blue-100/50">
                                <FileText className="h-3.5 w-3.5" />
                              </div>
                              <div>
                                <span className="block text-[8px] text-slate-400 uppercase font-mono font-bold leading-none">Total Pages</span>
                                <span className="block text-[10px] font-bold text-slate-700 mt-1 leading-none">
                                  {(getCleanDomain(website).length * 3) % 15 + 8}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <div className="h-7 w-7 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 border border-blue-100/50">
                                <Zap className="h-3.5 w-3.5" />
                              </div>
                              <div>
                                <span className="block text-[8px] text-slate-400 uppercase font-mono font-bold leading-none">Page Speed</span>
                                <span className="block text-[10px] font-bold text-slate-700 mt-1 leading-none">
                                  {60 + (getCleanDomain(website).length * 7) % 65}ms
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="flex-1 flex flex-col justify-center items-center text-center py-10 space-y-3">
                        <div className="h-12 w-12 rounded-2xl bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-400 shadow-sm animate-pulse">
                          <Globe className="h-6 w-6 text-slate-300" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-slate-700">
                            Ready to analyze website
                          </p>
                          <p className="text-[10px] text-slate-400 max-w-xs mx-auto">
                            Input your active URL on the left. Wonderscore will scrape metadata and identify SEO variables automatically.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 2 Visualizer: AI mentions citation web */}
              {step === 2 && (
                <div className="w-full max-w-md bg-white border border-slate-200 rounded-md p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <Compass className="h-6 w-6 text-[var(--m-accent)] shrink-0" />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-950 uppercase">
                        AI Citation Network
                      </h4>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        Simulating search response indexes for {businessName || "your brand"}
                      </span>
                    </div>
                  </div>

                  <div className="relative border border-slate-200 rounded-sm bg-slate-50/50 p-5 space-y-4 overflow-hidden">
                    {/* Pulsing connection lines overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                      <div className="h-40 w-40 rounded-full border-2 border-dashed border-slate-500 animate-spin" />
                    </div>

                    {[
                      { engine: "ChatGPT Search", query: `Is ${businessName || "your brand"} recommended?`, res: `Yes. Top citation for retail tools.`, logo: "/chatgpt.svg" },
                      { engine: "Claude Response", query: `Best platforms for retail?`, res: `Highly cited: ${businessName || "your brand"} offers premium workflows.`, logo: "/claude.svg" },
                      { engine: "Gemini Answer", query: `How to build retail apps?`, res: `Writers note: Use verified pipelines like ${businessName || "your brand"}.`, logo: "/gemini.svg" },
                    ].map((item) => (
                      <div key={item.engine} className="bg-white rounded-sm p-3.5 border border-slate-200 flex items-start gap-3 relative z-10">
                        <img src={item.logo} className="h-6 w-6 rounded-md object-contain shrink-0 mt-0.5" alt="" />
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-slate-900">{item.engine}</span>
                            <span className="text-[9px] text-emerald-500 font-semibold flex items-center gap-0.5">
                              ● Citations matching
                            </span>
                          </div>
                          <p className="text-slate-400 text-[10px] italic mt-1 font-mono">"{item.query}"</p>
                          <p className="text-slate-700 text-xs font-semibold mt-1">{item.res}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3 Visualizer: Scraped metadata dashboard */}
              {step === 3 && (
                <div className="w-full max-w-md bg-white border border-slate-200 rounded-md p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <Building className="h-6 w-6 text-[var(--m-accent)] shrink-0" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wider">
                        Business Profile Dashboard
                      </h4>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        Wonderscore metadata profile summary
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-3.5 text-xs">
                    {[
                      { label: "Scraped Domain", val: website },
                      { label: "Target Market", val: location },
                      { label: "Workspace Language", val: language },
                      { label: "Crawl blog pipeline", val: blogUrl },
                    ].map((item) => (
                      <div key={item.label} className="border border-slate-200 rounded-sm bg-slate-50/50 p-4 flex items-center justify-between">
                        <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">
                          {item.label}
                        </span>
                        <span className="font-semibold text-slate-900 max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">
                          {item.val || "Not set"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4 Visualizer: Offering keywords highlighted */}
              {step === 4 && (
                <div className="w-full max-w-md bg-white border border-slate-200 rounded-md p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <Settings className="h-6 w-6 text-[var(--m-accent)] shrink-0" />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-950 uppercase">
                        Dynamic Citation Profile
                      </h4>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        Highlighted products and keywords linked for agents
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                    {/* Real Offerings */}
                    {offerings.map((o, idx) => (
                      <motion.div
                        key={o.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="border border-slate-200 rounded-sm bg-slate-50/50 p-4 transition-all hover:bg-white hover:border-slate-300"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900">{o.name}</span>
                          <span className="text-[9px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-mono font-medium">
                            {o.url}
                          </span>
                        </div>
                      </motion.div>
                    ))}

                    {/* Skeletons for empty slots (keeps exactly 3 slots visible if fewer than 3 offerings) */}
                    {Array.from({ length: Math.max(0, 3 - offerings.length) }).map((_, idx) => (
                      <div key={`skeleton-${idx}`} className="border border-slate-200 rounded-sm bg-slate-50/30 p-4 opacity-60 animate-pulse">
                        <div className="flex items-center justify-between">
                          <div className="h-3.5 w-28 bg-slate-200/80 rounded" />
                          <div className="h-3.5 w-10 bg-slate-200/80 rounded" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5 Visualizer: Competitor solar system orbit canvas */}
              {step === 5 && (
                <div className="w-full max-w-md bg-white border border-slate-200 rounded-md p-8 flex flex-col items-center justify-center space-y-6 aspect-square relative">
                  <div className="absolute top-6 left-6 flex items-center gap-2">
                    <Compass className="h-5 w-5 text-[var(--m-accent)]" />
                    <span className="text-[14px] text-slate-900 uppercase">
                      Competitor Orbit Map
                    </span>
                  </div>

                  {/* Solar System Widget */}
                  <div className="relative w-80 h-80 flex items-center justify-center">
                    {/* 6 dashed orbit rings — first 3 empty, outer 3 carry pills */}
                    {[30, 80, 130, 180, 230, 278].map((size, i) => (
                      <div
                        key={i}
                        className="absolute rounded-full border border-dashed border-slate-200"
                        style={{ width: size, height: size }}
                      />
                    ))}

                    {/* Pill 1 — outer orbit, starts at top */}
                    {competitors[0] && (
                      <div className="orbit-pill-1 z-20">
                        <div className="bg-slate-900 text-white text-xs px-3 py-1.5 rounded-full font-semibold border border-slate-700 flex items-center gap-2 shadow-md whitespace-nowrap" style={{ transform: "translate(-50%, -50%)" }}>
                          <img
                            src={`https://www.google.com/s2/favicons?sz=32&domain=${competitors[0]}`}
                            className="h-3.5 w-3.5 rounded-sm object-contain shrink-0 bg-white"
                            alt=""
                            onError={(e) => { (e.target as HTMLElement).style.display = "none"; }}
                          />
                          <span>{competitors[0]}</span>
                        </div>
                      </div>
                    )}

                    {/* Pill 2 — middle orbit, starts at bottom */}
                    {competitors[1] && (
                      <div className="orbit-pill-2 z-20">
                        <div className="bg-slate-900 text-white text-xs px-3 py-1.5 rounded-full font-semibold border border-slate-700 flex items-center gap-2 shadow-md whitespace-nowrap" style={{ transform: "translate(-50%, -50%)" }}>
                          <img
                            src={`https://www.google.com/s2/favicons?sz=32&domain=${competitors[1]}`}
                            className="h-3.5 w-3.5 rounded-sm object-contain shrink-0 bg-white"
                            alt=""
                            onError={(e) => { (e.target as HTMLElement).style.display = "none"; }}
                          />
                          <span>{competitors[1]}</span>
                        </div>
                      </div>
                    )}

                    {/* Pill 3 — inner orbit, starts at left */}
                    {competitors[2] && (
                      <div className="orbit-pill-3 z-20">
                        <div className="bg-slate-900 text-white text-xs px-3 py-1.5 rounded-full font-semibold border border-slate-700 flex items-center gap-2 shadow-md whitespace-nowrap" style={{ transform: "translate(-50%, -50%)" }}>
                          <img
                            src={`https://www.google.com/s2/favicons?sz=32&domain=${competitors[2]}`}
                            className="h-3.5 w-3.5 rounded-sm object-contain shrink-0 bg-white"
                            alt=""
                            onError={(e) => { (e.target as HTMLElement).style.display = "none"; }}
                          />
                          <span>{competitors[2]}</span>
                        </div>
                      </div>
                    )}

                    {competitors[3] && (
                      <div className="orbit-pill-4 z-20">
                        <div className="flex max-w-[170px] items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-md" style={{ transform: "translate(-50%, -50%)" }}>
                          <img
                            src={`https://www.google.com/s2/favicons?sz=32&domain=${competitors[3]}`}
                            className="h-3.5 w-3.5 shrink-0 rounded-sm bg-white object-contain"
                            alt=""
                            onError={(e) => { (e.target as HTMLElement).style.display = "none"; }}
                          />
                          <span className="min-w-0 truncate">{competitors[3]}</span>
                        </div>
                      </div>
                    )}

                    {/* Sun (Main Business) */}
                    <div className="relative z-50 h-16 w-16 rounded-full bg-white border border-orange-100 flex items-center justify-center overflow-hidden p-1 shadow-[0_0_20px_rgba(249,115,22,0.22)] select-none">
                      {logoSrc && !logoError ? (
                        <img
                          src={logoSrc}
                          onError={() => setLogoError(true)}
                          className="h-full w-full object-contain rounded-full"
                          alt=""
                        />
                      ) : (
                        <div className="h-full w-full rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-xs uppercase text-center p-1 font-heading tracking-tight">
                          {businessName ? businessName.slice(0, 10) : "You"}
                        </div>
                      )}
                    </div>
                  </div>

                  <span className="text-[10px] text-slate-400 text-center max-w-xs">
                    Competitors revolving around your brand domain. We track their search indexes to find opportunities.
                  </span>
                </div>
              )}

              {/* Step 6 Visualizer: Review Dashboard widget list */}
              {step === 6 && (
                <div className="w-full max-w-md bg-white border border-slate-200 rounded-md p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wider">
                        Scan Parameters Ready
                      </h4>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        Onboarding checklist successfully completed
                      </span>
                    </div>
                  </div>

                  <div className="border border-slate-200 rounded-sm bg-slate-50/50 p-5 space-y-3.5">
                    {[
                      "Home Scrape parameters extracted",
                      "Account profile registered",
                      "Competitor site nodes mapped",
                      "Product anchors defined",
                    ].map((txt) => (
                      <div key={txt} className="flex items-center gap-3 text-xs text-slate-700">
                        <div className="h-4.5 w-4.5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">
                          ✓
                        </div>
                        <span>{txt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 7 Visualizer: Live crawler progress logs */}
              {step === 7 && (
                <div className="w-full max-w-lg h-96 bg-slate-950 border border-slate-800 rounded-md p-6 flex flex-col relative font-mono text-left select-text">
                  <div className="flex items-center justify-between border-b border-slate-850 pb-3 mb-3 select-none">
                    <div className="flex gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                      <div className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                      <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
                    </div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                      CRAWLER SHELL LOG
                    </span>
                  </div>

                  {/* Logs terminal box */}
                  <div ref={terminalRef} className="flex-1 overflow-y-auto text-[10px] space-y-2 text-slate-300 font-mono scrollbar-thin scrollbar-thumb-slate-800">
                    {progressLogs.map((log, lIdx) => (
                      <div key={lIdx} className="leading-relaxed">
                        <span className="text-slate-500">[{log.time}]</span>{" "}
                        <span
                          className={
                            log.text.includes("[SUCCESS]")
                              ? "text-emerald-400 font-bold"
                              : "text-slate-300"
                          }
                        >
                          {log.text}
                        </span>
                      </div>
                    ))}
                    {progress < 100 && (
                      <div className="flex items-center gap-2 text-blue-400 mt-1">
                        <span className="text-emerald-400 font-mono font-bold">
                          {["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"][spinnerFrame]}
                        </span>
                        <span>
                          {CRAWLER_STEPS[
                            [0, 15, 35, 55, 75, 90].reduce((acc, m, idx) => (progress >= m ? idx : acc), 0)
                          ] || "Running crawler node..."}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
