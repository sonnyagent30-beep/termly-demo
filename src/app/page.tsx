import Link from "next/link";
import { Badge, Card, PageHead, Stat } from "@/components/ui";
import {
  ACCEPTANCE,
  classes,
  daysSinceDue,
  payments,
  strongestClass,
  term,
  totals,
  weakestClass,
} from "@/data/demo";
import { naira, pct, shortDate } from "@/lib/format";

export const metadata = { title: "Today" };

type Tone = "bad" | "warn" | "good" | "info";

interface AttentionItem {
  tone: Tone;
  title: string;
  meta: string;
  href: string;
  cta: string;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function Today() {
  const attention: AttentionItem[] = [];

  if (totals.overdue > 0) {
    attention.push({
      tone: "bad",
      title: `${plural(totals.overdue, "account")} past the ${shortDate(term.dueDate)} due date`,
      meta: `${naira(totals.overdueTotal)} outstanding${
        daysSinceDue > 0 ? `, ${daysSinceDue} days past due` : ""
      }. Everyone else is settled, awaiting confirmation, or on an arrangement.`,
      href: "/students",
      cta: "Open the roll",
    });
  }

  if (totals.pendingCount > 0) {
    attention.push({
      tone: "warn",
      title: `${plural(totals.pendingCount, "payment")} waiting on confirmation`,
      meta: `${naira(totals.pendingTotal)} has been initiated but is not counted as collected until Paystack confirms it.`,
      href: "/payments",
      cta: "Check the ledger",
    });
  }

  if (totals.failedCount > 0) {
    attention.push({
      tone: "warn",
      title: `${plural(totals.failedCount, "failed attempt")} needing a new link`,
      meta: `${naira(totals.failedTotal)} was attempted and declined. Nothing is owed twice — the balance is still on the account.`,
      href: "/payments",
      cta: "See the failures",
    });
  }

  attention.push({
    tone: "info",
    title: `${plural(totals.newStudents, "new student")} carrying the acceptance fee`,
    meta: `${naira(totals.newTotal)} of this term's billing is a one-off ${naira(
      ACCEPTANCE,
    )} acceptance fee, not tuition.`,
    href: "/billing",
    cta: "Preview the batch",
  });

  attention.push({
    tone: "info",
    title: `${weakestClass.name} is the slowest class this term`,
    meta: `${pct(weakestClass.rate)} collected, ${naira(
      weakestClass.outstanding,
    )} still out. ${strongestClass.name} is furthest ahead at ${pct(strongestClass.rate)}.`,
    href: "/students",
    cta: "Look at the roll",
  });

  return (
    <>
      <PageHead
        kicker={`${shortDate(term.snapshot)} · ${term.label} snapshot`}
        title="The term at a glance"
        lede={`${naira(totals.collected)} of ${naira(totals.expected)} billed is in — ${pct(
          totals.rate,
        )} of what this term expects. ${plural(
          totals.owing,
          "account",
        )} still owe ${naira(totals.outstanding)}; ${totals.overdue} of those are past the due date.`}
      />

      <div className="kpi-grid">
        <Stat
          label="Fees expected"
          value={naira(totals.expected)}
          accent="neutral"
          foot={
            <>
              Across {totals.students} students in {totals.classCount} classes.
            </>
          }
        />
        <Stat
          label="Collected"
          value={naira(totals.collected)}
          accent="mint"
          foot={
            <>
              {pct(totals.rate)} of expected · {plural(totals.settled, "account")} settled in full.
            </>
          }
        />
        <Stat
          label="Outstanding"
          value={naira(totals.outstanding)}
          accent="amber"
          foot={
            <>
              {plural(totals.owing, "account")} owing · {totals.arrangement} on an arrangement.
            </>
          }
        />
        <Stat
          label="Overdue accounts"
          value={`${totals.overdue}`}
          accent="red"
          foot={
            <>
              {naira(totals.overdueTotal)} past due · {daysSinceDue} days after the due date.
            </>
          }
        />
      </div>

      <div className="grid-2">
        <Card title="Collection against expectation" meta="Confirmed payments only · per class">
          <div className="class-chart">
            {classes.map((row) => (
              <div className="class-row" key={row.name} data-class={row.name}>
                <div className="class-name">
                  {row.name}
                  <span>{row.students} students</span>
                </div>
                <div
                  className="bar"
                  role="img"
                  aria-label={`${row.name}: ${pct(row.rate)} collected`}
                >
                  <i style={{ width: `${row.rate}%` }} />
                </div>
                <div className="class-figs">
                  <b>{pct(row.rate)}</b>
                  {naira(row.collected)} of {naira(row.expected)}
                </div>
              </div>
            ))}
          </div>
          <div className="legend">
            <span>
              <i className="swatch-fill" /> Collected
            </span>
            <span>
              <i className="swatch-track" /> Billed for the term
            </span>
          </div>
        </Card>

        <Card title="What needs attention" meta={plural(attention.length, "item")}>
          <div className="attention">
            {attention.map((item) => (
              <Link className="attention-item" href={item.href} key={item.title}>
                <span className={`dot ${item.tone}`} />
                <span>
                  <span className="attention-title">{item.title}</span>
                  <span className="attention-meta">
                    {item.meta} <span className="attention-cta">{item.cta} →</span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      <Card
        className="mt-14"
        title="Latest payments"
        meta={`${plural(payments.length, "attempt")} this term`}
      >
        <div className="mini-list">
          {payments.slice(0, 6).map((payment) => (
            <Link className="mini-row" href="/payments" key={payment.ref}>
              <span className="who">
                {payment.studentName}
                <span>
                  <span className="mono">{payment.ref}</span> · {shortDate(payment.date)} ·{" "}
                  {payment.className}
                </span>
              </span>
              <span className="mini-right">
                <span className="amt">{naira(payment.amount)}</span>
                <Badge
                  tone={
                    payment.status === "completed"
                      ? "good"
                      : payment.status === "pending"
                        ? "warn"
                        : "bad"
                  }
                >
                  {payment.status === "completed"
                    ? "Confirmed"
                    : payment.status === "pending"
                      ? "Pending"
                      : "Failed"}
                </Badge>
              </span>
            </Link>
          ))}
        </div>
        <Link className="card-link" href="/payments">
          Open the payments ledger →
        </Link>
      </Card>
    </>
  );
}
