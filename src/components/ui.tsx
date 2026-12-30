import type { ReactNode } from "react";

export type Tone = "good" | "warn" | "bad" | "info" | "neutral";

export function PageHead({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="page-head">
      <div className="page-kicker">{kicker}</div>
      <h1 className="page-title">{title}</h1>
      {lede && <p className="page-lede">{lede}</p>}
    </div>
  );
}

export function Card({
  title,
  meta,
  children,
  pad = true,
  className,
}: {
  title?: string;
  meta?: ReactNode;
  children: ReactNode;
  pad?: boolean;
  className?: string;
}) {
  return (
    <section className={`card${pad ? "" : " card-flush"}${className ? ` ${className}` : ""}`}>
      {title && (
        <div className="card-head">
          <h2 className="card-title">{title}</h2>
          {meta && <div className="card-meta">{meta}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

export function Stat({
  label,
  value,
  foot,
  accent = "indigo",
}: {
  label: string;
  value: string;
  foot: ReactNode;
  accent?: "indigo" | "mint" | "amber" | "red" | "neutral";
}) {
  return (
    <div className={`stat ${accent}`}>
      <div className="stat-label">{label}</div>
      <div className="stat-value num">{value}</div>
      <div className="stat-foot">{foot}</div>
    </div>
  );
}

/** Tone rules are shared so a status can never render two different colours. */
export function accountTone(status: string): Tone {
  switch (status) {
    case "Paid":
      return "good";
    case "On arrangement":
      return "info";
    case "Payment pending":
      return "warn";
    default:
      return "bad";
  }
}

export function paymentTone(status: string): Tone {
  if (status === "completed") return "good";
  if (status === "pending") return "warn";
  return "bad";
}
