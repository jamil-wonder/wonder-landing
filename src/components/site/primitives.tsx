import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`container-page ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--m-accent)]" />
      {children}
    </span>
  );
}

/** L-shaped corner marker frame — 4 corners, 20px pen strokes */
export function MarkerFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {(["tl", "tr", "bl", "br"] as const).map((c) => (
        <span
          key={c}
          aria-hidden
          className={`pointer-events-none absolute h-5 w-5 border-[var(--m-border)] ${
            c === "tl" ? "left-0 top-0 border-l border-t" :
            c === "tr" ? "right-0 top-0 border-r border-t" :
            c === "bl" ? "left-0 bottom-0 border-l border-b" :
            "right-0 bottom-0 border-r border-b"
          }`}
        />
      ))}
      {children}
    </div>
  );
}

export function RocketMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path
        d="M14.5 3c3 .5 5.5 3 6 6l-3.5 3.5-2-.2-3.7 3.7c-.6.6-1.4.8-2.1.5l-2.1 2.1a1 1 0 0 1-1.4-1.4l2.1-2.1c-.3-.7-.1-1.5.5-2.1l3.7-3.7-.2-2L14.5 3Z"
        fill="var(--m-accent)"
      />
      <circle cx="15.5" cy="8.5" r="1.2" fill="#fff" />
      <path d="M6 15l-2 4 4-2" stroke="var(--m-accent-2)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" aria-hidden>
      <path d="M4 10h12m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
