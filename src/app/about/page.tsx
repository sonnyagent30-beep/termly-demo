import Link from "next/link";
import { Card, PageHead } from "@/components/ui";
import { brand, payments, studentRows, term, totals } from "@/data/demo";
import { naira, pct } from "@/lib/format";

export const metadata = { title: "About this demo" };

const screens = [
  ["Today", "The term at a glance: expected, collected, outstanding and overdue, with the classes that are behind."],
  ["Students", "The roll — student, class, guardian, term bill, paid and balance, searchable by name or guardian."],
  ["Billing", "A preview of the batch that would be created for a class or the whole school, with the fee lines inside it."],
  ["Payments", "A Paystack-style ledger with confirmed, pending and failed attempts, and how each one is counted."],
  ["About", "This page: what is here, what is deliberately not, and where every number comes from."],
];

const absent = [
  [
    "No database",
    "Every student, bill and payment is generated in one TypeScript file at build time. Reloading returns the same invented term.",
  ],
  [
    "No Paystack integration",
    "There are no keys, no API calls and no money. Payment references are strings made up in the data file.",
  ],
  [
    "No login or permissions",
    "There is no account, no role, no session and no way in or out. The bursar's desk is a label, not a login.",
  ],
  [
    "No receipts or PDFs",
    "Nothing can be printed, downloaded or exported. What you see is the whole artefact.",
  ],
  [
    "No SMS or WhatsApp delivery",
    "The ledger does not send anything to a guardian. A real product would, and that is the hard part.",
  ],
  [
    "No payment plans or scholarships",
    "A bill is one amount. Part payments are recorded payments, not a plan, and there are no waivers or discounts.",
  ],
];

export default function About() {
  return (
    <>
      <PageHead
        kicker="Demo"
        title="About this demo"
        lede="Termly is a front-end concept of a school fees desk for a Nigerian private school. It exists to show how the screens fit together — not to represent a system anyone is running."
      />

      <div className="note warm" role="note">
        <span>
          <strong>{brand.prototypeNote}</strong> There is no database, no payment provider and no
          way to change anything.
        </span>
      </div>

      <Card className="mt-14" title="What is in the demo" pad={false}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Screen</th>
                <th>What it demonstrates</th>
              </tr>
            </thead>
            <tbody>
              {screens.map(([name, description]) => (
                <tr key={name}>
                  <td data-label="Screen">
                    <strong>{name}</strong>
                  </td>
                  <td data-label="What it demonstrates">{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid-2 mt-14">
        <Card title="What is deliberately not in it">
          <ul className="check-list">
            {absent.map(([name, description]) => (
              <li className="check-item" key={name}>
                <span className="check-no">×</span>
                <span>
                  <strong>{name}.</strong> {description}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <div className="stack">
          <Card title="Where the numbers come from">
            <div className="prose">
              <p>
                Every figure on every screen is computed from one file,{" "}
                <span className="mono">src/data/demo.ts</span>. The roll is generated once from a
                fixed seed, so the same build always shows the same numbers. No count, percentage
                or total is typed by hand.
              </p>
              <p>
                The overdue figure is not a number next to a table — it is the length of the filtered
                list you can read. The roll below it is the same data.
              </p>
            </div>
            <div className="formula-list">
              {[
                ["Term bills", `Σ ${studentRows.length} students`, naira(totals.expected)],
                [
                  "Confirmed",
                  `Σ ${payments.filter((p) => p.status === "completed").length} payments`,
                  naira(totals.collected),
                ],
                ["Outstanding", "expected − collected", naira(totals.outstanding)],
                ["Collection", "collected ÷ expected", pct(totals.rate)],
              ].map(([label, math, value]) => (
                <div className="formula-row" key={label}>
                  <div>
                    <div className="formula-label">{label}</div>
                    <div className="formula-math">{math}</div>
                  </div>
                  <div className="formula-value">{value}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="The design position">
            <div className="prose">
              <p>
                A bursar is not an engineer, and fees season is the most stressful fortnight of a
                school&apos;s year. So this is light, warm and calm: a cream page, an indigo that
                reads as ink rather than machinery, mint for money that has arrived, and rounded
                corners that feel closer to a paper ledger than a terminal.
              </p>
              <p>
                The structure is deliberately plain. Expected, collected, outstanding, overdue — then
                the roll, the batch and the ledger underneath. A bursar should be able to answer
                &ldquo;who still owes me?&rdquo; without learning the tool.
              </p>
            </div>
          </Card>

          <Card title="What is not here either">
            <div className="prose">
              <p>
                No testimonials, no client logos, no &ldquo;trusted by&rdquo; line, no download links
                and no pricing page — because none of those things exist. There is no school called
                Adebowa Grove College and no family in this roll.
              </p>
            </div>
          </Card>

          <Card title="Built with">
            <div className="prose">
              <p>
                Next.js 16.2.10 with React 19.2.4, TypeScript, hand-written CSS and a static export
                to GitHub Pages. No Tailwind, no UI kit, no chart library, no database.
              </p>
              <p>
                It is a single-page-per-route static build; the whole site is HTML, CSS and a little
                JavaScript. The <span className="mono">basePath</span> is{" "}
                <span className="mono">/termly-demo</span>, which must match the repository name for
                the stylesheet to load.
              </p>
            </div>
            <Link className="card-link" href="/">
              ← Back to today
            </Link>
          </Card>
        </div>
      </div>

      <p className="page-foot-note">
        {brand.school} is fictional. {term.label} {term.session} is invented. Nothing on this site
        is a statement about any real school, family or payment.
      </p>
    </>
  );
}
