"use client";

import { useMemo, useState } from "react";
import type { StudentRow } from "@/data/demo";
import { CLASSES } from "@/data/demo";
import { naira } from "@/lib/format";
import { Badge, accountTone } from "./ui";

export default function Roster({ rows }: { rows: StudentRow[] }) {
  const [query, setQuery] = useState("");
  const [className, setClassName] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (className !== "all" && row.className !== className) return false;
      if (!q) return true;
      return (
        row.name.toLowerCase().includes(q) ||
        row.guardian.toLowerCase().includes(q) ||
        row.className.toLowerCase().includes(q) ||
        row.id.toLowerCase().includes(q)
      );
    });
  }, [query, className, rows]);

  const bill = filtered.reduce((n, row) => n + row.bill, 0);
  const paid = filtered.reduce((n, row) => n + row.paid, 0);

  return (
    <div className="card-body">
      <div className="toolbar">
        <div className="search">
          <svg viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="7" cy="7" r="4.4" />
            <path d="M10.4 10.4 14 14" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a student, guardian or class"
            aria-label="Search students"
          />
        </div>
        <select
          className="select"
          value={className}
          onChange={(event) => setClassName(event.target.value)}
          aria-label="Filter by class"
        >
          <option value="all">All classes</option>
          {CLASSES.map((option) => (
            <option key={option.name} value={option.name}>
              {option.name}
            </option>
          ))}
        </select>
      </div>

      <div className="table-wrap">
        <table className="stack">
          <thead>
            <tr>
              <th>Student</th>
              <th>Class</th>
              <th>Guardian</th>
              <th className="num">Term bill</th>
              <th className="num">Paid</th>
              <th className="num">Balance</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id}>
                <td className="primary" data-label="Student">
                  {row.name}
                  <span className="cell-sub">{row.id}</span>
                </td>
                <td data-label="Class">{row.className}</td>
                <td data-label="Guardian">{row.guardian}</td>
                <td className="num" data-label="Term bill">
                  {naira(row.bill)}
                </td>
                <td className="num" data-label="Paid">
                  {naira(row.paid)}
                </td>
                <td className="num" data-label="Balance">
                  {naira(row.balance)}
                </td>
                <td data-label="Status">
                  <Badge tone={accountTone(row.status)}>{row.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p className="empty">
          No student matches &ldquo;{query}&rdquo;{className === "all" ? "" : ` in ${className}`}.
        </p>
      )}

      <div className="totals-row">
        <span>
          Showing <b>{filtered.length}</b> of <b>{rows.length}</b> students
        </span>
        <span>
          Term bill <b>{naira(bill)}</b>
        </span>
        <span>
          Paid <b>{naira(paid)}</b>
        </span>
        <span>
          Balance <b>{naira(bill - paid)}</b>
        </span>
      </div>
    </div>
  );
}
