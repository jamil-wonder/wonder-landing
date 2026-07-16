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
        <div className="container-page py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--m-ink-muted)]">
          <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <span>Made for the answer-engine era.</span>
        </div>
      </div>
    </footer>
  );
}
