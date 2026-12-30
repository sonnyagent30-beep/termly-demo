"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand, nav, term, totals } from "@/data/demo";
import { shortDate } from "@/lib/format";
import { NavIcon, SchoolMark } from "./Icons";

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const current = pathname.replace(/\/$/, "") || "/";
  const active = nav.find((item) => item.href === current) ?? nav[0];

  const link = (item: (typeof nav)[number]) => {
    const isActive = current === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        className={`nav-item${isActive ? " active" : ""}`}
        aria-current={isActive ? "page" : undefined}
      >
        <NavIcon name={item.icon} className="nav-icon" />
        <span className="nav-text nav-text-full">{item.label}</span>
        <span className="nav-text nav-text-short">{item.short}</span>
      </Link>
    );
  };

  return (
    <div className="shell">
      <aside className="side">
        <Link href="/" className="brand" aria-label={`${brand.product} — home`}>
          <SchoolMark className="brand-mark" />
          <span>
            <span className="brand-name">{brand.product}</span>
            <span className="brand-sub">{brand.school}</span>
          </span>
        </Link>

        <div className="side-section-label">Workspace</div>
        <nav className="nav">{nav.map(link)}</nav>

        <div className="side-foot">
          <div className="side-foot-label">{term.label}</div>
          <div className="side-foot-line">Bills due {shortDate(term.dueDate)}</div>
          <div className="side-foot-line">
            {totals.students} students · {totals.classCount} classes
          </div>
          <div className="side-foot-line">Snapshot {shortDate(term.snapshot)}</div>
        </div>
      </aside>

      <div className="main">
        <div className="proto" role="note">
          <span className="proto-flag">Prototype</span>
          <span className="proto-text">
            A front-end concept of the school fees tool. No database, no payments, no login. Every
            student, bill and figure is invented.
          </span>
        </div>

        <header className="topbar">
          <div className="crumb">
            <span className="crumb-desk">{brand.desk}</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-page">{active.label}</span>
          </div>
          <div className="topbar-right">
            <span className="chip chip-quiet">Snapshot {shortDate(term.snapshot)}</span>
            <span className="chip chip-term">{term.label}</span>
          </div>
        </header>

        <main className="content">{children}</main>

        <footer className="page-foot">
          <span>
            {brand.product} is a front-end concept. No real school, no real money, nothing is
            saved.
          </span>
          <span>{brand.address}</span>
        </footer>
      </div>
    </div>
  );
}
