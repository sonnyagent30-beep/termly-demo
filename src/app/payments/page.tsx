import { Badge, Card, PageHead, Stat, paymentTone } from "@/components/ui";
import { payments, term, totals } from "@/data/demo";
import { naira, shortDate } from "@/lib/format";

export const metadata = { title: "Payments" };

const SHOWN = 60;

export default function Payments() {
  const confirmed = payments.filter((payment) => payment.status === "completed").length;
  const shown = payments.slice(0, SHOWN);

  return (
    <>
      <PageHead
        kicker="Ledger · Paystack"
        title="Payments"
        lede={`${payments.length} payment attempts since ${term.label} opened: ${confirmed} confirmed, ${totals.pendingCount} awaiting confirmation and ${totals.failedCount} failed. Only confirmed payments count as collected.`}
      />

      <div className="kpi-grid three">
        <Stat
          label="Confirmed"
          value={naira(totals.collected)}
          accent="mint"
          foot={
            <>
              {confirmed} of {payments.length} attempts · counted as collected.
            </>
          }
        />
        <Stat
          label="Pending confirmation"
          value={naira(totals.pendingTotal)}
          accent="amber"
          foot={
            <>
              {totals.pendingCount} payments initiated, not yet confirmed by the provider.
            </>
          }
        />
        <Stat
          label="Failed"
          value={naira(totals.failedTotal)}
          accent="red"
          foot={`${totals.failedCount} attempts declined · each needs a new payment link.`}
        />
      </div>

      <Card
        className="mt-14"
        title="Payment ledger"
        meta={`Latest ${shown.length} of ${payments.length} attempts`}
        pad={false}
      >
        <div className="card-body">
          <div className="table-wrap scroll-y">
            <table className="stack">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Method</th>
                  <th className="num">Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((payment) => (
                  <tr key={payment.ref}>
                    <td className="primary" data-label="Reference">
                      <span className="mono">{payment.ref}</span>
                    </td>
                    <td data-label="Student">
                      {payment.studentName}
                      <span className="cell-sub">{payment.studentId}</span>
                    </td>
                    <td data-label="Class">{payment.className}</td>
                    <td data-label="Method">{payment.method}</td>
                    <td className="num" data-label="Amount">
                      {naira(payment.amount)}
                    </td>
                    <td data-label="Date">{shortDate(payment.date)}</td>
                    <td data-label="Status">
                      <Badge tone={paymentTone(payment.status)}>
                        {payment.status === "completed"
                          ? "Confirmed"
                          : payment.status === "pending"
                            ? "Pending"
                            : "Failed"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="totals-row">
            <span>
              Confirmed <b>{naira(totals.collected)}</b>
            </span>
            <span>
              Pending <b>{naira(totals.pendingTotal)}</b>
            </span>
            <span>
              Failed <b>{naira(totals.failedTotal)}</b>
            </span>
            <span>
              Attempts <b>{payments.length}</b>
            </span>
          </div>
        </div>
      </Card>

      <Card className="mt-14" title="How reconciliation is counted here">
        <div className="prose">
          <p>
            A payment has one of three states. <strong>Confirmed</strong> money is added to what the
            student has paid, and the balance on the roll falls.{" "}
            <strong>Pending</strong> means a payment was initiated but the provider has not confirmed
            it, so it is held out of collected totals. <strong>Failed</strong> means the attempt was
            declined and nothing arrived; the balance stays where it was.
          </p>
          <p>
            That is why the {naira(totals.pendingTotal)} shown as pending does not appear in the{" "}
            {naira(totals.collected)} collected figure, and why {totals.overdue} accounts can still
            be past due with money in flight.
          </p>
        </div>
      </Card>
    </>
  );
}
