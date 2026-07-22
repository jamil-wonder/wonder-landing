import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { brand, nav } from "@/data/site";
import { RocketMark } from "./primitives";
import { ChevronDown, Briefcase, Users, FileText, Zap } from "lucide-react";

const solutionDetails: Record<string, { icon: React.ComponentType<any>; subtitle: string }> = {
  "/solutions/agencies": {
    icon: Briefcase,
    subtitle: "Run AI SEO for every client from one workspace.",
  },
  "/solutions/seo-teams": {
    icon: Users,
    subtitle: "Extend your team with six always-on agents.",
  },
  "/solutions/content-marketers": {
    icon: FileText,
    subtitle: "Ship the pipeline you can't hire fast enough.",
  },
  "/solutions/founders": {
    icon: Zap,
    subtitle: "Get organic traffic without a marketing hire.",
  },
};

export function AnnouncementBar({ onDismiss }: { onDismiss?: () => void }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  const dismiss = () => {
    setOpen(false);
    onDismiss?.();
  };

  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="bg-[#0e0d0b] text-[#f5efe6] text-xs sm:text-sm"
    >
      <div className="container-page flex items-center justify-between gap-2 py-2 sm:gap-4 sm:py-2.5">
        <div className="mx-auto flex min-w-0 flex-1 items-center justify-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-1 rounded-full bg-[var(--m-accent)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white sm:inline-flex">
            Offer
          </span>
          <span className="hidden sm:inline">
            Special Launch Offer: 7-Day Free Trial & 50% off on our full version coming soon! 🎉
          </span>
          <span className="min-w-0 truncate sm:hidden">7-Day Free Trial & 50% off coming soon! 🎉</span>
          <Link to="/pricing" className="shrink-0 text-[var(--m-accent)] hover:underline">
            Join Wishlist →
          </Link>
        </div>
        <button
          aria-label="Dismiss"
          onClick={dismiss}
          className="text-white/60 hover:text-white"
        >
          ×
        </button>
      </div>
    </motion.div>
  );
}

export function SiteTopChrome() {
  const [announcementOpen, setAnnouncementOpen] = useState(true);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[100]">
        {announcementOpen && <AnnouncementBar onDismiss={() => setAnnouncementOpen(false)} />}
        <Header sticky={false} />
      </div>
      <div
        aria-hidden="true"
        className={announcementOpen ? "h-[88px] sm:h-[104px]" : "h-14 sm:h-16"}
      />
    </>
  );
}

export function Header({ sticky = true }: { sticky?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`${sticky ? "sticky top-0 z-50" : "relative z-50"} border-b border-[var(--m-border)] bg-[var(--m-bg)]/85 backdrop-blur`}
    >
      <div className="container-page flex h-14 items-center justify-between gap-2 sm:h-16 sm:gap-4">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <RocketMark className="h-5 w-5 sm:h-6 sm:w-6" />
          <span className="truncate font-heading text-base font-semibold tracking-tight sm:text-lg">{brand.name}</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7 text-sm">
          {nav.map((n) => (
            <div key={n.label} className="group relative">
              <Link
                to={n.to}
                className="text-ink hover:text-[var(--m-accent-2)] transition-colors flex items-center gap-1"
              >
                {n.label}
                {n.children && (
                  <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:rotate-180" />
                )}
              </Link>
              {n.children && (
                <div className="absolute left-0 top-full hidden group-hover:block pt-3">
                  <div className="w-80 sm:w-96 rounded-2xl border border-[var(--m-border)] bg-white p-2.5 shadow-xl grid gap-1">
                    {n.children.map((c) => {
                      const details = solutionDetails[c.to];
                      const Icon = details?.icon;
                      return (
                        <Link
                          key={c.to}
                          to={c.to}
                          className="flex items-start gap-3 rounded-xl p-2.5 hover:bg-[var(--m-bg-2)] transition-colors group/item"
                        >
                          {Icon && (
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--m-accent)]/10 text-[var(--m-accent)] group-hover/item:bg-[var(--m-accent)] group-hover/item:text-white transition-colors">
                              <Icon className="h-4 w-4" />
                            </div>
                          )}
                          <div>
                            <span className="block text-sm font-medium text-[var(--m-ink)] group-hover/item:text-[var(--m-accent-2)] transition-colors">
                              {c.label}
                            </span>
                            {details?.subtitle && (
                              <span className="block text-xs text-[var(--m-ink-muted)] mt-0.5 leading-normal">
                                {details.subtitle}
                              </span>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden md:flex items-center gap-2 text-sm cursor-pointer hover:text-[var(--m-accent-2)] transition-colors group/lang">
            <img src="/uk-flag.svg" alt="English" className="h-3.5 w-5 rounded-[2px] object-cover" />
            <span>English</span>
            <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover/lang:rotate-180" />
          </div>
          <Link to="/login" className="hidden md:inline text-sm">
            Log in
          </Link>
          <Link to="/signup" search={{ url: "" }} className="btn-primary hidden sm:inline-flex">
            Start for free
          </Link>
          <button
            className="lg:hidden ml-1"
            aria-label="Menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--m-border)] bg-white">
          <div className="container-page grid gap-1 py-4">
            {nav.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-[var(--m-bg-2)]"
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--m-border)] pt-3">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-[var(--m-border)] px-4 py-2.5 text-sm font-medium"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                search={{ url: "" }}
                onClick={() => setMobileOpen(false)}
                className="btn-primary"
              >
                Start free
              </Link>
            </div>
          </div>
        </div>
      )}
    </motion.header>
  );
}

