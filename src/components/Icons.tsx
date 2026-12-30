type IconName = "grid" | "users" | "bill" | "wallet" | "info";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function NavIcon({ name, className }: { name: string; className?: string }) {
  const common = { className, viewBox: "0 0 20 20", "aria-hidden": true, ...stroke };
  switch (name) {
    case "grid":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="5.8" height="5.8" rx="1.4" />
          <rect x="11.2" y="3" width="5.8" height="5.8" rx="1.4" />
          <rect x="3" y="11.2" width="5.8" height="5.8" rx="1.4" />
          <rect x="11.2" y="11.2" width="5.8" height="5.8" rx="1.4" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="7.8" cy="7" r="2.6" />
          <path d="M3 16.4c0-2.7 2.1-4.5 4.8-4.5s4.8 1.8 4.8 4.5" />
          <path d="M13.4 4.9a2.3 2.3 0 0 1 0 4.3" />
          <path d="M14.3 12.1c1.7.5 2.8 2 2.8 4.3" />
        </svg>
      );
    case "bill":
      return (
        <svg {...common}>
          <rect x="4.4" y="2.6" width="11.2" height="14.8" rx="1.8" />
          <path d="M7.4 7h5.2M7.4 10h5.2M7.4 13h3.2" />
        </svg>
      );
    case "wallet":
      return (
        <svg {...common}>
          <rect x="2.8" y="5" width="14.4" height="11" rx="2.2" />
          <path d="M2.8 8.4h14.4" />
          <circle cx="14.2" cy="12.1" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.2" />
          <path d="M10 9.2v4.6" />
          <circle cx="10" cy="6.8" r="0.85" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export function SchoolMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden>
      <rect width="32" height="32" rx="9" fill="#3A3F8F" />
      <path d="M9 9.6h11.2a2.4 2.4 0 0 1 0 4.8H9z" fill="#FBFAF7" />
      <path d="M9 16.1h14.2a2.4 2.4 0 0 1 0 4.8H9z" fill="#FBFAF7" opacity=".72" />
      <circle cx="11.6" cy="24.8" r="1.7" fill="#A8D8B9" />
    </svg>
  );
}
