import { Card, PageHead } from "@/components/ui";
import BillPreview from "@/components/BillPreview";
import { ACCEPTANCE, LEVY, term, totals } from "@/data/demo";
import { naira } from "@/lib/format";

export const metadata = { title: "Billing" };

export default function Billing() {
  return (
    <>
      <PageHead
        kicker="Billing · preview"
        title="Generate a term bill"
        lede={`Build the ${term.label} batch for one class or the whole school. Termly works out each bill in front of you — the same ${naira(
          totals.expected,
        )} the roll already carries — and stops before creating anything.`}
      />

      <Card title="The batch" meta="Preview · nothing is created" pad={false}>
        <BillPreview />
      </Card>

      <div className="grid-2 mt-14">
        <Card title="What a real run would do">
          <ol className="steps">
            <li>
              <strong>Create the invoices.</strong> One per student, stamped with the{" "}
              {term.label} due date.
            </li>
            <li>
              <strong>Send the payment link.</strong> A Paystack link per bill, delivered by SMS and
              WhatsApp.
            </li>
            <li>
              <strong>Reconcile.</strong> Confirmed payments land in the ledger and each balance
              falls.
            </li>
          </ol>
        </Card>

        <Card title="Why it stops here">
          <div className="prose">
            <p>
              No invoice is written, no message is sent and no money moves. A button that could
              really bill {totals.students} families is exactly the kind of button a bursar should
              not meet in a demo.
            </p>
            <p>
              The lines below are the ones the roll already uses: tuition by class, a flat{" "}
              {naira(LEVY)} levy, books, and the {naira(ACCEPTANCE)} acceptance fee for new
              students.
            </p>
          </div>
        </Card>
      </div>
    </>
  );
}
