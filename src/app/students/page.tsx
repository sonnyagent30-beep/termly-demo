import { Card, PageHead } from "@/components/ui";
import Roster from "@/components/Roster";
import { ACCEPTANCE, LEVY, studentRows, term, totals } from "@/data/demo";
import { naira, pct } from "@/lib/format";

export const metadata = { title: "Students" };

export default function Students() {
  return (
    <>
      <PageHead
        kicker="Roll · term bills"
        title="Students and what they owe"
        lede={`${totals.students} students across ${totals.classCount} classes. ${naira(
          totals.expected,
        )} is billed for ${term.label}; ${pct(totals.rate)} of it has landed, leaving ${naira(
          totals.outstanding,
        )} outstanding.`}
      />

      <Card
        title="Term roll"
        meta={`${totals.students} students · ${totals.owing} with a balance`}
        pad={false}
      >
        <Roster rows={studentRows} />
      </Card>

      <Card className="mt-14" title="How each term bill is built">
        <div className="grid-3-notes">
          <div>
            <div className="batch-k">Tuition</div>
            <p className="prose-line">
              Set per class, from Primary 4 to SS2. It is the largest line and the one guardians
              ask about.
            </p>
          </div>
          <div>
            <div className="batch-k">Levy</div>
            <p className="prose-line">
              A flat {naira(LEVY)} per student, for the things a class cannot itemise: utilities,
              staff costs, upkeep.
            </p>
          </div>
          <div>
            <div className="batch-k">Books and acceptance</div>
            <p className="prose-line">
              Books are priced per class. The {naira(ACCEPTANCE)} acceptance fee applies once, to
              the {totals.newStudents} students new this session.
            </p>
          </div>
        </div>
      </Card>
    </>
  );
}
