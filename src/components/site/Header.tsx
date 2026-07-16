import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { brand, nav } from "@/data/site";
import { RocketMark } from "./primitives";

export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="bg-[#0e0d0b] text-[#f5efe6] text-sm">
      <div className="container-page flex items-center justify-between gap-4 py-2.5">
        <div className="flex items-center gap-3 mx-auto">
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--m-accent)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white">
            New
          </span>
          <span className="hidden sm:inline">Orbitrank MCP is live on Claude — plug your live SEO data into any AI.</span>
          <span className="sm:hidden">MCP is live on Claude.</span>
          <Link to="/blog" className="text-[var(--m-accent)] hover:underline">See how it works →</Link>
        </div>
        <button aria-label="Dismiss" onClick={() => setOpen(false)} className="text-white/60 hover:text-white">×</button>
      </div>
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--m-border)] bg-[var(--m-bg)]/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <RocketMark />
          <span className="font-heading text-lg font-semibold tracking-tight">{brand.name}</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7 text-sm">
          {nav.map((n) => (
            <div key={n.label} className="group relative">
              <Link to={n.to} className="text-ink hover:text-[var(--m-accent-2)] transition-colors flex items-center gap-1">
                {n.label}
                {n.children && <span className="text-xs opacity-60">▾</span>}
              </Link>
              {n.children && (
                <div className="absolute left-0 top-full hidden group-hover:block pt-3">
                  <div className="min-w-52 rounded-xl border border-[var(--m-border)] bg-white p-2 shadow-lg">
                    {n.children.map((c) => (
                      <Link key={c.to} to={c.to} className="block rounded-md px-3 py-2 text-sm hover:bg-[var(--m-bg-2)]">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 text-sm">
            <span className="inline-block h-4 w-6 rounded-sm bg-gradient-to-b from-[#012169] via-white to-[#c8102e]" aria-hidden />
            <span>English</span>
            <span className="opacity-40">▾</span>
          </div>
          <Link to="/pricing" className="hidden md:inline text-sm">Log in</Link>
          <Link to="/pricing" className="btn-primary">Start for free</Link>
          <button className="lg:hidden ml-1" aria-label="Menu" onClick={() => setMobileOpen((v) => !v)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--m-border)] bg-white">
          <div className="container-page py-4 grid gap-1">
            {nav.map((n) => (
              <Link key={n.label} to={n.to} onClick={() => setMobileOpen(false)} className="py-2 text-base">
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
