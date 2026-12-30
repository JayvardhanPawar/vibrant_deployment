import { useEffect, useMemo, useRef, useState } from "react";
import {
  BarChart3, TrendingUp, ShoppingBag, IndianRupee, Package,
  Truck, RefreshCw, Download, AlertTriangle, Search,
  ChevronLeft, ChevronRight, ChevronUp, ChevronDown,
  ArrowUp, CalendarDays
} from "lucide-react";
import Navbar from "../components/Navbar";
import { apiRequest } from "../services/api";
import "./ReportsDashboard.css";
import ReportReconciliation from "./ReportReconciliation";
import { downloadCsv, istDate } from "../utils/reportCsv";

function dateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function money(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Number(value || 0));
}

function label(value) {
  return String(value || "—")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/* ---------- display helpers (UI only) ---------- */
const PRESETS = [
  { id: "7d", label: "7 days" },
  { id: "30d", label: "30 days" },
  { id: "90d", label: "90 days" },
  { id: "month", label: "This month" },
  { id: "year", label: "This year" }
];

function rangeFor(id) {
  const today = istDate();
  const end = new Date(today + "T00:00:00Z");
  const start = new Date(end);
  if (id === "7d") start.setUTCDate(end.getUTCDate() - 6);
  else if (id === "30d") start.setUTCDate(end.getUTCDate() - 29);
  else if (id === "90d") start.setUTCDate(end.getUTCDate() - 89);
  else if (id === "month") start.setUTCDate(1);
  else if (id === "year") { start.setUTCMonth(0, 1); }
  return { from: start.toISOString().slice(0,10), to: today };
}

// Longer ranges are grouped automatically so the chart stays readable as data grows.
function autoGroup(from, to) {
  const days = Math.round(
    (new Date(`${to}T00:00:00`) - new Date(`${from}T00:00:00`)) / 86400000
  ) + 1;
  if (days <= 45) return "day";
  if (days <= 200) return "week";
  return "month";
}

function shortDate(value) {
  return new Date(`${String(value).slice(0, 10)}T00:00:00`)
    .toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

function groupSales(items, mode) {
  if (mode === "day") {
    return items.map((item) => ({
      key: String(item.date).slice(0, 10),
      label: shortDate(item.date),
      title: shortDate(item.date),
      value: Number(item.order_value || 0)
    }));
  }

  const map = new Map();
  items.forEach((item) => {
    const d = new Date(`${String(item.date).slice(0, 10)}T00:00:00`);
    let key;
    let text;
    let title;

    if (mode === "week") {
      const start = new Date(d);
      start.setDate(d.getDate() - ((d.getDay() + 6) % 7));
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      key = dateValue(start);
      text = shortDate(key);
      title = `${shortDate(key)} – ${shortDate(dateValue(end))}`;
    } else {
      key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      text = d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
      title = d.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    }

    const current = map.get(key) || { key, label: text, title, value: 0 };
    current.value += Number(item.order_value || 0);
    map.set(key, current);
  });

  return [...map.values()].sort((a, b) => a.key.localeCompare(b.key));
}

/* Searchable, sortable, paginated table. Keeps long lists short on screen. */
function PagedTable({ columns, rows, rowKey, emptyText, defaultSort, searchPlaceholder }) {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [sort, setSort] = useState(defaultSort || null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return rows;
    return rows.filter((row) =>
      columns.some((col) =>
        String(col.text ? col.text(row) : row[col.key] ?? "").toLowerCase().includes(needle)
      )
    );
  }, [rows, q, columns]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const list = [...filtered];
    list.sort((a, b) => {
      const x = a[sort.key];
      const y = b[sort.key];
      const nx = Number(x);
      const ny = Number(y);
      const result =
        Number.isFinite(nx) && Number.isFinite(ny) && x !== "" && y !== ""
          ? nx - ny
          : String(x ?? "").localeCompare(String(y ?? ""));
      return sort.dir === "asc" ? result : -result;
    });
    return list;
  }, [filtered, sort]);

  if (!rows.length) return <div className="reports-empty">{emptyText}</div>;

  const pages = Math.max(1, Math.ceil(sorted.length / size));
  const current = Math.min(page, pages);
  const startIndex = (current - 1) * size;
  const visible = sorted.slice(startIndex, startIndex + size);

  function toggleSort(key) {
    setPage(1);
    setSort((old) =>
      old && old.key === key
        ? { key, dir: old.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "desc" }
    );
  }

  return (
    <div className="reports-paged">
      {rows.length > 5 && (
        <label className="reports-search">
          <Search size={17} />
          <input
            value={q}
            onChange={(e) => { setQ(e.target.value); setPage(1); }}
            placeholder={searchPlaceholder || "Search…"}
          />
        </label>
      )}

      <div className="reports-table-wrap reports-table-scroll">
        <table className="reports-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} className={col.numeric ? "num" : ""}>
                  <button type="button" onClick={() => toggleSort(col.key)}>
                    {col.label}
                    {sort?.key === col.key
                      ? (sort.dir === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />)
                      : null}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.length ? visible.map((row) => (
              <tr key={rowKey(row)}>
                {columns.map((col) => (
                  <td key={col.key} className={col.numeric ? "num" : ""}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            )) : (
              <tr><td colSpan={columns.length} className="reports-no-match">No matching results.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="reports-pager">
        <span>
          {sorted.length
            ? `Showing ${startIndex + 1}–${Math.min(startIndex + size, sorted.length)} of ${sorted.length}`
            : "0 results"}
        </span>

        {sorted.length > 10 && (
          <div className="reports-pager-controls">
            <select
              value={size}
              onChange={(e) => { setSize(Number(e.target.value)); setPage(1); }}
              aria-label="Rows per page"
            >
              <option value={10}>10 / page</option>
              <option value={25}>25 / page</option>
              <option value={50}>50 / page</option>
            </select>
            <button type="button" disabled={current <= 1} onClick={() => setPage(current - 1)} aria-label="Previous page">
              <ChevronLeft size={17} />
            </button>
            <strong>{current} / {pages}</strong>
            <button type="button" disabled={current >= pages} onClick={() => setPage(current + 1)} aria-label="Next page">
              <ChevronRight size={17} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ReportsDashboard() {
  const initialRange = useMemo(() => rangeFor("30d"), []);
  const initialTo = istDate();
  const [from, setFrom] = useState(initialRange.from);
  const [to, setTo] = useState(initialRange.to);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // UI-only state
  const [tab, setTab] = useState("overview");
  const [preset, setPreset] = useState("30d");
  const [groupBy, setGroupBy] = useState("day");
  const [showTop, setShowTop] = useState(false);
  const filterRef = useRef(null);
  const chartRef = useRef(null);
  const requestRef = useRef(null);

  async function loadReports(range) {
    const rangeFrom = range?.from ?? from;
    const rangeTo = range?.to ?? to;

    if (!rangeFrom || !rangeTo || rangeFrom > rangeTo || rangeTo > istDate() ||
        (Date.parse(rangeTo) - Date.parse(rangeFrom)) / 86400000 + 1 > 366) {
      setError("Select a valid date range of up to 366 days, ending today or earlier.");
      return;
    }

    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest(
        `/reports/summary?from=${encodeURIComponent(rangeFrom)}&to=${encodeURIComponent(rangeTo)}`,
        { signal: controller.signal }
      );
      if (controller.signal.aborted) return;
      if (!data.reconciliation) throw new Error("Install the Phase 5 backend reports files first.");
      setReport(data);
      setGroupBy(autoGroup(rangeFrom, rangeTo));
    } catch (err) {
      if (!controller.signal.aborted) setError(err.message || "Unable to load reports.");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    loadReports();
    return () => requestRef.current?.abort();
    // Initial load only; filters are applied using the Apply Filters button.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function applyPreset(id) {
    const range = rangeFor(id);
    setPreset(id);
    setFrom(range.from);
    setTo(range.to);
    loadReports(range);
  }

  const chartData = useMemo(
    () => groupSales(report?.daily_sales || [], groupBy),
    [report, groupBy]
  );

  const maxDailySales = Math.max(1, ...chartData.map((item) => item.value));

  const salesStats = useMemo(() => {
    const items = report?.daily_sales || [];
    const total = items.reduce((sum, item) => sum + Number(item.order_value || 0), 0);
    const best = items.reduce(
      (top, item) => (Number(item.order_value || 0) > Number(top?.order_value || 0) ? item : top),
      null
    );
    return {
      total,
      average: items.length ? total / items.length : 0,
      best
    };
  }, [report]);

  // Show the newest bars first when a long range scrolls horizontally.
  useEffect(() => {
    const el = chartRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [chartData, tab, report]);

  const appliedRange = report?.filters || { from, to };

  function exportReport() {
    if (!report || loading || error) return;
    const r = report.reconciliation;
    const rows = [
      ["Vib_Ecom Admin Report — order cohort (IST)"],
      ["From", appliedRange.from, "To", appliedRange.to],
      ["Current order/payment/refund states; not settlement or transaction-date totals"],
      ["Generated at (UTC)", report.generated_at], [],
      ["Metric", "Value"],
      ["Total orders", report.sales.total_orders],
      ["Cancelled orders", report.sales.cancelled_orders],
      ["Replacement orders", report.sales.replacement_orders],
      ["Commercial order value", report.sales.order_value],
      ["Average commercial order value", report.sales.average_order_value],
      ["Recorded gross receipts", r.gross_received],
      ["Razorpay recorded receipts", r.online_received],
      ["COD recorded receipts", r.cod_received],
      ["Other recorded receipts", r.other_received],
      ["Completed refunds", r.completed_refunds],
      ["Net recorded receipts", r.net_received],
      ["Refunds processing", r.processing_refunds],
      ["Refunds failed", r.failed_refunds],
      ["Uncollected order balance", r.uncollected_order_balance],
      ["Cancelled orders refund due", r.cancelled_refund_due],
      ["Orders needing review", r.issue_orders], [],
      ["COD collection attempts", report.cod_collections.total],
      ["Verified COD", report.cod_collections.verified_amount],
      ["Verified cash", report.cod_collections.verified_cash],
      ["Verified UPI", report.cod_collections.verified_upi],
      ["Awaiting verification", report.cod_collections.pending_amount],
      ["Pending verification count", report.cod_collections.pending_verifications],
      ["Rejected collection amount (not receipts)", report.cod_collections.rejected_amount], [],
      ["Order date", "Orders", "Commercial order value", "Gross receipts", "Completed refunds", "Net receipts"],
      ...report.daily_sales.map(d => [d.date,d.total_orders,d.order_value,d.gross_received,d.completed_refunds,d.collected_revenue]), [],
      ["Order Status", "Orders"],
      ...report.order_statuses.map(item => [label(item.status), item.total]), [],
      ["Payment Method (order)", "Payment Status (order)", "Orders", "Order amount (not receipts)"],
      ...report.payments.map(item => [label(item.payment_method), label(item.payment_status),item.total_orders,item.amount]), [],
      ["Top Products", "Ordered units", "Merchandise order value"],
      ...report.top_products.map(item => [item.product_name, item.units_sold,item.sales_value]), [],
      ["Inventory snapshot", "Count"],
      ...Object.entries(report.products), [],
      ["Delivery Staff", "Assigned Orders", "Delivered", "Active"],
      ...report.delivery.map(item => [item.full_name,item.assigned_orders,item.delivered_orders,item.active_orders])
    ];
    downloadCsv(`vib-ecom-admin-report-${appliedRange.from}-to-${appliedRange.to}.csv`, rows);
  }

  const tabs = report ? [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "products", label: "Products", icon: Package, count: report.top_products.length },
    { id: "payments", label: "Payments & COD", icon: IndianRupee },
    { id: "reconciliation", label: "Reconciliation", icon: AlertTriangle, count: report.reconciliation.issue_orders },
    { id: "delivery", label: "Delivery", icon: Truck, count: report.delivery.length }
  ] : [];

  const groupNames = { day: "Daily", week: "Weekly", month: "Monthly" };

  return (
    <div className="reports-page">
      <Navbar admin />

      <main className="reports-wrap">
        <header className="reports-heading">
          <div>
            <span className="reports-eyebrow">ADMIN ANALYTICS</span>
            <h1>Reports Dashboard</h1>
            <p>Monitor sales, orders, products, payments and delivery performance.</p>
          </div>
          <button className="reports-export" onClick={exportReport} disabled={!report || loading || !!error}>
            <Download size={17} /> Export CSV
          </button>
        </header>

        <section className="reports-filter" ref={filterRef}>
          <div className="reports-presets" role="group" aria-label="Quick date ranges">
            {PRESETS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={preset === item.id ? "active" : ""}
                onClick={() => applyPreset(item.id)}
                disabled={loading}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="reports-filter-row">
            <div>
              <label htmlFor="report-from">From date</label>
              <input id="report-from" type="date" value={from} max={to}
                onChange={(e) => { setFrom(e.target.value); setPreset("custom"); }} />
            </div>
            <div>
              <label htmlFor="report-to">To date</label>
              <input id="report-to" type="date" value={to} min={from} max={initialTo}
                onChange={(e) => { setTo(e.target.value); setPreset("custom"); }} />
            </div>
            <button onClick={() => loadReports()} disabled={loading}>
              <RefreshCw size={16} className={loading ? "reports-spin" : ""} />
              {loading ? "Loading..." : "Apply Filters"}
            </button>
          </div>
        </section>

        {error && <div className="reports-error" role="alert"><AlertTriangle size={18} /> {error}{report ? " Showing the last successfully loaded date range." : ""}</div>}

        {loading && !report ? (
          <div className="reports-loading">Loading report data from database...</div>
        ) : report ? (
          <>
            <section className="reports-kpis">
              <article className="reports-kpi">
                <span className="reports-kpi-icon red"><IndianRupee size={21} /></span>
                <div><small>Net recorded receipts</small><strong>{money(report.reconciliation.net_received)}</strong><em>Gross payments minus completed refunds</em></div>
              </article>
              <article className="reports-kpi">
                <span className="reports-kpi-icon purple"><TrendingUp size={21} /></span>
                <div><small>Order Value</small><strong>{money(report.sales.order_value)}</strong><em>Excludes cancelled and replacement orders</em></div>
              </article>
              <article className="reports-kpi">
                <span className="reports-kpi-icon blue"><ShoppingBag size={21} /></span>
                <div><small>Total Orders</small><strong>{report.sales.total_orders}</strong><em>{report.sales.cancelled_orders} cancelled</em></div>
              </article>
              <article className="reports-kpi">
                <span className="reports-kpi-icon green"><Package size={21} /></span>
                <div><small>Average Order Value</small><strong>{money(report.sales.average_order_value)}</strong><em>Commercial orders with known totals</em></div>
              </article>
            </section>

            <p className="reports-note">Showing orders placed {appliedRange.from} to {appliedRange.to} (IST), with current ledger statuses. Financial totals are internal records, not bank settlements.</p>
            {/* Sticky section tabs: one section at a time instead of one very long page */}
            <nav className="reports-tabs" aria-label="Report sections">
              <div className="reports-tablist" role="tablist">
                {tabs.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={tab === item.id}
                      className={tab === item.id ? "active" : ""}
                      onClick={() => setTab(item.id)}
                    >
                      <Icon size={17} />
                      {item.label}
                      {item.count != null && <em>{item.count}</em>}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="reports-range-chip"
                onClick={() => filterRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
                title="Change date range"
              >
                <CalendarDays size={16} />
                {shortDate(appliedRange.from)} – {shortDate(appliedRange.to)}
                <span>Change</span>
              </button>
            </nav>

            {tab === "overview" && (
              <section className="reports-grid reports-grid-main">
                <article className="reports-card reports-wide">
                  <div className="reports-card-head">
                    <div><h2>Sales overview</h2><p>Order value by order date</p></div>
                    <span className="reports-period">{appliedRange.from} – {appliedRange.to}</span>
                  </div>

                  {report.daily_sales.length > 0 && (
                    <>
                      <div className="reports-mini-stats">
                        <div><span>Total in range</span><strong>{money(salesStats.total)}</strong></div>
                        <div><span>Average / order day</span><strong>{money(salesStats.average)}</strong></div>
                        <div>
                          <span>Best day</span>
                          <strong>{money(salesStats.best?.order_value)}</strong>
                          <small>{salesStats.best ? shortDate(salesStats.best.date) : ""}</small>
                        </div>
                      </div>

                      <div className="reports-segment" role="group" aria-label="Group chart by">
                        {Object.entries(groupNames).map(([id, name]) => (
                          <button
                            key={id}
                            type="button"
                            className={groupBy === id ? "active" : ""}
                            onClick={() => setGroupBy(id)}
                          >
                            {name}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {chartData.length ? (
                    <div className="reports-chart" ref={chartRef}>
                      {chartData.map((item) => {
                        const height = item.value > 0 ? Math.max(4, (item.value / maxDailySales) * 100) : 0;
                        return (
                          <div className="reports-chart-col" key={item.key} title={`${item.title}: ${money(item.value)}`}>
                            <div className="reports-chart-value">{money(item.value)}</div>
                            <div className="reports-bar-track"><div className="reports-bar" style={{ height: `${height}%` }} /></div>
                            <span>{item.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  ) : <div className="reports-empty">No orders found for this date range.</div>}
                  <div className="reports-chart-legend"><i /> Order value (excluding cancelled and replacement orders){chartData.length > 12 ? " · scroll sideways for more" : ""}</div>
                </article>

                <article className="reports-card">
                  <div className="reports-card-head"><div><h2>Order status</h2><p>Order count by current status</p></div></div>
                  <div className="reports-status-list">
                    {report.order_statuses.length ? report.order_statuses.map((item) => (
                      <div className="reports-status-row" key={item.status}>
                        <span>{label(item.status)}</span><strong>{item.total}</strong>
                      </div>
                    )) : <div className="reports-empty">No order data available.</div>}
                  </div>
                </article>
              </section>
            )}

            {tab === "products" && (
              <>
                <section className="reports-card reports-section-gap">
                  <div className="reports-card-head"><div><h2>Product inventory</h2><p>Current catalogue and stock status</p></div></div>
                  <div className="reports-inventory-grid reports-inventory-wide">
                    <div><strong>{report.products.total}</strong><span>Total products</span></div>
                    <div><strong>{report.products.published}</strong><span>Published</span></div>
                    <div><strong>{report.products.unpublished}</strong><span>Unpublished</span></div>
                    <div className="warning"><strong>{report.products.low_stock}</strong><span>Low stock (1–5)</span></div>
                    <div className="danger"><strong>{report.products.out_of_stock}</strong><span>Out of stock</span></div>
                  </div>
                  <p className="reports-note">Inventory counts show the current product catalogue, not only products changed during the selected period.</p>
                </section>

                <section className="reports-card">
                  <div className="reports-card-head"><div><h2>Top ordered products</h2><p>Non-cancelled commercial order items · click a column to sort</p></div></div>
                  <PagedTable
                    rows={report.top_products}
                    rowKey={(item) => `${item.product_id}-${item.product_name}`}
                    emptyText="No product sales found for this period."
                    searchPlaceholder="Search products…"
                    defaultSort={{ key: "sales_value", dir: "desc" }}
                    columns={[
                      { key: "product_name", label: "Product" },
                      { key: "units_sold", label: "Ordered units", numeric: true },
                      { key: "sales_value", label: "Merchandise value", numeric: true, render: (item) => money(item.sales_value), text: (item) => money(item.sales_value) }
                    ]}
                  />
                </section>
              </>
            )}

            {tab === "payments" && (
              <>
                <section className="reports-card reports-section-gap">
                  <div className="reports-card-head"><div><h2>Recorded payments and refunds</h2><p>Current ledger amounts for this order cohort</p></div></div>
                  <div className="reports-recon-grid">
                    {[
                      ["Razorpay gross receipts", report.reconciliation.online_received],
                      ["COD gross receipts", report.reconciliation.cod_received],
                      ["Other gross receipts", report.reconciliation.other_received],
                      ["Completed refunds", report.reconciliation.completed_refunds],
                      ["Processing refunds", report.reconciliation.processing_refunds],
                      ["Failed refunds", report.reconciliation.failed_refunds]
                    ].map(([name,value]) => <div key={name}><span>{name}</span><strong>{money(value)}</strong></div>)}
                  </div>
                  <p className="reports-note">COD verification is evidence for the COD payment record, not additional revenue. Processing or failed refunds are not deducted from gross receipts.</p>
                </section>
                <section className="reports-card reports-section-gap">
                  <div className="reports-card-head"><div><h2>COD collections</h2><p>Collection attempts for orders placed in the selected period</p></div></div>
                  <div className="reports-cod-summary reports-cod-row">
                    <div><span>Verified amount</span><strong>{money(report.cod_collections.verified_amount)}</strong></div>
                    <div><span>Verified cash</span><strong>{money(report.cod_collections.verified_cash)}</strong></div>
                    <div><span>Verified UPI</span><strong>{money(report.cod_collections.verified_upi)}</strong></div>
                    <div><span>Pending amount</span><strong>{money(report.cod_collections.pending_amount)}</strong></div>
                    <div><span>Pending verifications</span><strong>{report.cod_collections.pending_verifications}</strong></div>
                    <div><span>Rejected attempts</span><strong>{report.cod_collections.rejected_count}</strong></div>
                  </div>
                </section>

                <section className="reports-card">
                  <div className="reports-card-head"><div><h2>Order payment-state breakdown</h2><p>Order amounts grouped by current payment state; these are not collected receipts</p></div></div>
                  <PagedTable
                    rows={report.payments}
                    rowKey={(item) => `${item.payment_method}-${item.payment_status}`}
                    emptyText="No orders found."
                    searchPlaceholder="Search payments…"
                    defaultSort={{ key: "amount", dir: "desc" }}
                    columns={[
                      { key: "payment_method", label: "Method", render: (item) => label(item.payment_method), text: (item) => label(item.payment_method) },
                      { key: "payment_status", label: "Payment status", render: (item) => label(item.payment_status), text: (item) => label(item.payment_status) },
                      { key: "total_orders", label: "Orders", numeric: true },
                      { key: "amount", label: "Order amount", numeric: true, render: (item) => money(item.amount), text: (item) => money(item.amount) }
                    ]}
                  />
                </section>
              </>
            )}

            {tab === "reconciliation" && <ReportReconciliation key={report.generated_at} report={report} />}

            {tab === "delivery" && (
              <section className="reports-card">
                <div className="reports-card-head">
                  <div><h2>Delivery performance</h2><p>Current assignments for orders placed in the selected period · click a column to sort</p></div>
                  <Truck size={22} />
                </div>
                <PagedTable
                  rows={report.delivery}
                  rowKey={(item) => item.staff_id}
                  emptyText="No delivery staff records found."
                  searchPlaceholder="Search delivery staff…"
                  defaultSort={{ key: "assigned_orders", dir: "desc" }}
                  columns={[
                    { key: "full_name", label: "Staff" },
                    { key: "assigned_orders", label: "Assigned", numeric: true },
                    { key: "delivered_orders", label: "Delivered", numeric: true },
                    { key: "active_orders", label: "Active", numeric: true }
                  ]}
                />
              </section>
            )}
          </>
        ) : null}
      </main>

      {showTop && (
        <button
          type="button"
          className="reports-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}