import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ChevronLeft, ChevronRight, Download, RefreshCw } from "lucide-react";
import { apiRequest } from "../services/api";
import { downloadCsv } from "../utils/reportCsv";

const money = n => n == null ? "Unavailable" : Number(n).toLocaleString("en-IN", {
  style: "currency", currency: "INR", minimumFractionDigits: 2, maximumFractionDigits: 2
});
const label = s => String(s || "—").replaceAll("_", " ").toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
const issueLabels = {
  INVALID_ORDER_AMOUNT: "Invalid or missing order amount",
  MULTIPLE_PAYMENT_RECORDS: "Multiple payment records",
  MISSING_PAYMENT_RECORD: "Missing payment record",
  PAYMENT_AMOUNT_MISMATCH: "Payment record amount differs from order",
  PAYMENT_STATUS_MISMATCH: "Order and payment statuses disagree",
  COLLECTED_AMOUNT_MISMATCH: "Recorded receipt differs from order amount",
  MISSING_GATEWAY_REFERENCE: "Missing Razorpay payment reference",
  DUPLICATE_GATEWAY_REFERENCE: "Razorpay reference used more than once",
  DUPLICATE_COD_REFERENCE: "Verified COD UPI reference reused",
  DUPLICATE_REFUND_REFERENCE: "Completed refund reference reused",
  MULTIPLE_COLLECTED_PAYMENTS: "Multiple collected payment records",
  OVERPAYMENT: "Recorded receipts exceed order amount",
  MISSING_OR_DUPLICATE_COD_VERIFICATION: "Missing or duplicate COD verification",
  COD_PAYMENT_MISMATCH: "Verified COD amount differs from payment ledger",
  COD_AMOUNT_MISMATCH: "COD amount differs from order total",
  MULTIPLE_ACTIVE_COD_COLLECTIONS: "Multiple active COD collections",
  DELIVERED_COD_UNCOLLECTED: "Delivered COD order has no verified or pending collection",
  CANCELLED_ORDER_REFUND_DUE: "Cancelled order has recorded funds not refunded",
  FAILED_REFUND_REVIEW: "Failed refund needs review",
  FULL_REFUND_STATUS_MISMATCH: "Full refund and payment statuses disagree",
  REFUND_EXCEEDS_COLLECTED: "Recorded refunds exceed recorded receipts",
  REFUND_PAYMENT_LINK_MISMATCH: "Refund does not link to a collected payment",
  MISSING_REFUND_REFERENCE: "Missing completed refund transfer reference",
  CHARGED_REPLACEMENT_REVIEW: "Replacement has a charge or collection; review requested",
};
const issueText = code => issueLabels[code] || label(code);
const PAGE_SIZE = 100;
const EXPORT_LIMIT = 10000;

function queryFor(range, review, cursor) {
  const params = new URLSearchParams({ from: range.from, to: range.to, review, after: cursor, limit: String(PAGE_SIZE) });
  return "/reports/reconciliation?" + params.toString();
}
function ledgerRows(items) {
  return items.map(x => [x.order_number, x.order_id, x.date, x.order_status, x.payment_method, x.payment_status,
    x.order_amount, x.gross_received, x.completed_refunds, x.net_received, x.verified_cod, x.pending_cod,
    x.uncollected_order_balance, x.cancelled_refund_due, x.gateway_references, x.cod_references, x.refund_references,
    x.review_status, x.issues.map(issueText).join("; ")]);
}

export default function ReportReconciliation({ report }) {
  const range = report.filters;
  const totals = report.reconciliation;
  const [review, setReview] = useState("all");
  const [cursors, setCursors] = useState(["0"]);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState("");
  const exportController = useRef(null);
  const cursor = cursors[cursors.length - 1];

  useEffect(() => {
    const c = new AbortController();
    setData(null);
    setError("");
    setLoading(true);
    apiRequest(queryFor(range, review, cursor), { signal: c.signal })
      .then(result => { if (!Array.isArray(result.rows)) throw new Error("Invalid ledger response."); if (!c.signal.aborted) setData(result); })
      .catch(err => { if (!c.signal.aborted) setError(err.message || "Unable to load reconciliation."); })
      .finally(() => { if (!c.signal.aborted) setLoading(false); });
    return () => c.abort();
  }, [range.from, range.to, review, cursor, refresh]);

  useEffect(() => () => exportController.current?.abort(), []);

  async function exportLedger() {
    if (exporting) return;
    const controller = new AbortController();
    exportController.current = controller;
    setExporting(true);
    setExportProgress("Preparing export…");
    setError("");
    try {
      let next = "0", items = [];
      do {
        const page = await apiRequest(queryFor(range, review, next), { signal: controller.signal });
        if (controller.signal.aborted) return;
        if (!Array.isArray(page.rows)) throw new Error("Invalid ledger response.");
        items.push(...page.rows);
        if (items.length > EXPORT_LIMIT || (items.length === EXPORT_LIMIT && page.next_cursor)) {
          throw new Error("Export exceeds 10,000 orders. Select a smaller date range.");
        }
        setExportProgress(`${items.length.toLocaleString("en-IN")} orders prepared`);
        if (page.next_cursor === next) throw new Error("Reconciliation cursor did not advance. Refresh and try again.");
        next = page.next_cursor;
      } while (next);
      downloadCsv(`vib-reconciliation-${review}-${range.from}-to-${range.to}.csv`, [
        ["Internal order-cohort ledger (IST)", range.from, range.to],
        ["Current recorded data; not a bank or Razorpay settlement statement"],
        ["Rows", review === "issues" ? "Review required" : "All orders"], [],
        ["Order number", "Order ID", "Order date", "Order status", "Payment method", "Order payment status",
          "Order value", "Recorded gross receipts", "Completed refunds", "Net recorded receipts", "Verified COD",
          "Pending COD", "Uncollected order balance", "Cancelled refund due", "Razorpay payment references",
          "Verified COD references", "Completed refund references", "Review status", "Findings"],
        ...ledgerRows(items)
      ]);
      setExportProgress(`Exported ${items.length.toLocaleString("en-IN")} orders`);
    } catch (err) {
      if (!controller.signal.aborted) { setError(err.message || "Export failed."); setExportProgress(""); }
    } finally {
      if (!controller.signal.aborted) setExporting(false);
    }
  }

  const stats = [
    ["Recorded gross receipts", totals.gross_received, "Paid + fully refunded payment records"],
    ["Completed refunds", totals.completed_refunds, `${totals.completed_refund_count} refund records`],
    ["Net recorded receipts", totals.net_received, "Gross receipts minus completed refunds"],
    ["Uncollected order balance", totals.uncollected_order_balance, "Non-cancelled commercial orders"],
    ["Cancelled orders: refund due", totals.cancelled_refund_due, "Recorded funds not yet refunded"],
    ["Orders needing review", totals.issue_orders, "Review flags do not prove a bank discrepancy", true],
  ];
  return <>
    <section className="reports-card reports-section-gap">
      <div className="reports-card-head"><div><h2>Financial reconciliation</h2><p>Internal ledger for orders placed {range.from} to {range.to} (IST)</p></div></div>
      <div className="reports-recon-grid">{stats.map(([name, value, hint, count]) =>
        <div key={name}><span>{name}</span><strong>{count ? Number(value).toLocaleString("en-IN") : money(value)}</strong><small>{hint}</small></div>
      )}</div>
      <p className="reports-note">Amounts reflect current recorded payment and refund states of orders created in the selected period, including cancelled orders. These are not actual bank settlement totals. Compare references with Razorpay, cash receipts and bank/UPI statements. Test and live records cannot be separated by this report.</p>
      {totals.issue_orders > 0 && <div className="reports-recon-alert"><AlertTriangle size={18}/><span>Review {totals.issue_orders} flagged order(s). Recorded totals may contain inconsistent legacy or duplicate records. No status or amount is changed by this report.</span></div>}
    </section>
    <section className="reports-card">
      <div className="reports-card-head"><div><h2>Order-level ledger</h2><p>Read-only review · up to {PAGE_SIZE} orders per page</p></div>
        <button className="reports-recon-btn" onClick={exportLedger} disabled={exporting || loading}><Download size={16}/>{exporting ? "Exporting…" : "Export ledger CSV"}</button>
      </div>
      <div className="reports-recon-controls">
        <label>Show <select value={review} disabled={exporting} onChange={e => {setReview(e.target.value); setCursors(["0"]);}}>
          <option value="all">All orders</option><option value="issues">Review required</option>
        </select></label>
        <button type="button" className="reports-recon-btn" disabled={loading || exporting} onClick={() => setRefresh(x => x + 1)}><RefreshCw size={15}/> Refresh ledger</button>
        {exportProgress && <small role="status">{exportProgress}</small>}
      </div>
      {error && <div className="reports-error" role="alert">{error}</div>}
      {loading ? <div className="reports-empty">Loading ledger…</div> : !data?.rows.length ? <div className="reports-empty">{error ? "Ledger unavailable." : "No orders match this filter."}</div> :
        <div className="reports-table-wrap reports-table-scroll reports-ledger">
          <table className="reports-table">
            <thead><tr>{["Order", "Payment state", "Order amount", "Gross receipts", "Refunds", "Net receipts", "COD verified / pending", "References", "Reconciliation findings"].map(x => <th key={x}>{x}</th>)}</tr></thead>
            <tbody>{data.rows.map(row => <tr key={row.order_id}>
              <td><b>{row.order_number}</b><small>{row.date}</small><small>{label(row.order_status)}</small></td>
              <td>{label(row.payment_method)}<small>{label(row.payment_status)}</small></td>
              <td className="num">{money(row.order_amount)}</td>
              <td className="num">{money(row.gross_received)}</td>
              <td className="num">{money(row.completed_refunds)}</td>
              <td className="num">{money(row.net_received)}</td>
              <td>{money(row.verified_cod)}<small>Pending: {money(row.pending_cod)}</small></td>
              <td><small>Online: {row.gateway_references || "—"}</small><small>COD: {row.cod_references || "—"}</small><small>Refund: {row.refund_references || "—"}</small></td>
              <td>{row.issues.length ? <><span className="reports-recon-badge warn">Review required</span><ul>{row.issues.map(i => <li key={i}>{issueText(i)}</li>)}</ul></> : <span className="reports-recon-badge ok">No mismatch detected</span>}</td>
            </tr>)}</tbody>
          </table>
        </div>}
      <div className="reports-pager"><span>Page {cursors.length}{data?.rows ? ` · ${data.rows.length} orders` : ""}</span>
        <div className="reports-pager-controls">
          <button type="button" aria-label="Previous ledger page" disabled={cursors.length <= 1 || loading || exporting} onClick={() => setCursors(prev => prev.slice(0, -1))}><ChevronLeft size={17}/></button>
          <button type="button" aria-label="Next ledger page" disabled={!data?.next_cursor || loading || exporting} onClick={() => setCursors(prev => [...prev, data.next_cursor])}><ChevronRight size={17}/></button>
        </div>
      </div>
      <p className="reports-note">Ledger pages and exports can reflect changes made during loading. Export supports up to {EXPORT_LIMIT.toLocaleString("en-IN")} orders; narrow the date range for larger exports.</p>
    </section>
  </>;
}
