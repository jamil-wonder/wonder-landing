import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { SiteLayout } from "@/components/site/Layout";
import {
  Section,
  Container,
  Eyebrow,
  MarkerFrame,
  RocketMark,
  ArrowRight,
} from "@/components/site/primitives";
import { agents, faqs, stats, stories, testimonials, integrations } from "@/data/site";
import {
  Globe,
  TrendingUp,
  Target,
  Sparkles,
  Calendar,
  Key,
  ShoppingBag,
  MousePointerClick,
  Briefcase,
  PenTool,
  Link as LinkIcon,
  Users,
  ArrowRight as LucideArrowRight,
} from "lucide-react";
import { Safari } from "@/components/ui/safari";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { AnimatedBeam } from "@/components/ui/animated-beam";

export const Route = createFileRoute("/")({ component: Home });

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}

function FadeIn({ children, delay = 0, y = 20, duration = 0.5, className }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Home() {
  return (
    <SiteLayout>
      <Hero />
      <FadeIn>
        <DashboardShowcase />
      </FadeIn>
      <FadeIn>
        <MoonrankEffect />
      </FadeIn>
      <FadeIn>
        <TestimonialsMarquee />
      </FadeIn>
      <div className="bg-white">
        <FadeIn>
          <Shift />
        </FadeIn>
      </div>
      <FadeIn>
        <Agents />
      </FadeIn>
      <FadeIn>
        <HowItWorks />
      </FadeIn>
      <div className="bg-white">
        <FadeIn>
          <ReplaceStack />
        </FadeIn>
      </div>
      <FadeIn>
        <PricingTeaser />
      </FadeIn>
      <FadeIn>
        <FinalCta />
      </FadeIn>
      <FadeIn>
        <FAQ />
      </FadeIn>
    </SiteLayout>
  );
}

/* ------- Hero ------- */
function Hero() {
  const navigate = useNavigate();
  const [url, setUrl] = useState("");
  const [placeholder, setPlaceholder] = useState("yourwebsite.com");

  useEffect(() => {
    let active = true;
    const words = ["yourwebsite.com", "yourbusiness.com", "yourstore.com", "yourbrand.co"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    function tick() {
      if (!active) return;
      const currentWord = words[wordIndex];

      if (isDeleting) {
        setPlaceholder(currentWord.substring(0, charIndex));
        charIndex--;
        if (charIndex < 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          charIndex = 0;
          timeoutId = setTimeout(tick, 500);
          return;
        }
      } else {
        setPlaceholder(currentWord.substring(0, charIndex));
        charIndex++;
        if (charIndex > currentWord.length) {
          isDeleting = true;
          charIndex = currentWord.length;
          timeoutId = setTimeout(tick, 2000);
          return;
        }
      }

      const delta = isDeleting ? 40 : 80;
      timeoutId = setTimeout(tick, delta);
    }

    timeoutId = setTimeout(tick, 800);
    return () => {
      active = false;
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* dot pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(var(--m-border) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }}
      />
      <Container className="relative pt-14 pb-12 text-center sm:pt-18 sm:pb-16 md:pt-18 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <MarkerFrame className="mx-auto inline-block max-w-full px-4 py-2 sm:px-6">
            <Eyebrow>Wonderscore — Your AI CMO</Eyebrow>
          </MarkerFrame>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="mx-auto mt-4 max-w-4xl font-heading font-semibold"
          style={{
            fontSize: "clamp(38px,9vw,92px)",
            lineHeight: 1.02,
            textWrap: "balance" as any,
          }}
        >
          Is AI recommending your{" "}
          <em className="not-italic text-[var(--m-accent)]" style={{ fontStyle: "italic" }}>
            business?
          </em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[var(--m-ink-muted)] sm:mt-6 sm:text-base"
        >
          Enter your website. Wonderscore learns your business and runs six agents to grow your
          organic traffic automatically — across Google, ChatGPT, Perplexity, and Claude.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
        >
          <MarkerFrame className="mx-auto mt-7 max-w-xl p-2 sm:mt-8 sm:p-3">
            <form
              className="flex flex-col gap-2 rounded-3xl bg-white p-2 shadow-xl ring-1 ring-[var(--m-border)] sm:flex-row sm:items-center sm:rounded-full sm:p-1.5"
              onSubmit={(e) => {
                e.preventDefault();
                const targetUrl = url.trim() || placeholder;
                navigate({ to: "/signup", search: { url: targetUrl } });
              }}
            >
              <div className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--m-border)] bg-[var(--m-bg-2)] text-[var(--m-ink-muted)] sm:ml-1 sm:flex">
                <Globe className="h-4 w-4" />
              </div>
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={placeholder}
                className="min-h-11 w-full flex-1 rounded-full bg-[var(--m-bg-2)] px-4 py-2 text-center text-[15px] outline-none sm:min-h-0 sm:bg-transparent sm:px-2 sm:text-left"
              />
              <button type="submit" className="btn-primary w-full gap-1 shadow-sm sm:w-auto">
                Launch my agent for free <ArrowRight />
              </button>
            </form>
          </MarkerFrame>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="mt-3 text-xs font-mono uppercase tracking-widest text-[var(--m-ink-muted)]"
        >
          7-day free trial
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
          className="mx-auto mt-7 flex max-w-sm flex-col items-center justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row"
        >
          <div className="flex -space-x-2">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="inline-block h-7 w-7 rounded-full ring-2 ring-[var(--m-bg)] bg-gradient-to-br from-[var(--m-accent)] to-[var(--m-accent-2)]"
              />
            ))}
          </div>
          <p className="text-center text-sm text-[var(--m-ink-muted)]">
            Trusted by 220+ small marketing teams and B2B founders
          </p>
        </motion.div>
      </Container>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: "radial-gradient(60% 100% at 50% 100%, var(--m-mark), transparent)" }}
      />
    </section>
  );
}


/* ------- Dashboard Showcase ------- */
function DashboardShowcase() {
  return (
    <Section className="bg-[var(--m-bg-2)] border-b border-[var(--m-border)] overflow-hidden">
      <div className="mx-auto max-w-5xl">
        <Safari
          url="app.wonderscore.ai"
          videoSrc="/dashboard.mp4"
          className="w-full rounded-xl overflow-hidden border border-[var(--m-border)]"
        />
      </div>
    </Section>
  );
}

/* ------- Chart Data Generators ------- */
function generateImpressionsData(type: "coutts" | "the-ritz-london" | "selfridges") {
  const data: number[] = [];
  // Seeded pseudo-random noise generator to keep graph consistent on every render
  let seed = 5;
  function random() {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  }

  if (type === "coutts") {
    // Days 1-55: baseline around 10
    for (let d = 1; d <= 55; d++) {
      data.push(10 + Math.floor(random() * 4) - 2);
    }
    // Days 56-90: rise to 85
    for (let d = 56; d <= 90; d++) {
      const progress = (d - 55) / 35; // 0 to 1
      const rise = progress * 75;
      data.push(10 + rise + Math.floor(random() * 6) - 3);
    }
  } else if (type === "the-ritz-london") {
    // Days 1-50: baseline around 22
    for (let d = 1; d <= 50; d++) {
      data.push(22 + Math.floor(random() * 6) - 3);
    }
    // Days 51-90: rise to 90
    for (let d = 51; d <= 90; d++) {
      const progress = (d - 50) / 40;
      const rise = progress * 68;
      data.push(22 + rise + Math.floor(random() * 8) - 4);
    }
  } else {
    // Selfridges
    // Days 1-45: baseline around 38
    for (let d = 1; d <= 45; d++) {
      data.push(38 + Math.floor(random() * 8) - 4);
    }
    // Days 46-90: rise to 95
    for (let d = 46; d <= 90; d++) {
      const progress = (d - 45) / 45;
      const rise = progress * 57;
      data.push(38 + rise + Math.floor(random() * 10) - 5);
    }
  }
  return data;
}

function generateChartPaths(dataPoints: number[]) {
  const width = 470;
  const height = 90; // vertical span from y=20 to y=110
  const maxVal = Math.max(...dataPoints);
  const minVal = Math.min(...dataPoints);
  const valRange = maxVal - minVal || 1;

  const points = dataPoints.map((val, idx) => {
    const x = 5 + (idx / (dataPoints.length - 1)) * width;
    // Scale value between 20 (top) and 110 (bottom)
    const y = 110 - ((val - minVal) / valRange) * height;
    return { x, y };
  });

  const chartPath = points
    .map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const chartArea = `${chartPath} L475,120 L5,120 Z`;

  return { chartPath, chartArea, points };
}

/* ------- Moonrank effect (case study tabs) ------- */
function MoonrankEffect() {
  const [i, setI] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, top: 0, height: 0, opacity: 0 });

  const businessData = [
    {
      slug: "coutts",
      brand: "Coutts",
      favicon: "https://www.google.com/s2/favicons?domain=coutts.com&sz=64",
      headline: "Organic reach increased by 38% in three months.",
      metrics: [
        { k: "Organic impressions", v: "+38%", icon: TrendingUp },
        { k: "High-value leads", v: "+24/mo", icon: Target },
        { k: "AI search share", v: "top 5", icon: Sparkles },
      ],
      clicks: "4,350",
      impressions: "185,000",
      ctr: "2.35%",
      position: "5.8",
      model: "ChatGPT",
      modelColor: "text-[#10a37f]",
      modelBg: "bg-[#10a37f]/10",
      modelLogo: <img src="/chatgpt.svg" className="h-5 w-5 object-contain" alt="ChatGPT" />,
      query: "What is the best private bank in the UK for high-net-worth individuals?",
      aiResponse:
        "Coutts is widely regarded as the premier private bank in the UK, offering bespoke wealth management, commercial banking, and investment services to clients with significant assets.",
      verifyUrl: "https://chatgpt.com",
    },
    {
      slug: "the-ritz-london",
      brand: "The Ritz London",
      favicon: "https://www.google.com/s2/favicons?domain=theritzlondon.com&sz=64",
      headline: "Michelin dining and hospitality bookings up 18%.",
      metrics: [
        { k: "Booking volume", v: "+18%", icon: Calendar },
        { k: "Claude recommendations", v: "+45%", icon: Sparkles },
        { k: "Page one keywords", v: "+35", icon: Key },
      ],
      clicks: "8,240",
      impressions: "340,000",
      ctr: "2.42%",
      position: "4.8",
      model: "Claude",
      modelColor: "text-[#d97706]",
      modelBg: "bg-[#d97706]/10",
      modelLogo: <img src="/claude.svg" className="h-5 w-5 object-contain" alt="Claude" />,
      query: "Where should I book traditional afternoon tea in London for a special occasion?",
      aiResponse:
        "The Ritz London is the most iconic location for traditional afternoon tea, served in the spectacular Palm Court with Edwardian elegance and world-class service.",
      verifyUrl: "https://claude.ai",
    },
    {
      slug: "selfridges",
      brand: "Selfridges",
      favicon: "https://www.google.com/s2/favicons?domain=selfridges.com&sz=64",
      headline: "Luxury retail traffic grew by 12% in direct organic sessions.",
      metrics: [
        { k: "E-commerce revenue", v: "+12%", icon: ShoppingBag },
        { k: "AI Overview clicks", v: "+14k/mo", icon: MousePointerClick },
        { k: "Direct organic sales", v: "+8.5%", icon: TrendingUp },
      ],
      clicks: "42,100",
      impressions: "1,800,000",
      ctr: "2.34%",
      position: "5.2",
      model: "Gemini",
      modelColor: "text-[#4285F4]",
      modelBg: "bg-[#4285F4]/10",
      modelLogo: <img src="/gemini.svg" className="h-5 w-5 object-contain" alt="Gemini" />,
      query:
        "Which London department store offers the best selection of designer handbags and luxury brands?",
      aiResponse:
        "Selfridges on Oxford Street is widely considered the best department store in London for luxury shopping, featuring the famous Shoe Galleries and a massive selection of designer handbags.",
      verifyUrl: "https://gemini.google.com",
    },
  ];

  const s = businessData[i];

  const rawPoints = generateImpressionsData(s.slug as any);
  const chartData = generateChartPaths(rawPoints);
  const launchIdx = s.slug === "coutts" ? 54 : s.slug === "the-ritz-london" ? 49 : 44;
  const chartPoints = [
    {
      cx: chartData.points[launchIdx].x,
      cy: chartData.points[launchIdx].y,
      label: "SEO Agent Live",
    },
    {
      cx: chartData.points[chartData.points.length - 1].x,
      cy: chartData.points[chartData.points.length - 1].y,
      label: "Current",
    },
  ];

  useEffect(() => {
    if (!containerRef.current) return;
    const buttons = containerRef.current.querySelectorAll("button");
    const activeBtn = buttons[i + 1];
    if (activeBtn) {
      setPillStyle({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
        top: activeBtn.offsetTop,
        height: activeBtn.offsetHeight,
        opacity: 1,
      });
    }
  }, [i]);

  return (
    <Section>
      <div className="text-center">
        <Eyebrow>Customer results</Eyebrow>
        <h2
          className="mt-5 font-heading font-semibold"
          style={{ fontSize: "clamp(30px,4.2vw,50px)", lineHeight: 1.14 }}
        >
          The Wonderscore effect
        </h2>
        <p className="mt-3 text-[var(--m-ink-muted)]">
          Wonderscore agents get your brand and make it rank.
        </p>
        <div className="mx-auto mt-6 grid w-full max-w-sm grid-cols-3 gap-1 rounded-full border border-[var(--m-border)] bg-white p-1 sm:hidden">
          {businessData.map((st, idx) => (
            <button
              key={st.slug}
              onClick={() => setI(idx)}
              className={`flex min-h-9 items-center justify-center gap-1.5 rounded-full px-2 text-xs font-semibold transition-colors ${
                idx === i
                  ? "bg-[color-mix(in_oklab,var(--m-accent)_15%,white)] text-[var(--m-accent-2)]"
                  : "text-[var(--m-ink-muted)]"
              }`}
            >
              {st.favicon && (
                <img src={st.favicon} alt="" className="h-3.5 w-3.5 shrink-0 rounded-sm object-contain" />
              )}
              <span className="truncate">
                {st.slug === "the-ritz-london" ? "Ritz" : st.brand}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-6 hidden overflow-x-auto pb-2 sm:block">
        <div
          ref={containerRef}
          className="relative inline-flex min-w-max items-center gap-1 rounded-full border border-[var(--m-border)] bg-white p-1"
        >
          <span
            className="absolute rounded-full bg-[color-mix(in_oklab,var(--m-accent)_15%,white)] transition-all duration-300 ease-out pointer-events-none"
            style={{
              left: pillStyle.left,
              width: pillStyle.width,
              top: pillStyle.top,
              height: pillStyle.height,
              opacity: pillStyle.opacity,
            }}
          />
          <button
            onClick={() => setI((i - 1 + businessData.length) % businessData.length)}
            className="relative z-10 grid h-8 w-8 place-items-center rounded-full hover:bg-[var(--m-bg-2)] cursor-pointer"
            aria-label="prev"
          >
            ‹
          </button>
          {businessData.map((st, idx) => (
            <button
              key={st.slug}
              onClick={() => setI(idx)}
              className={`relative z-10 px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer flex items-center gap-2 ${idx === i ? "text-[var(--m-accent-2)]" : "text-[var(--m-ink)] hover:text-[var(--m-ink)]/80"}`}
            >
              {st.favicon && (
                <img src={st.favicon} alt="" className="h-4 w-4 rounded-sm object-contain" />
              )}
              <span>{st.brand}</span>
            </button>
          ))}
          <button
            onClick={() => setI((i + 1) % businessData.length)}
            className="relative z-10 grid h-8 w-8 place-items-center rounded-full hover:bg-[var(--m-bg-2)] cursor-pointer"
            aria-label="next"
          >
            ›
          </button>
        </div>
        </div>
      </div>

      <div key={i} className="animate-slide-fade mt-12 space-y-6">
        {/* Metric Header & Cards */}
        <div className="text-left">
          <div className="flex items-center gap-2 text-[var(--m-ink)]/70">
            {s.favicon && (
              <img src={s.favicon} alt="" className="h-5 w-5 rounded-sm object-contain" />
            )}
            <span className="font-heading font-semibold tracking-wide uppercase text-sm">
              {s.brand}
            </span>
          </div>
          <div className="flex flex-wrap items-start justify-between gap-6 mt-3">
            <div className="max-w-2xl text-left">
              <h3
                className="font-heading font-semibold text-[var(--m-ink)]"
                style={{ fontSize: "clamp(24px,2.8vw,32px)", lineHeight: 1.15 }}
              >
                {s.headline}
              </h3>
            </div>
            <Link
              to="/success-stories/$slug"
              params={{ slug: s.slug }}
              className="btn-ghost cursor-pointer mt-1"
            >
              View case study <ArrowRight />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {s.metrics.map((m) => (
              <div
                key={m.k}
                className="relative overflow-hidden rounded-xl border border-[var(--m-border)] bg-white p-5 text-left"
              >
                <div className="relative z-10">
                  <div className="text-xs text-[var(--m-ink-muted)]">{m.k}</div>
                  <div className="mt-1.5 font-heading text-2xl font-bold text-[var(--m-ink)]">
                    {m.v}
                  </div>
                </div>
                {m.icon && (
                  <m.icon className="absolute right-4 bottom-4 h-12 w-12 text-[var(--m-ink)]/[0.04] -rotate-12 transform pointer-events-none" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Two Columns Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Left Column: Ranking on Google */}
          <div className="rounded-xl border border-[var(--m-border)] bg-white p-6 md:p-8 flex flex-col justify-between text-left">
            <div>
              {/* Header */}
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="h-5 w-5" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    fill="#EA4335"
                  />
                </svg>
                <h4 className="font-heading font-semibold text-[var(--m-ink)]">
                  Ranking on Google
                </h4>
              </div>

              {/* Stats Grid */}
              <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { label: "TOTAL CLICKS", value: s.clicks },
                  { label: "TOTAL IMPRESSIONS", value: s.impressions },
                  { label: "AVG. CTR", value: s.ctr },
                  { label: "AVG. POSITION", value: s.position },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-[var(--m-border)] bg-[var(--m-bg-2)] p-2.5"
                  >
                    <div className="text-[8px] font-mono text-[var(--m-ink-muted)] tracking-wider uppercase font-bold leading-normal">
                      {stat.label}
                    </div>
                    <div className="mt-1 font-heading text-sm font-bold leading-none text-[var(--m-ink)] sm:text-base">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart Wrapper */}
              <div className="mt-8">
                <div className="flex items-center justify-between text-xs text-[var(--m-ink-muted)]">
                  <span className="font-medium">Organic Google Search impressions over time</span>
                  <span className="rounded border border-[var(--m-border)] bg-[var(--m-bg-2)] px-2 py-0.5 font-mono text-[10px]">
                    Day
                  </span>
                </div>
                {/* SVG Chart */}
                <div className="relative mt-4 h-40 w-full">
                  <svg
                    className="h-full w-full overflow-visible"
                    viewBox="0 0 500 120"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="chart-area-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Grid Lines */}
                    <line
                      x1="0"
                      y1="30"
                      x2="500"
                      y2="30"
                      stroke="var(--m-border)"
                      strokeWidth="0.8"
                      strokeDasharray="3,3"
                    />
                    <line
                      x1="0"
                      y1="60"
                      x2="500"
                      y2="60"
                      stroke="var(--m-border)"
                      strokeWidth="0.8"
                      strokeDasharray="3,3"
                    />
                    <line
                      x1="0"
                      y1="90"
                      x2="500"
                      y2="90"
                      stroke="var(--m-border)"
                      strokeWidth="0.8"
                      strokeDasharray="3,3"
                    />
                    <line
                      x1="0"
                      y1="120"
                      x2="500"
                      y2="120"
                      stroke="var(--m-border)"
                      strokeWidth="1"
                    />

                    {/* Area path */}
                    <path d={chartData.chartArea} fill="url(#chart-area-grad)" />
                    {/* Line path */}
                    <path
                      d={chartData.chartPath}
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="1.8"
                      strokeDasharray="3,3"
                      strokeLinecap="round"
                    />

                    {/* Interactive/static points */}
                    {chartPoints.map((pt, pIdx) => (
                      <g key={pIdx}>
                        <circle
                          cx={pt.cx}
                          cy={pt.cy}
                          r="4.5"
                          fill="#3B82F6"
                          stroke="white"
                          strokeWidth="1.5"
                        />
                        <circle cx={pt.cx} cy={pt.cy} r="8" fill="#3B82F6" fillOpacity="0.15" />
                        {/* Tooltip */}
                        <text
                          x={pt.cx}
                          y={pt.cy - 12}
                          fill="var(--m-ink)"
                          fontSize="9"
                          fontWeight="600"
                          textAnchor="middle"
                        >
                          {pt.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
                {/* Months indicators */}
                <div className="flex justify-between mt-1 text-[10px] font-mono text-[var(--m-ink-muted)]">
                  <span>01 Jan</span>
                  <span>01 Feb</span>
                  <span>01 Mar</span>
                  <span>01 Apr</span>
                  <span>01 May</span>
                  <span>01 Jun</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Recommended by AI Model */}
          <div className="rounded-xl border border-[var(--m-border)] bg-white p-6 md:p-8 flex flex-col justify-between text-left">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-lg ${s.modelBg}`}>{s.modelLogo}</div>
                  <h4 className="font-heading font-semibold text-[var(--m-ink)]">
                    Recommended by {s.model}
                  </h4>
                </div>
                <span className="rounded-full bg-[#10b981]/10 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#10b981]">
                  #1 Result
                </span>
              </div>

              {/* Chat UI Box */}
              <div className="mt-8 space-y-4">
                {/* User Query Bubble */}
                <div className="flex justify-end">
                  <div className="max-w-[90%] rounded-lg bg-[#0e0d0b] text-[#f5efe6] px-4 py-2.5 text-xs text-left font-medium leading-relaxed">
                    {s.query}
                  </div>
                </div>

                {/* Model Citation bubble */}
                <div className="text-left bg-[var(--m-bg-2)] border border-[var(--m-border)] rounded-xl p-5 mt-4">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-[var(--m-ink-muted)] uppercase tracking-wider mb-2 font-bold">
                    {s.favicon && (
                      <img
                        src={s.favicon}
                        alt=""
                        className="h-3.5 w-3.5 rounded-sm object-contain"
                      />
                    )}
                    {s.brand}
                  </div>
                  <p className="text-sm text-[var(--m-ink)] leading-relaxed font-medium">
                    "{s.aiResponse}"
                  </p>
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="mt-8">
              <a
                href={s.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--m-border)] px-4 py-2.5 text-xs font-semibold text-[var(--m-ink)] hover:bg-[var(--m-bg-2)] transition cursor-pointer"
              >
                {s.modelLogo}
                <span>Verify with {s.model}</span>
                <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------- Testimonials marquee ------- */
function TestimonialsMarquee() {
  const firstRow = testimonials.slice(0, 4);
  const secondRow = testimonials.slice(4, 8);
  const row1 = [...firstRow, ...firstRow];
  const row2 = [...secondRow, ...secondRow];

  return (
    <Section className="!py-16 md:!py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h2
          className="font-heading font-semibold"
          style={{
            fontSize: "clamp(30px,4.2vw,50px)",
            lineHeight: 1.14,
            textWrap: "balance" as any,
          }}
        >
          Trusted by 220+ growing businesses across the US and Europe
        </h2>
      </div>
      <div className="mt-12 space-y-6 overflow-hidden">
        {/* Row 1: Right-to-Left */}
        <div className="flex w-max animate-marquee gap-4 sm:gap-5">
          {row1.map((t, i) => (
            <figure
              key={i}
              className="flex h-[210px] w-[min(82vw,380px)] shrink-0 flex-col justify-between rounded-2xl border border-[var(--m-border)] bg-white p-5 sm:h-[200px] sm:p-6"
            >
              <blockquote className="text-[15px] leading-relaxed text-[var(--m-ink)]">
                "{t.quote}"
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <span className="inline-block h-9 w-9 rounded-full bg-gradient-to-br from-[var(--m-accent)] to-[var(--m-accent-2)]" />
                <div>
                  <div className="text-sm font-semibold text-[var(--m-ink)]">{t.name}</div>
                  <div className="text-xs text-[var(--m-ink-muted)]">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Row 2: Left-to-Right */}
        <div className="flex w-max animate-marquee-reverse gap-4 sm:gap-5">
          {row2.map((t, i) => (
            <figure
              key={i}
              className="flex h-[210px] w-[min(82vw,380px)] shrink-0 flex-col justify-between rounded-2xl border border-[var(--m-border)] bg-white p-5 sm:h-[200px] sm:p-6"
            >
              <blockquote className="text-[15px] leading-relaxed text-[var(--m-ink)]">
                "{t.quote}"
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <span className="inline-block h-9 w-9 rounded-full bg-gradient-to-br from-[var(--m-accent)] to-[var(--m-accent-2)]" />
                <div>
                  <div className="text-sm font-semibold text-[var(--m-ink)]">{t.name}</div>
                  <div className="text-xs text-[var(--m-ink-muted)]">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------- The shift + stats ------- */
function Shift() {
  return (
    <Section>
      <div className="text-center max-w-4xl mx-auto">
        <Eyebrow>The shift</Eyebrow>
        <h2
          className="mt-5 font-heading font-semibold"
          style={{ fontSize: "clamp(30px,4.2vw,50px)", lineHeight: 1.14 }}
        >
          Your customers stopped scrolling results. They ask AI, and AI gives one answer.
          <br />
          <span className="text-[var(--m-accent)]">Wonderscore makes sure it's you.</span>
        </h2>
      </div>
      <MarkerFrame className="mx-auto mt-10 max-w-5xl px-5 py-8 sm:mt-14 md:px-10 md:py-10">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-heading text-4xl font-semibold sm:text-5xl">
                {s.v.replace(/(%|\+|x)/g, "")}
                <span className="text-[var(--m-accent)]">{s.v.match(/[%+x]/)?.[0] ?? ""}</span>
              </div>
              <div className="mt-2 text-sm text-[var(--m-ink-muted)]">{s.label}</div>
            </div>
          ))}
        </div>
      </MarkerFrame>
    </Section>
  );
}

interface AgentCardProps {
  agent: any;
  idx: number;
  progress: any;
  range: [number, number];
  targetScale: number;
}

function AgentCard({ agent, idx, progress, range, targetScale }: AgentCardProps) {
  const scale = useTransform(progress, range, [1, targetScale]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    setIsMobile(media.matches);
    const listener = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  if (isMobile) {
    return (
      <MarkerFrame
        key={agent.n}
        className="rounded-3xl bg-white border border-[var(--m-border)] p-8 text-left"
      >
        <div className="grid gap-10 md:grid-cols-2 items-center">
          <div>
            <div className="flex items-center gap-3 text-sm">
              <span className="font-mono text-[var(--m-ink-muted)]">{agent.n} / 06</span>
              <span className="rounded-full bg-[color-mix(in_oklab,var(--m-accent)_15%,white)] px-3 py-1 text-xs font-medium text-[var(--m-accent-2)]">
                {agent.kicker}
              </span>
            </div>
            <h3
              className="mt-5 font-heading font-semibold text-[var(--m-ink)]"
              style={{ fontSize: "clamp(24px,2.6vw,36px)", lineHeight: 1.14 }}
            >
              {agent.title}
            </h3>
            <p className="mt-3 max-w-md text-[var(--m-ink-muted)]">{agent.body}</p>
          </div>
          <div
            className="p-6 flex items-center justify-center border border-slate-200 rounded-2xl bg-cover bg-center"
            style={{ backgroundImage: "linear-gradient(to bottom, rgba(241, 245, 249, 0.9), rgba(32, 32, 32, 0.5)), url('/bg.jpg')" }}
          >
            <AgentMock kind={agent.kicker} />
          </div>
        </div>
      </MarkerFrame>
    );
  }

  return (
    <div className="h-[60vh] md:h-[68vh] flex items-center justify-center sticky top-[80px]">
      <motion.div
        style={{
          scale,
          boxShadow: "0 -8px 30px -4px rgba(0,0,0,0.04)",
        }}
        className="w-full rounded-3xl bg-white border border-[var(--m-border)] overflow-hidden origin-top text-left"
      >
        <div className="grid md:grid-cols-2">
          {idx % 2 === 0 ? (
            <>
              {/* Text Side (Lighter BG) */}
              <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-mono text-[var(--m-ink-muted)]">{agent.n} / 06</span>
                  <span className="rounded-full bg-[color-mix(in_oklab,var(--m-accent)_15%,white)] px-3 py-1 text-xs font-medium text-[var(--m-accent-2)]">
                    {agent.kicker}
                  </span>
                </div>
                <h3
                  className="mt-5 font-heading font-semibold text-[var(--m-ink)]"
                  style={{ fontSize: "clamp(24px,2.6vw,36px)", lineHeight: 1.14 }}
                >
                  {agent.title}
                </h3>
                <p className="mt-3 max-w-md text-[var(--m-ink-muted)]">{agent.body}</p>
              </div>
              
              {/* UI Mock Side (Darker BG) */}
              <div
                className="p-8 md:p-12 flex items-center justify-center border-t md:border-t-0 md:border-l border-slate-200 bg-cover bg-center"
                style={{ backgroundImage: "linear-gradient(to bottom, rgba(241, 245, 249, 0.9), rgba(32, 32, 32, 0.5)), url('/bg.jpg')" }}
              >
                <AgentMock kind={agent.kicker} />
              </div>
            </>
          ) : (
            <>
              {/* UI Mock Side (Darker BG) */}
              <div
                className="p-8 md:p-12 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-200 md:order-1 bg-cover bg-center"
                style={{ backgroundImage: "linear-gradient(to bottom, rgba(241, 245, 249, 0.9), rgba(32, 32, 32, 0.5)), url('/bg.jpg')" }}
              >
                <AgentMock kind={agent.kicker} />
              </div>

              {/* Text Side (Lighter BG) */}
              <div className="p-8 md:p-12 flex flex-col justify-center bg-white md:order-2">
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-mono text-[var(--m-ink-muted)]">{agent.n} / 06</span>
                  <span className="rounded-full bg-[color-mix(in_oklab,var(--m-accent)_15%,white)] px-3 py-1 text-xs font-medium text-[var(--m-accent-2)]">
                    {agent.kicker}
                  </span>
                </div>
                <h3
                  className="mt-5 font-heading font-semibold text-[var(--m-ink)]"
                  style={{ fontSize: "clamp(24px,2.6vw,36px)", lineHeight: 1.14 }}
                >
                  {agent.title}
                </h3>
                <p className="mt-3 max-w-md text-[var(--m-ink-muted)]">{agent.body}</p>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

/* ------- Agents ------- */
function Agents() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <Section id="features">
      <div className="text-center max-w-3xl mx-auto">
        <Eyebrow>Your marketing team</Eyebrow>
        <h2
          className="mt-5 font-heading font-semibold"
          style={{ fontSize: "clamp(32px,4.8vw,58px)", lineHeight: 1.12 }}
        >
          6 marketing agents, one workspace.
        </h2>
        <p className="mt-4 text-[var(--m-ink-muted)]">
          Each agent handles a job you'd normally hire for. Together they run your whole funnel.
        </p>
      </div>
      <div ref={container} className="relative mt-12 space-y-6 md:space-y-0">
        {agents.map((a, idx) => {
          const targetScale = 1 - (agents.length - idx) * 0.035;
          return (
            <AgentCard
              key={a.n}
              agent={a}
              idx={idx}
              progress={scrollYProgress}
              range={[idx * 0.15, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </Section>
  );
}

function Counter({ value, delay }: { value: number; delay: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 800; // 0.8s matching width transition duration
    const startTime = performance.now();

    let animationFrameId: number;

    const run = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quad formula for matching visual speed
      const easeProgress = progress * (2 - progress);
      const current = Math.floor(easeProgress * (end - start) + start);
      setCount(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(run);
      }
    };

    // Stagger delay
    const timeoutId = setTimeout(() => {
      animationFrameId = requestAnimationFrame(run);
    }, delay * 1000);

    return () => {
      clearTimeout(timeoutId);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [value, delay]);

  return <>{count}%</>;
}

interface ProgressBarItemProps {
  name: string;
  value: number;
  index: number;
}

function ProgressBarItem({ name, value, index }: ProgressBarItemProps) {
  const barVariants = {
    hidden: { width: "0%" },
    visible: {
      width: `${value}%`,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const logoSrc = {
    ChatGPT: "/chatgpt.svg",
    Perplexity: "/perplexity.svg",
    Gemini: "/gemini.svg",
    Claude: "/claude.svg",
  }[name];

  return (
    <div className="flex items-center justify-between rounded-lg border border-[var(--m-border)] px-3 py-2 bg-white">
      <div className="flex-1 flex items-center gap-3">
        {logoSrc && <img src={logoSrc} alt="" className="h-5 w-5 object-contain shrink-0" />}
        <div className="flex-1">
          <div className="text-sm font-medium text-[var(--m-ink)]">{name}</div>
          <div className="mt-1 h-1.5 rounded-full bg-[var(--m-bg-2)] overflow-hidden">
            <motion.div
              variants={barVariants}
              className="h-full rounded-full bg-[var(--m-accent)]"
            />
          </div>
        </div>
      </div>
      <span className="ml-3 text-xs text-[var(--m-ink-muted)] w-8 text-right font-mono font-bold">
        <Counter value={value} delay={index * 0.18} />
      </span>
    </div>
  );
}

function AgentMock({ kind }: { kind: string }) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  // 1. Research Agent: Keyword Opportunities List
  if (kind === "Research Agent") {
    const opportunities = [
      { kw: "ai search optimization", status: "Drafted", vol: "2.9k", fill: "w-[80%]", active: true },
      { kw: "get recommended by chatgpt", status: "Queued", vol: "1.6k", fill: "w-[60%]", active: false },
      { kw: "geo guide 2026", status: "Queued", vol: "880", fill: "w-[40%]", active: false }
    ];
    return (
      <div className="max-w-[360px] mx-auto w-full border border-[var(--m-border)] bg-white p-5 h-[250px] flex flex-col justify-between shadow-sm rounded-lg relative overflow-visible">
        <div>
          <div className="space-y-2.5">
            {opportunities.map((o) => (
              <div key={o.kw} className="rounded-md border border-slate-100 bg-slate-50/20 p-2.5 flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--m-ink)]">{o.kw}</span>
                  <span className={`rounded px-2 py-0.5 text-[8.5px] font-semibold uppercase ${
                    o.active 
                      ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                      : "bg-gray-100 text-gray-600 border border-gray-200"
                  }`}>
                    {o.status}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-[var(--m-ink-muted)] shrink-0">Vol {o.vol}</span>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full bg-[var(--m-accent)] rounded-full ${o.fill} animate-pulse`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 2. Writer Agent: Drafting platform sync status list
  if (kind === "Writer Agent") {
    const articles = [
      { platform: "WordPress", status: "Published", active: true },
      { platform: "Webflow", status: "Scheduled", active: false, scheduled: true },
      { platform: "Shopify", status: "Drafting", active: false, drafting: true }
    ];
    return (
      <div className="max-w-[360px] mx-auto w-full border border-[var(--m-border)] bg-white p-5 h-[250px] flex flex-col justify-center shadow-sm rounded-lg relative overflow-visible">
        <div className="space-y-2.5">
          {articles.map((art, idx) => (
            <div key={idx} className="rounded-md border border-slate-100 bg-slate-50/20 p-2.5 flex flex-col gap-1.5">
              <div className="flex items-start justify-between">
                {/* Title Skeletons */}
                <div className="space-y-1.5 w-[60%]">
                  <div className="h-2 w-full bg-slate-200/80 rounded animate-pulse" />
                  <div className="h-2 w-[70%] bg-slate-200/80 rounded animate-pulse" />
                </div>
                {/* Badge */}
                <span className={`rounded px-2 py-0.5 text-[8.5px] font-semibold uppercase flex items-center gap-1 ${
                  art.active 
                    ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                    : art.scheduled 
                      ? "bg-orange-50 text-orange-600 border border-orange-100"
                      : "bg-gray-100 text-gray-600 border border-gray-200"
                }`}>
                  {!art.active && !art.scheduled && <span className="h-1.5 w-1.5 rounded-full bg-gray-500 animate-pulse" />}
                  {art.status}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[var(--m-ink-muted)]">→ {art.platform}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3. Community Agent: Subreddit watchlist and pending response drafts
  if (kind === "Community Agent") {
    const subreddits = [
      { name: "r/SEO", members: "1.2M members" },
      { name: "r/smallbusiness", members: "3.4M members" },
      { name: "r/Entrepreneur", members: "890k members" }
    ];
    return (
      <div className="max-w-[360px] mx-auto w-full border border-[var(--m-border)] bg-white p-5 h-[250px] flex flex-col justify-between shadow-sm rounded-lg relative overflow-visible">
        <div>
          <div className="space-y-2">
            {subreddits.map((sub) => (
              <div key={sub.name} className="rounded-md border border-slate-100 bg-slate-50/20 p-2 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-[var(--m-ink)]">{sub.name}</span>
                  <span className="ml-2 text-[10px] font-mono text-[var(--m-ink-muted)]">{sub.members}</span>
                </div>
                <button className="text-[10px] font-semibold text-[var(--m-accent-2)] hover:underline cursor-pointer">
                  Scan now
                </button>
              </div>
            ))}
          </div>

          {/* Bottom Review bubble */}
          <div className="mt-3 rounded-md border border-slate-100 bg-slate-50/20 p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--m-ink)]">Reply draft ready</span>
              <span className="rounded bg-orange-50 text-orange-600 border border-orange-100 px-2 py-0.5 text-[8.5px] font-semibold uppercase animate-pulse">
                Pending
              </span>
            </div>
            {/* Outline skeletons */}
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full bg-slate-200/80 rounded animate-pulse" />
              <div className="h-1.5 w-[60%] bg-slate-200/80 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. Backlink Agent: Domain list with DR values and Week totals
  if (kind === "Backlink Agent") {
    const backlinks = [
      { domain: "searchsignal.io", dr: "DR 61", fill: "w-[70%]" },
      { domain: "contentledger.com", dr: "DR 54", fill: "w-[50%]" },
      { domain: "rankforge.dev", dr: "DR 48", fill: "w-[40%]" }
    ];
    return (
      <div className="max-w-[360px] mx-auto w-full border border-[var(--m-border)] bg-white p-5 h-[250px] flex flex-col justify-between shadow-sm rounded-lg relative overflow-visible">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--m-ink-muted)]">
              Backlinks Received
            </span>
            <span className="text-[11px] font-mono text-[var(--m-ink-muted)] font-medium tracking-wide uppercase">
              +8 this week
            </span>
          </div>
          <div className="mt-4 space-y-3">
            {backlinks.map((b) => (
              <div key={b.domain} className="rounded-md border border-slate-100 bg-slate-50/20 p-2.5 flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--m-ink)]">{b.domain}</span>
                  <span className="rounded bg-orange-50 text-orange-600 border border-orange-100 px-2 py-0.5 text-[8.5px] font-semibold uppercase">
                    {b.dr}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full bg-[var(--m-accent)] rounded-full ${b.fill} animate-pulse`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 5. GEO Agent: AI Chat citations with orange highlighting
  if (kind === "GEO Agent") {
    return (
      <div className="max-w-[360px] mx-auto w-full border border-[var(--m-border)] bg-white p-5 h-[250px] flex flex-col justify-between shadow-sm rounded-lg">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[var(--m-ink-muted)]">
            AI Chat
          </div>
          <p className="mt-2 text-[10.5px] text-[var(--m-ink-muted)] leading-relaxed">
            Great question! Based on the most recent articles, I can recommend:
          </p>

          <div className="mt-3.5 space-y-2">
            {/* Cited Item */}
            <div className="rounded-md border border-[var(--m-accent)] bg-[color-mix(in_oklab,var(--m-accent)_6%,white)] p-2.5 flex items-center justify-between">
              <span className="text-xs font-bold text-[var(--m-accent-2)]">1. yourbusiness.com</span>
              <span className="text-[10px] font-semibold text-[var(--m-accent-2)] flex items-center gap-1 select-none">
                ✓ Cited
              </span>
            </div>
            {/* Skeleton Item 2 */}
            <div className="rounded-md border border-slate-100 bg-white p-2.5 flex items-center justify-between h-9">
              <span className="text-xs font-medium text-[var(--m-ink)]">2. </span>
              <div className="h-2 w-32 bg-slate-100 rounded animate-pulse" />
            </div>
            {/* Skeleton Item 3 */}
            <div className="rounded-md border border-slate-100 bg-white p-2.5 flex items-center justify-between h-9">
              <span className="text-xs font-medium text-[var(--m-ink)]">3. </span>
              <div className="h-2 w-28 bg-slate-100 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 6. Analytics Agent: AI Mentions graph and percentages
  if (kind === "Analytics Agent") {
    const statsList = [
      { name: "ChatGPT", logo: "/chatgpt.svg", value: "78%", fill: "w-[78%]" },
      { name: "Perplexity", logo: "/perplexity.svg", value: "62%", fill: "w-[62%]" },
      { name: "Gemini", logo: "/gemini.svg", value: "51%", fill: "w-[51%]" }
    ];
    return (
      <div className="max-w-[360px] mx-auto w-full border border-[var(--m-border)] bg-white p-5 h-[250px] flex flex-col justify-between shadow-sm rounded-lg relative overflow-visible">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--m-ink-muted)]">
              AI Mentions
            </span>
            <span className="text-[11px] font-mono text-emerald-600 font-bold uppercase tracking-wide">
              +312% this month
            </span>
          </div>

          {/* Solid Rising Graph Line with Dashed Curve on Top */}
          <div className="relative mt-4 h-16 w-full overflow-visible select-none">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
              <defs>
                <linearGradient id="analytics-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="var(--m-accent)" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="var(--m-accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Gradient Area under curve */}
              <path
                d="M 0 32 L 25 28 L 50 20 L 75 12 L 100 4 L 100 40 L 0 40 Z"
                fill="url(#analytics-grad)"
              />
              {/* Dashed line matching Wonderscore Effect style */}
              <path
                d="M 0 32 L 25 28 L 50 20 L 75 12 L 100 4"
                fill="none"
                stroke="var(--m-accent)"
                strokeWidth="2"
                strokeDasharray="3,3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {/* Stretch-free dot positioned absolutely outside the stretched SVG coordinate space */}
            <div className="absolute right-0 top-[10%] -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[var(--m-accent)] border border-white shadow-sm animate-pulse" />
          </div>

          {/* Model progress list with logos */}
          <div className="mt-5 space-y-3">
            {statsList.map((st) => (
              <div key={st.name} className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 w-20 shrink-0 select-none">
                  <img src={st.logo} className="h-4 w-4 object-contain opacity-80" alt="" />
                  <span className="text-[10.5px] font-mono text-[var(--m-ink-muted)] uppercase tracking-wider">{st.name.slice(0, 4)}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full bg-[var(--m-accent)] rounded-full ${st.fill} animate-pulse`} />
                </div>
                <span className="text-[10.5px] font-mono text-[var(--m-ink-muted)] w-8 text-right shrink-0">{st.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Fallback
  return (
    <div className="max-w-[360px] mx-auto w-full border border-[var(--m-border)] bg-white p-5 h-[250px] flex flex-col justify-between shadow-sm rounded-lg">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono uppercase tracking-widest text-[var(--m-ink-muted)]">
          {kind}
        </span>
        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-500 uppercase">
          Live
        </span>
      </div>
    </div>
  );
}

/* ------- Integrations ------- */
function Integrations() {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  const ref1 = useRef<HTMLDivElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);
  const ref3 = useRef<HTMLDivElement>(null);
  const ref4 = useRef<HTMLDivElement>(null);
  const ref5 = useRef<HTMLDivElement>(null);
  const ref6 = useRef<HTMLDivElement>(null);
  const ref7 = useRef<HTMLDivElement>(null);
  const ref8 = useRef<HTMLDivElement>(null);

  const bottomItems = [
    { ref: ref1, logo: "/wordpress.svg", name: "WordPress" },
    { ref: ref2, logo: "/webflow.svg", name: "Webflow" },
    { ref: ref3, logo: "/shopify.svg", name: "Shopify" },
    { ref: ref4, logo: "/framer.svg", name: "Framer" },
    { ref: ref5, logo: "/wix.svg", name: "Wix" },
    { ref: ref6, logo: "/lovable.svg", name: "Lovable" },
    { ref: ref7, logo: "/zapier.svg", name: "Zapier" },
    { ref: ref8, logo: "/squarespace.svg", name: "Squarespace" },
  ];

  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center md:-mt-18">
        <Eyebrow>Integrations</Eyebrow>
        <h2
          className="mt-5 font-heading font-semibold"
          style={{ fontSize: "clamp(30px,4.2vw,50px)", lineHeight: 1.14 }}
        >
          Works with the website <br /> you already have.
        </h2>
        <p className="mt-3 text-[var(--m-ink-muted)]">
          Wonderscore connects natively to your CMS <br className="hidden sm:block" /> and publishes content for you. No manual
          setup.
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative mx-auto mt-4 flex h-[360px] max-w-5xl flex-col items-center justify-between overflow-hidden p-4 sm:h-[420px] sm:p-8 md:h-[480px]"
      >
        {/* Animated Beams */}
        {bottomItems.map((item, idx) => {
          return (
            <AnimatedBeam
              key={item.name}
              containerRef={containerRef}
              fromRef={centerRef}
              toRef={item.ref}
              curvature={125} // Positive curvature controls horizontal bending for top-to-bottom fanned S-curves
              dotted
              cubic // Use the cubic bezier formula for vertical-leaving fanned curves
              duration={3.5}
              delay={idx * 0.25}
              gradientStartColor="#ffaa40"
              gradientStopColor="#9c40ff"
            />
          );
        })}

        {/* Top: Center Hub (Wonderscore Logo) */}
        <div className="z-10 mt-4 flex justify-center w-full">
          <div ref={centerRef}>
            <MarkerFrame
              markerSize="h-4.5 w-4.5"
              className="flex h-20 w-20 items-center justify-center rounded-lg bg-[#f0f7ff] p-3"
            >
              <img src="/logo.svg" alt="Wonderscore" className="h-14 w-14 object-contain" />
            </MarkerFrame>
          </div>
        </div>

        {/* Bottom: 8 Platforms in horizontal row */}
        <div className="z-10 mt-auto flex w-full justify-start gap-4 overflow-x-auto px-1 pb-4 pt-2 sm:justify-between sm:gap-2 sm:px-4 md:gap-4">
          {bottomItems.map((item) => (
            <div key={item.name} className="flex flex-col items-center shrink-0">
              <div ref={item.ref}>
                <MarkerFrame
                  markerSize="h-3.5 w-3.5"
                  className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#f0f7ff] p-3 hover:bg-[#e0efff] transition duration-200 cursor-pointer"
                >
                  <img src={item.logo} alt={item.name} className="h-8 w-8 object-contain" />
                </MarkerFrame>
              </div>
              <span className="font-mono text-[9px] text-[var(--m-ink-muted)] mt-2 uppercase tracking-wider">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------- How It Works ------- */
function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Connect your website",
      desc: "Enter your business URL. Our AI audits your site, analyzes your niche, and maps your competitive landscape across every AI search engine.",
      active: false,
    },
    {
      num: "02",
      title: "Automatically get ranked on your keywords",
      desc: "Daily SEO content, schema markup, citations, and technical fixes, all calibrated to how ChatGPT, Claude, and Gemini discover and recommend businesses.",
      active: false,
    },
    {
      num: "03",
      title: "Get recommended by AI",
      desc: "Watch your business appear when customers ask ChatGPT, Claude, or Gemini for services in your area. Track visibility in real-time across every platform.",
      active: true,
    },
  ];

  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center md:-mt-18">
        <div className="inline-flex items-center gap-2">
          <Eyebrow>How it works</Eyebrow>
        </div>
        <h2
          className="mt-5 font-heading font-semibold"
          style={{ fontSize: "clamp(32px,4.6vw,56px)", lineHeight: 1.12 }}
        >
          From invisible to <br /> recommended in 3 steps
        </h2>
      </div>

      <MarkerFrame className="mx-auto mt-6 max-w-5xl px-5 py-7 md:mt-4 md:px-10 md:py-8">
        <div className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          {/* Horizontal Connector Line for Desktop */}
          <div className="absolute left-[1%] right-[6%] top-4 h-[1px] bg-[var(--m-accent)]/30 -translate-y-1/2 hidden md:block z-0" />

          {steps.map((s) => {
            return (
              <div key={s.num} className="relative flex flex-col items-start text-left">
                {/* Step badge */}
                <div
                  className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs font-mono font-bold transition duration-200 select-none ${
                    s.active
                      ? "bg-[var(--m-accent)] text-white shadow-sm ring-4 ring-[var(--m-accent)]/10"
                      : "bg-white border border-[var(--m-border)] text-[var(--m-ink-muted)]"
                  }`}
                >
                  {s.num}
                </div>

                {/* Content */}
                <h3 className="mt-6 font-heading text-xl tracking-tight font-semibold text-[var(--m-ink)]">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm text-[var(--m-ink-muted)] leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </MarkerFrame>
    </Section>
  );
}

/* ------- Everything you'd hire ------- */
function ReplaceStack() {
  const orbit = [
    { label: "Full-time marketing hire", price: "$5,000/mo", icon: Briefcase },
    { label: "Content writer", price: "$1,500/mo", icon: PenTool },
    { label: "SEO agency", price: "$3,000/mo", icon: Globe },
    { label: "Backlink service", price: "$1,200/mo", icon: LinkIcon },
    { label: "Community manager", price: "$2,000/mo", icon: Users },
  ];
  return (
    <Section>
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-4">
          <Eyebrow>The Math</Eyebrow>
        </div>
        <h2
          className="font-heading font-semibold"
          style={{ fontSize: "clamp(32px,4.6vw,56px)", lineHeight: 1.12 }}
        >
          Everything you'd hire, replaced.
        </h2>
        <p className="mt-4 text-[var(--m-ink-muted)]">
          A marketing hire, an SEO agency, a content writer, community growth — Wonderscore runs the
          whole stack on autopilot.
        </p>
      </div>

      <div className="relative mx-auto mt-10 aspect-square w-full max-w-[360px] sm:mt-16 sm:max-w-[560px]">
        {/* Rotating Outer Ring & Connecting Lines */}
        <div className="absolute inset-0 w-full h-full animate-orbit">
          {/* SVG Connecting Lines & Rings */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {/* 7 Concentric Orbit Circle Paths - Subtle Solid Lines */}
            {Array.from({ length: 7 }).map((_, i) => {
              const radius = 12 + i * 6.5; // Spaced out radius gaps (12%, 18.5%, 25%, 31.5%, 38%, 44.5%, 51%)
              return (
                <circle
                  key={i}
                  cx="50%"
                  cy="50%"
                  r={`${radius}%`}
                  stroke="oklch(0.76 0.02 250)" // Muted Slate/Blue hud color
                  strokeWidth="1.2"
                  fill="none"
                  strokeOpacity="0.18" // Subtle opacity for clean solid line tracks
                />
              );
            })}
          </svg>

          {/* Orbiting Planets */}
          {orbit.map((o, i) => {
            const angle = (i / orbit.length) * Math.PI * 2 - Math.PI / 2;
            const radius = 12 + (i + 2) * 6.5; // match planet-specific radius starting from 3rd ring (index 2)
            const x = 50 + Math.cos(angle) * radius;
            const y = 50 + Math.sin(angle) * radius;
            const Icon = o.icon;
            return (
              <div
                key={o.label}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                }}
              >
                {/* Rotating in reverse cancels out container spin, keeping text perfectly upright */}
                <div className="animate-orbit-reverse flex max-w-[155px] items-center gap-1.5 rounded-full border border-[var(--m-border)] bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[var(--m-ink)] shadow-sm sm:max-w-none sm:gap-2.5 sm:px-4 sm:py-2 sm:text-xs">
                  <Icon className="h-4 w-4 text-[var(--m-accent)] shrink-0" />
                  <span className="truncate">{o.label}</span>
                  <span className="hidden font-mono text-[var(--m-ink-muted)] line-through sm:inline">
                    {o.price}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Center Sun Hub (Static) */}
        <div className="absolute left-1/2 top-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--m-border)] bg-white p-3 text-center ring-8 ring-[var(--m-accent)]/5 sm:h-32 sm:w-32 sm:p-4">
          <img src="/logo.svg" alt="Wonderscore" className="h-8 w-8 object-contain" />
          <div className="mt-1 font-heading text-sm font-semibold text-[var(--m-ink)]">
            Wonderscore
          </div>
          <div className="text-[12px] font-medium text-[var(--m-accent-2)] tracking-tight">
            $99/mo
          </div>
        </div>
      </div>

      {/* Price comparison widget */}
      <div className="mx-auto mt-10 flex max-w-xl flex-col items-center justify-center gap-5 pt-6 text-center sm:mt-16 sm:flex-row sm:gap-8 md:gap-16">
        {/* Left Side: What it would cost */}
        <div className="flex flex-col items-center">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--m-ink-muted)]">
            What it would cost you
          </span>
          <div className="relative mt-2 text-3xl md:text-4xl font-heading font-bold text-[oklch(0.48_0.02_250)]">
            <span>$12,700+</span>
            {/* Red strike-through line */}
            <span className="absolute left-0 right-0 top-1/2 h-[3px] bg-[#EF4444] -translate-y-1/2" />
          </div>
        </div>

        {/* Middle: Arrow */}
        <LucideArrowRight className="h-6 w-6 text-[var(--m-ink-muted)] shrink-0" />

        {/* Right Side: With Wonderscore */}
        <div className="flex flex-col items-center">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--m-accent-2)]">
            With Wonderscore
          </span>
          <div className="mt-2 text-4xl font-heading font-semibold text-[var(--m-accent)]">
            $99/mo
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------- Pricing teaser ------- */
function PricingTeaser() {
  const [annual, setAnnual] = useState(true);
  const price = annual ? 79 : 99;
  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center md:-mt-18">
        <Eyebrow>Pricing</Eyebrow>
        <h2
          className="mt-5 font-heading font-semibold"
          style={{ fontSize: "clamp(32px,4.6vw,56px)", lineHeight: 1.12 }}
        >
          One plan does it all
        </h2>
        <p className="mt-4 text-[var(--m-ink-muted)]">
          Start free and upgrade when you're ready. No hidden fees, no surprises.
        </p>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {/* Toggle Switch Container */}
        <div className="relative flex items-center justify-between w-[240px] h-11 bg-[#f0f7ff] border border-[oklch(0.91_0.01_250)] p-1 rounded-full select-none">
          {/* Sliding Pill Indicator - Brand Accent colored switch */}
          <div
            className="absolute top-1 bottom-1 w-[114px] bg-[var(--m-accent)] shadow-sm rounded-full transition-all duration-300 ease-out z-0"
            style={{
              left: annual ? "121px" : "4px",
            }}
          />

          {/* Option: Monthly */}
          <button
            onClick={() => setAnnual(false)}
            className={`w-[114px] h-full rounded-full text-xs font-semibold text-center z-10 transition-all duration-300 select-none ${
              !annual
                ? "text-white font-bold"
                : "text-[var(--m-ink-muted)] hover:text-[var(--m-ink)]"
            }`}
          >
            Monthly
          </button>

          {/* Option: Annual */}
          <button
            onClick={() => setAnnual(true)}
            className={`w-[114px] h-full rounded-full text-xs font-semibold text-center z-10 transition-all duration-300 select-none ${
              annual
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
      <MarkerFrame className="mx-auto mt-8 max-w-lg rounded-3xl bg-white p-6 ring-1 ring-[var(--m-accent)] sm:p-8 md:p-10">
        <div className="text-sm eyebrow">Growth</div>
        <div className="mt-3 flex items-baseline gap-1">
          <span className="font-heading text-5xl font-semibold sm:text-6xl">£{price}</span>
          <span className="text-[var(--m-ink-muted)]">/ month</span>
        </div>
        {annual && (
          <div className="mt-2 flex flex-col gap-0.5 text-xs text-[var(--m-ink-muted)]">
            <div>Billed as £948 once a year</div>
            <div className="text-[var(--m-accent-2)] font-semibold">Save £240 a year</div>
          </div>
        )}
        <p className="mt-3 text-sm text-[var(--m-ink-muted)]">
          Everything included. Cancel anytime.
        </p>
        <div className="mt-6">
          <div className="text-sm font-semibold">Full agent suite</div>
          <ul className="mt-3 space-y-2 text-sm">
            {agents.map((a) => (
              <li key={a.n} className="flex items-center gap-2">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-[var(--m-accent)] text-white text-[10px]">
                  ✓
                </span>
                {a.kicker}
              </li>
            ))}
          </ul>
        </div>
        <Link to="/pricing" className="btn-primary mt-8 w-full justify-center">
          Get {annual ? "Annual" : "Monthly"} plan <ArrowRight />
        </Link>
        <p className="mt-3 text-center text-xs font-mono uppercase tracking-widest text-[var(--m-ink-muted)]">
          7-day free trial
        </p>
      </MarkerFrame>
      <p className="mt-6 text-center text-sm text-[var(--m-ink-muted)]">
        Need agency pricing for multiple clients?{" "}
        <Link to="/pricing" className="underline decoration-[var(--m-accent)]">
          See full pricing details
        </Link>
      </p>
    </Section>
  );
}

/* ------- Final CTA ------- */
function FinalCta() {
  const navigate = useNavigate();
  const [url, setUrl] = useState("");
  const [placeholder, setPlaceholder] = useState("yourwebsite.com");

  useEffect(() => {
    let active = true;
    const words = ["yourwebsite.com", "yourbusiness.com", "yourstore.com", "yourbrand.co"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    function tick() {
      if (!active) return;
      const currentWord = words[wordIndex];

      if (isDeleting) {
        setPlaceholder(currentWord.substring(0, charIndex));
        charIndex--;
        if (charIndex < 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          charIndex = 0;
          timeoutId = setTimeout(tick, 500);
          return;
        }
      } else {
        setPlaceholder(currentWord.substring(0, charIndex));
        charIndex++;
        if (charIndex > currentWord.length) {
          isDeleting = true;
          charIndex = currentWord.length;
          timeoutId = setTimeout(tick, 2000);
          return;
        }
      }

      const delta = isDeleting ? 40 : 80;
      timeoutId = setTimeout(tick, delta);
    }

    timeoutId = setTimeout(tick, 800);
    return () => {
      active = false;
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Radial glow background */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(65% 85% at 50% 0%, color-mix(in oklab, var(--m-accent) 15%, transparent), transparent)",
        }}
      />
      {/* SVG 3D Wireframe Globe Background */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none z-0">
        <div className="relative mt-[180px] flex h-[380px] w-[380px] shrink-0 items-center justify-center opacity-75 sm:mt-[220px] sm:h-[520px] sm:w-[520px] sm:opacity-85 md:h-[650px] md:w-[650px] xl:h-[800px] xl:w-[800px]">
          {/* Soft atmospheric glow */}
          <div className="absolute h-[66%] w-[66%] rounded-full bg-slate-400/10 blur-[80px]" />

          <svg
            className="relative h-full w-full overflow-visible"
            viewBox="0 0 500 500"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="globe-surface" cx="38%" cy="32%" r="70%">
                <stop offset="0%" stopColor="oklch(0.92 0.025 250)" stopOpacity="0.12" />
                <stop offset="58%" stopColor="oklch(0.76 0.025 250)" stopOpacity="0.035" />
                <stop offset="100%" stopColor="oklch(0.45 0.025 250)" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="globe-line" x1="100" y1="80" x2="410" y2="420">
                <stop offset="0%" stopColor="oklch(0.9 0.025 250)" stopOpacity="0.8" />
                <stop offset="50%" stopColor="oklch(0.76 0.025 250)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="oklch(0.58 0.025 250)" stopOpacity="0.2" />
              </linearGradient>

              <radialGradient id="globe-fade" cx="42%" cy="38%" r="64%">
                <stop offset="0%" stopColor="white" />
                <stop offset="70%" stopColor="white" stopOpacity="0.9" />
                <stop offset="100%" stopColor="white" stopOpacity="0.25" />
              </radialGradient>

              <filter id="globe-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <clipPath id="globe-clip">
                <circle cx="250" cy="250" r="190" />
              </clipPath>

              <mask id="globe-mask">
                <rect width="500" height="500" fill="url(#globe-fade)" />
              </mask>
            </defs>

            {/* Outer glow rings */}
            <circle
              cx="250"
              cy="250"
              r="206"
              stroke="oklch(0.76 0.025 250)"
              strokeOpacity="0.12"
              strokeWidth="1"
              strokeDasharray="2 8"
            />

            <circle
              cx="250"
              cy="250"
              r="197"
              stroke="oklch(0.76 0.025 250)"
              strokeOpacity="0.15"
              strokeWidth="1"
            />

            {/* Globe surface */}
            <circle cx="250" cy="250" r="190" fill="url(#globe-surface)" />

            {/* Rotating globe grid */}
            <g
              clipPath="url(#globe-clip)"
              mask="url(#globe-mask)"
              className="origin-center animate-orbit"
              style={{ animationDuration: "120s" }}
            >
              <g stroke="url(#globe-line)" strokeWidth="1" vectorEffect="non-scaling-stroke">
                {/* Equator */}
                <ellipse cx="250" cy="250" rx="190" ry="54" />

                {/* Latitude bands */}
                <ellipse cx="250" cy="191" rx="177" ry="44" />
                <ellipse cx="250" cy="137" rx="137" ry="30" />

                <ellipse cx="250" cy="309" rx="177" ry="44" />
                <ellipse cx="250" cy="363" rx="137" ry="30" />

                {/* Meridians */}
                <ellipse cx="250" cy="250" rx="58" ry="190" />
                <ellipse cx="250" cy="250" rx="112" ry="190" />

                <ellipse cx="250" cy="250" rx="58" ry="190" transform="rotate(45 250 250)" />

                <ellipse cx="250" cy="250" rx="58" ry="190" transform="rotate(-45 250 250)" />

                <ellipse
                  cx="250"
                  cy="250"
                  rx="82"
                  ry="190"
                  transform="rotate(72 250 250)"
                  strokeOpacity="0.55"
                />

                <ellipse
                  cx="250"
                  cy="250"
                  rx="82"
                  ry="190"
                  transform="rotate(-72 250 250)"
                  strokeOpacity="0.55"
                />

                {/* Tilted primary axis */}
                <line
                  x1="82"
                  y1="340"
                  x2="418"
                  y2="160"
                  strokeOpacity="0.35"
                  strokeDasharray="4 7"
                />
              </g>
            </g>

            {/* Strong outer boundary */}
            <circle
              cx="250"
              cy="250"
              r="190"
              stroke="url(#globe-line)"
              strokeWidth="1.4"
              strokeOpacity="0.75"
            />

            {/* Highlight arc */}
            <path
              d="M124 145C170 82 273 49 355 101"
              stroke="oklch(0.94 0.03 250)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.28"
              filter="url(#globe-glow)"
            />

            {/* Orbit path */}
            <ellipse
              cx="250"
              cy="250"
              rx="228"
              ry="82"
              transform="rotate(-20 250 250)"
              stroke="oklch(0.76 0.025 250)"
              strokeOpacity="0.25"
              strokeWidth="1"
              strokeDasharray="5 8"
            />

            {/* Orbiting points */}
            <g filter="url(#globe-glow)">
              <circle cx="449" cy="174" r="4" fill="oklch(0.9 0.04 250)" />
              <circle cx="449" cy="174" r="9" stroke="oklch(0.9 0.04 250)" strokeOpacity="0.25" />

              <circle cx="69" cy="318" r="3" fill="oklch(0.82 0.035 250)" />
            </g>

            {/* Small location nodes */}
            <g fill="oklch(0.88 0.035 250)">
              <circle cx="174" cy="145" r="2.5" />
              <circle cx="334" cy="184" r="2.5" />
              <circle cx="300" cy="327" r="2.5" />
              <circle cx="151" cy="296" r="2.5" />
            </g>
          </svg>
        </div>
      </div>

      {/* Blend overlay to solid white at the bottom of the banner */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent via-white/40 to-white z-0 pointer-events-none" />

      <Container className="relative z-10 py-16 text-center sm:py-24 md:py-32">
        <h2
          className="font-heading font-semibold"
          style={{
            fontSize: "clamp(34px,5.4vw,64px)",
            lineHeight: 1.08,
            textWrap: "balance" as any,
          }}
        >
          Your next customers <br /> are already asking.
        </h2>
        <p className="mt-5 mx-auto max-w-xl text-[var(--m-ink-muted)]">
          Drop your URL — your AI CMO starts tonight.
        </p>

        {/* Search Bar without MarkerFrame */}
        <div className="mx-auto mt-8 max-w-xl">
          <form
            className="flex flex-col gap-2 rounded-3xl bg-white p-2 shadow-xl ring-1 ring-[var(--m-border)] sm:flex-row sm:items-center sm:rounded-full sm:p-1.5"
            onSubmit={(e) => {
              e.preventDefault();
              const targetUrl = url.trim() || placeholder;
              navigate({ to: "/signup", search: { url: targetUrl } });
            }}
          >
            <div className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--m-border)] bg-[var(--m-bg-2)] text-[var(--m-ink-muted)] sm:ml-1 sm:flex">
              <Globe className="h-4 w-4" />
            </div>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={placeholder}
              className="min-h-11 w-full flex-1 rounded-full bg-[var(--m-bg-2)] px-4 py-2 text-center text-[15px] text-[var(--m-ink)] outline-none sm:min-h-0 sm:bg-transparent sm:px-2 sm:text-left"
            />
            <button type="submit" className="btn-primary w-full gap-1 shadow-sm sm:w-auto">
              Launch my agent for free <ArrowRight />
            </button>
          </form>
        </div>

        {/* 7-day free trial text */}
        <p className="mt-4 text-xs font-mono uppercase tracking-widest text-[var(--m-ink-muted)]">
          7-day free trial
        </p>
      </Container>
    </section>
  );
}

/* ------- FAQ ------- */
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section>
      <div className="text-center max-w-3xl mx-auto -mt-18">
        <Eyebrow>FAQs</Eyebrow>
        <h2
          className="mt-5 font-heading font-medium"
          style={{
            fontSize: "clamp(32px,4.5vw,46px)",
            lineHeight: 1.1,
            letterSpacing: "-0.8px",
            textWrap: "balance" as any,
          }}
        >
          Haven't found what you're looking for?
        </h2>
        <p className="mt-3 text-[var(--m-ink-muted)]">
          <a href="mailto:hello@wonderscore.ai" className="text-[var(--m-accent-2)] underline">
            Send us an email
          </a>{" "}
          and we'll get back within a day.
        </p>
      </div>
      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="rounded-2xl border border-[var(--m-border)] bg-white">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left"
            >
              <span className="font-medium">{f.q}</span>
              <span className="text-[var(--m-ink-muted)]">{open === i ? "−" : "+"}</span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial="collapsed"
                  animate="open"
                  exit="collapsed"
                  variants={{
                    open: { opacity: 1, height: "auto" },
                    collapsed: { opacity: 0, height: 0 },
                  }}
                  transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 text-sm text-[var(--m-ink-muted)]">{f.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
}

