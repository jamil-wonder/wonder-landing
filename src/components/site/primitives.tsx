import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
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
    <section id={id} className={`overflow-x-clip py-16 md:py-28 ${className}`}>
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
export function MarkerFrame({
  children,
  className = "",
  markerSize = "h-5 w-5",
}: {
  children: ReactNode;
  className?: string;
  markerSize?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      {(["tl", "tr", "bl", "br"] as const).map((c) => (
        <span
          key={c}
          aria-hidden
          className={`pointer-events-none absolute border-[oklch(0.76_0.02_250)] ${markerSize} ${
            c === "tl"
              ? "-left-1.5 -top-1.5 border-l border-t"
              : c === "tr"
                ? "-right-1.5 -top-1.5 border-r border-t"
                : c === "bl"
                  ? "-left-1.5 -bottom-1.5 border-l border-b"
                  : "-right-1.5 -bottom-1.5 border-r border-b"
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
      <defs>
        <linearGradient id="brand-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      <path
        d="M12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24Z"
        fill="url(#brand-gradient)"
      />
    </svg>
  );
}

export function ArrowRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-chevron-right-icon lucide-chevron-right"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
