"use client";

import { useMemo, useState } from "react";
import { ACCEPTANCE, CLASSES, studentRows, term } from "@/data/demo";
import { naira } from "@/lib/format";
import { Badge } from "./ui";

export default function BillPreview() {
  const [scope, setScope] = useState<string>("all");

  const rows = useMemo(
    () => (scope === "all" ? studentRows : studentRows.filter((row) => row.className === scope)),
    [scope],
  );

  const total = rows.reduce((n, row) => n + row.bill, 0);
  const acceptanceRows = rows.filter((row) => row.acceptance > 0);
  const acceptanceTotal = acceptanceRows.reduce((n, row) => n + row.acceptance, 0);
  const classCount = new Set(rows.map((row) => row.className)).size;

  return (
    <div className="card-body">
      <div className="pill-row" role="group" aria-label="Choose a class or the whole school">
        <button
          type="button"
          className="pill"
          aria-pressed={scope === "all"}
          onClick={() => setScope("all")}
        >
          Whole school
        </button>
        {CLASSES.map((option) => (
          <button
            key={option.name}
            type="button"
            className="pill"
            aria-pressed={scope === option.name}
            onClick={() => setScope(option.name)}
          >
            {option.name}
          </button>
        ))}
      </div>

      <div className="batch-bar">
        <div>
          <div className="batch-k">Students in batch</div>
          <div className="batch-v">{rows.length}</div>
        </div>
        <div>
          <div className="batch-k">Classes</div>
          <div className="batch-v">{classCount}</div>
        </div>
        <div>
          <div className="batch-k">New-student acceptance</div>
          <div className="batch-v">
            {naira(acceptanceTotal)}
            <span className="batch-sub">
              {acceptanceRows.length} × {naira(ACCEPTANCE)}
            </span>
          </div>
        </div>
        <div>
          <div className="batch-k">Batch total</div>
          <div className="batch-v big">{naira(total)}</div>
        </div>
      </div>

      <div className="table-wrap">
        <table className="stack">
          <thead>
            <tr>
              <th>Student</th>
              <th>Class</th>
              <th className="num">Tuition</th>
              <th className="num">Levy</th>
              <th className="num">Books</th>
              <th className="num">Acceptance</th>
              <th className="num">Term bill</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="primary" data-label="Student">
                  {row.name}
                  <span className="cell-sub">
                    {row.id}
                    {row.isNew ? " · new intake" : ""}
                  </span>
                </td>
                <td data-label="Class">{row.className}</td>
                <td className="num" data-label="Tuition">
                  {naira(row.tuition)}
                </td>
                <td className="num" data-label="Levy">
                  {naira(row.levy)}
                </td>
                <td className="num" data-label="Books">
                  {naira(row.books)}
                </td>
                <td className="num" data-label="Acceptance">
                  {row.acceptance > 0 ? naira(row.acceptance) : "—"}
                </td>
                <td className="num" data-label="Term bill">
                  {naira(row.bill)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td data-label="Batch">
                {scope === "all" ? "Whole school" : scope} · {rows.length} students
              </td>
              <td />
              <td />
              <td />
              <td />
              <td className="num" data-label="Acceptance">
                {naira(acceptanceTotal)}
              </td>
              <td className="num" data-label="Total">
                {naira(total)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="note warm mt-14">
        <span>
          <strong>Preview only.</strong> This screen builds the batch in memory and stops there.
          Nothing is saved, no invoice is raised, nothing is sent to a guardian.
          {term.label} bills are due on the ninth; a real run would also stamp each bill with that
          date.
        </span>
      </div>

      <div className="batch-actions">
        <button type="button" className="btn" disabled>
          Create this batch — not wired up
        </button>
        <button type="button" className="btn btn-ghost" disabled>
          Send links — not wired up
        </button>
        <span className="results-note">
          Both buttons are pictures of buttons. There is no server in this demo.
        </span>
      </div>

      {acceptanceRows.length > 0 && (
        <p className="results-note mt-14">
          {acceptanceRows.length} of the {rows.length} students in this batch are new this session,
          so the batch carries {naira(acceptanceTotal)} of one-off acceptance fees alongside{" "}
          {naira(total - acceptanceTotal)} of tuition, levy and books.
        </p>
      )}
    </div>
  );
}
