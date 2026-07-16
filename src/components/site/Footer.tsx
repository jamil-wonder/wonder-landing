import { Link } from "@tanstack/react-router";
import { brand, footerCols } from "@/data/site";
import { RocketMark } from "./primitives";

export function Footer() {
  return (
    <footer className="border-t border-[var(--m-border)] bg-[var(--m-bg-2)]">
      <div className="container-page py-16 grid gap-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <RocketMark />
            <span className="font-heading text-lg font-semibold">{brand.name}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-[var(--m-ink-muted)]">
            The AI CMO that gets your brand cited across ChatGPT, Claude, Gemini, and Google.
          </p>
        </div>
        {footerCols.map((col) => (
          <div key={col.title}>
            <div className="eyebrow mb-4">{col.title}</div>
            <ul className="space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[var(--m-ink)] hover:text-[var(--m-accent-2)]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--m-border)]">
        <div className="container-page py-5 flex flex-wrap items-center justify-between gap-6 text-xs text-[var(--m-ink-muted)]">
          <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <div className="flex items-center gap-3.5 select-none">
            <span className="font-mono uppercase tracking-wider text-[var(--m-ink-muted)]">Follow Us</span>
            <div className="flex items-center gap-3">
              <a href="https://x.com/wonderscore" target="_blank" rel="noopener noreferrer" className="opacity-75 hover:opacity-100 transition-opacity p-1 flex items-center justify-center" aria-label="X (Twitter)">
                <img src="/x2.svg" className="h-4.5 w-4.5 object-contain" alt="" />
              </a>
              <a href="https://linkedin.com/company/wonderscore" target="_blank" rel="noopener noreferrer" className="opacity-75 hover:opacity-100 transition-opacity p-1 flex items-center justify-center" aria-label="LinkedIn">
                <img src="/linkedin.svg" className="h-4.5 w-4.5 object-contain" alt="" />
              </a>
              <a href="https://facebook.com/wonderscore" target="_blank" rel="noopener noreferrer" className="opacity-75 hover:opacity-100 transition-opacity p-1 flex items-center justify-center" aria-label="Facebook">
                <img src="/fb.svg" className="h-4.5 w-4.5 object-contain" alt="" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
