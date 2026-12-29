import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";
import Navbar from "../components/Navbar";

const statuses = [
  "all", "requested", "pickup_pending", "pickup_assigned", "picked_up",
  "in_transit", "received_at_warehouse", "inspection_failed", "refund_pending",
  "refund_processing", "replacement_pending", "replacement_delivered", "completed", "rejected"
];

const label = value =>
  String(value || "—").replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());

const money = value =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;

const IST_TIME_ZONE = "Asia/Kolkata";

function parseISTDate(value) {
  if (value == null || value === "") return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  const raw = String(value).trim();
  if (!raw) return null;
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(raw);
  const hasTimezone = /[T ]\d{2}:\d{2}.*(?:Z|[+-]\d{2}:?\d{2})$/i.test(raw);
  const normalized = dateOnly ? `${raw}T00:00:00` : raw.includes("T") ? raw : raw.replace(" ", "T");
  const date = new Date(hasTimezone ? normalized : `${normalized}+05:30`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatISTDateTime(value) {
  const date = parseISTDate(value);
  return date ? new Intl.DateTimeFormat("en-IN", {
    timeZone: IST_TIME_ZONE,
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date) : "—";
}

const dateTime = formatISTDateTime;

// Calendar day (YYYY-MM-DD) in India time.
const getISTDateKey = value => {
  const date = parseISTDate(value);
  return date ? new Intl.DateTimeFormat("en-CA", { timeZone: IST_TIME_ZONE }).format(date) : "";
};

const returnValue = item => item.refund_estimate == null ? null : Number(item.refund_estimate);
const returnValueLabel = item => returnValue(item) == null ? "Unavailable" : money(returnValue(item));

const badgeClass = status =>
  ["completed", "replacement_delivered"].includes(status) ? "completed"
    : status === "rejected" || status === "inspection_failed" ? "" : "open-state";

const css = `
.cod{--red:#d7192d;--dark:#8f1020;--line:#f3d3d7;--ink:#321418;--muted:#8a5f65;--soft:#fff5f6;min-height:100vh;background:#fff;color:var(--ink);font:14px "DM Sans",system-ui,sans-serif}
.cod *{box-sizing:border-box}
.cod-wrap{max-width:1200px;margin:auto;padding:28px 22px 70px}

.cod-head{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:18px;padding:24px 26px;border-radius:18px;background:linear-gradient(130deg,#e11d2e,#8f1020);color:#fff}
.cod-eyebrow{font-size:11px;font-weight:800;letter-spacing:.14em}
.cod-head h1{font-size:clamp(23px,3vw,30px);letter-spacing:-.02em;margin:5px 0 4px}
.cod-head p{margin:0;color:#ffe8eb}
.cod-refresh{border:0;background:#fff;border-radius:10px;padding:10px 16px;font:inherit;font-weight:800;color:var(--red);cursor:pointer}
.cod-refresh:hover{background:var(--soft)}
.cod-refresh:disabled{opacity:.7;cursor:wait}

.cod-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:18px}
.cod-stat{text-align:left;background:#fff;border:1px solid var(--line);border-radius:14px;padding:15px 17px;font:inherit;color:inherit;cursor:pointer}
.cod-stat:hover{border-color:var(--red)}
.cod-stat span{display:block;color:var(--muted);font-size:12px;font-weight:700}
.cod-stat strong{display:block;font-size:22px;margin:7px 0 2px;color:var(--red);overflow-wrap:anywhere}
.cod-stat small{color:var(--muted)}
.cod-stat.active{background:var(--red);border-color:var(--red)}
.cod-stat.active span,.cod-stat.active strong,.cod-stat.active small{color:#fff}

.cod-panel{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden}
.cod-controls{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:12px;border-bottom:1px solid var(--line)}
.cod-tabs{display:flex;gap:3px;flex-wrap:wrap;background:var(--soft);padding:4px;border-radius:11px}
.cod-tabs button{border:0;background:transparent;border-radius:8px;padding:8px 13px;font:inherit;font-weight:700;color:var(--muted);cursor:pointer}
.cod-tabs button.active{background:var(--red);color:#fff}
.cod-tabs button{font-size:12px}
.cod-search{width:320px;max-width:100%;padding:10px 13px;border:1px solid var(--line);border-radius:10px;font:inherit;background:#fff}
.cod-search:focus,.cod-review textarea:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}

.cod-dates{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap;padding:12px;border-bottom:1px solid var(--line)}
.cod-field{display:flex;flex-direction:column;gap:5px;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.cod-field input{height:40px;min-width:160px;padding:0 11px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font:14px "DM Sans",system-ui,sans-serif}
.cod-field input:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}
.cod-quick{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto}
.cod-quick button{height:40px;border:1px solid var(--line);background:#fff;border-radius:10px;padding:0 13px;font:inherit;font-size:13px;font-weight:700;color:var(--muted);cursor:pointer}
.cod-quick button.active{background:var(--red);border-color:var(--red);color:#fff}

.cod-row{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1.1fr) minmax(0,1.1fr) 100px 170px 100px 16px;gap:14px;align-items:center;padding:0 18px}
.cod-columns{min-height:36px;background:var(--soft);color:var(--dark);font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;border-bottom:1px solid var(--line)}
.cod-item+.cod-item{border-top:1px solid var(--line)}
.cod-summary{width:100%;min-height:54px;border:0;background:#fff;text-align:left;color:inherit;font:inherit;cursor:pointer}
.cod-summary:hover{background:var(--soft)}
.cod-summary:focus-visible{outline:2px solid var(--red);outline-offset:-2px}
.cod-item.open .cod-summary{background:var(--soft);box-shadow:inset 3px 0 0 var(--red)}
.cod-cell{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cod-order{font-weight:800}
.cod-muted{color:var(--muted);font-size:13px}
.cod-method{text-transform:uppercase;font-size:12px;font-weight:700;color:var(--muted)}
.cod-amount{text-align:right;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
.cod-badge{display:inline-block;font-size:12px;font-weight:800;text-transform:capitalize;border-radius:20px;padding:3px 11px;border:1px solid var(--red);background:#fff;color:var(--red)}
.cod-badge.open-state{background:#ffe3e6;border-color:#ffe3e6;color:var(--dark)}
.cod-badge.completed{background:var(--red);color:#fff}
.cod-badge{white-space:nowrap}
.cod-chevron{width:8px;height:8px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(45deg);transition:transform .15s}
.cod-item.open .cod-chevron{transform:rotate(225deg)}

.cod-details{padding:18px;background:var(--soft);border-top:1px solid var(--line)}
.cod-groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.cod-group{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 15px;min-width:0}
.cod-group h3{margin:0 0 8px;font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:var(--dark)}
.cod-group dl{margin:0}
.cod-group dl div{display:flex;justify-content:space-between;gap:14px;padding:6px 0;border-top:1px solid var(--line)}
.cod-group dt{color:var(--muted);font-size:12px;flex-shrink:0}
.cod-group dd{margin:0;font-size:13px;font-weight:700;text-align:right;min-width:0;overflow-wrap:anywhere}
.cod-note{margin-top:12px;padding:11px 14px;background:#fff;border:1px solid var(--line);border-left:3px solid var(--red);border-radius:8px;line-height:1.5;overflow-wrap:anywhere}
.cod-note b{display:block;color:var(--dark);font-size:12px}
.cod-review{margin-top:14px}
.cod-review textarea{width:100%;min-height:72px;padding:11px;border:1px solid var(--line);border-radius:10px;font:inherit;resize:vertical;background:#fff}
.cod-field-error{margin:5px 0 0;color:#a71928;font-weight:700;font-size:13px}
.cod-footer{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:14px}
.cod-actions{display:flex;gap:9px;flex-wrap:wrap}
.cod-btn{border:1px solid transparent;border-radius:10px;padding:10px 16px;font:inherit;font-weight:800;cursor:pointer}
.cod-btn:disabled{opacity:.55;cursor:not-allowed}
.cod-verify{background:var(--red);color:#fff}
.cod-reject{background:#fff;color:var(--red);border-color:var(--red)}
.cod-link{color:var(--red);font-weight:800;text-decoration:none;margin-left:auto}
.cod-link:hover{text-decoration:underline}

.cod-alert,.cod-success{padding:12px 15px;border-radius:12px;margin:0 0 14px;border:1px solid var(--line);background:var(--soft);color:var(--dark)}
.cod-alert{border-color:var(--red)}
.cod-empty{margin:0;padding:48px 18px;text-align:center;color:var(--muted)}

@media(max-width:900px){
 .cod-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
 .cod-row{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 160px 90px 16px;gap:10px}
 .cod-hide-md{display:none}
 .cod-groups{grid-template-columns:1fr}
}
@media(max-width:600px){
 .cod-wrap{padding:18px 12px 50px}
 .cod-controls,.cod-search,.cod-field,.cod-field input{width:100%}
 .cod-quick{margin-left:0}
 .cod-columns{display:none}
 .cod-tabs{width:100%;flex-wrap:nowrap;overflow-x:auto}
 .cod-tabs button{white-space:nowrap}
 .cod-row{grid-template-columns:minmax(0,1fr) auto auto 14px;gap:9px;padding:0 13px}
 .cod-hide-sm{display:none}
 .cod-details{padding:12px}
 .cod-actions,.cod-actions .cod-btn{width:100%}
}
`;

function DetailGroup({ title, rows }) {
  return (
    <div className="cod-group">
      <h3>{title}</h3>
      <dl>
        {rows.map(([name, value], index) => (
          <div key={`${name}-${index}`}>
            <dt>{name}</dt>
            <dd>{value || "—"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function AdminReturns() {
  const [returns, setReturns] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest("/orders/admin/returns");
      setReturns(data.returns || []);
    } catch (e) {
      setError(e.message || "Unable to load return requests");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Filter by requested date, using the IST calendar day.
  const dated = returns.filter(item => {
    if (!from && !to) return true;
    const day = getISTDateKey(item.requested_at);
    return day !== "" && (!from || day >= from) && (!to || day <= to);
  });

  const byStatus = status =>
    status === "all" ? dated : dated.filter(item => item.return_status === status);

  const today = getISTDateKey(new Date());
  const daysAgo = n => getISTDateKey(new Date(Date.now() - n * 24 * 60 * 60 * 1000));
  const ranges = [
    ["All time", "", ""],
    ["Today", today, today],
    ["Last 7 days", daysAgo(6), today],
    ["Last 30 days", daysAgo(29), today]
  ];

  const q = search.trim().toLowerCase();
  const visible = byStatus(filter).filter(item =>
    [
      item.return_number,
      item.order_number,
      item.customer_name,
      item.customer_mobile,
      item.delivery_staff_name,
      item.replacement_tracking_number
    ].some(value => String(value || "").toLowerCase().includes(q))
  );

  const cards = [
    ["all", "Total returns"],
    ["requested", "New requests"],
    ["completed", "Completed"],
    ["rejected", "Rejected"]
  ];

  return (
    <div className="cod">
      <style>{css}</style>
      <Navbar admin />
      <main className="cod-wrap">
        <header className="cod-head">
          <div>
            <span className="cod-eyebrow">REVERSE LOGISTICS</span>
            <h1>Return Management</h1>
            <p>Review return requests, pickups, warehouse receipt, refunds and replacements.</p>
          </div>
          <div className="cod-actions">
            <Link className="cod-refresh" style={{ textDecoration: "none" }} to="/admin/orders">
              Order Management
            </Link>
            <button type="button" className="cod-refresh" onClick={load} disabled={loading}>
              {loading ? "Refreshing…" : "↻ Refresh"}
            </button>
          </div>
        </header>

        <section className="cod-stats" aria-label="Return summary">
          {cards.map(([value, title]) => {
            const list = byStatus(value);
            return (
              <button
                key={value}
                type="button"
                className={`cod-stat ${filter === value ? "active" : ""}`}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                <span>{title}</span>
                <strong>{list.length}</strong>
                <small>{money(list.reduce((sum, item) => sum + (returnValue(item) ?? 0), 0))}{list.some(item => returnValue(item) == null) ? " (known values only)" : ""}</small>
              </button>
            );
          })}
        </section>

        {error && <p className="cod-alert" role="alert">{error}</p>}

        <section className="cod-panel">
          <div className="cod-controls">
            <div className="cod-tabs" role="tablist" aria-label="Return status">
              {statuses.map(status => (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={filter === status}
                  className={filter === status ? "active" : ""}
                  onClick={() => setFilter(status)}
                >
                  {label(status)} ({byStatus(status).length})
                </button>
              ))}
            </div>
            <input
              type="search"
              className="cod-search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search return, order, customer or staff…"
              aria-label="Search return requests"
            />
          </div>

          <div className="cod-dates">
            <label className="cod-field">
              From date
              <input type="date" value={from} max={to || undefined} onChange={event => setFrom(event.target.value)} />
            </label>
            <label className="cod-field">
              To date
              <input type="date" value={to} min={from || undefined} onChange={event => setTo(event.target.value)} />
            </label>
            <div className="cod-quick">
              {ranges.map(([name, start, end]) => (
                <button
                  key={name}
                  type="button"
                  className={from === start && to === end ? "active" : ""}
                  aria-pressed={from === start && to === end}
                  onClick={() => { setFrom(start); setTo(end); }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {loading && !returns.length ? (
            <p className="cod-empty">Loading return requests…</p>
          ) : !visible.length ? (
            <p className="cod-empty">
              {search ? "No returns match your search." : "No return requests found for these filters."}
            </p>
          ) : (
            <>
              <div className="cod-row cod-columns" aria-hidden="true">
                <span>Return</span>
                <span className="cod-hide-sm">Customer</span>
                <span className="cod-hide-md">Requested</span>
                <span className="cod-hide-md">Type</span>
                <span>Status</span>
                <span className="cod-amount">Value</span>
                <span />
              </div>

              {visible.map(item => {
                const isExpanded = expanded === item.id;
                const isReplacement = item.request_type === "replacement";
                return (
                  <article key={item.id} className={`cod-item ${isExpanded ? "open" : ""}`}>
                    <button
                      type="button"
                      className="cod-row cod-summary"
                      aria-expanded={isExpanded}
                      onClick={() => setExpanded(isExpanded ? null : item.id)}
                    >
                      <span className="cod-cell cod-order">{item.return_number}</span>
                      <span className="cod-cell cod-hide-sm">{item.customer_name || "—"}</span>
                      <span className="cod-cell cod-muted cod-hide-md">{dateTime(item.requested_at)}</span>
                      <span className="cod-cell cod-method cod-hide-md">
                        {isReplacement ? "Replacement" : "Refund"}
                      </span>
                      <span>
                        <span className={`cod-badge ${badgeClass(item.return_status)}`}>
                          {label(item.return_status)}
                        </span>
                      </span>
                      <span className="cod-amount">{returnValueLabel(item)}</span>
                      <span className="cod-chevron" aria-hidden="true" />
                    </button>

                    {isExpanded && (
                      <div className="cod-details">
                        <div className="cod-groups">
                          <DetailGroup
                            title="Customer"
                            rows={[
                              ["Name", item.customer_name],
                              ["Mobile", item.customer_mobile]
                            ]}
                          />
                          <DetailGroup
                            title="Return"
                            rows={[
                              ["Order", item.order_number],
                              ["Type", isReplacement ? "Replacement" : "Refund"],
                              ["Reason", label(item.reason)],
                              ["Requested", dateTime(item.requested_at)],
                              ["Pickup staff", item.delivery_staff_name || "Not assigned"],
                              ...(isReplacement && item.replacement_tracking_number
                                ? [
                                    ["Courier", item.replacement_courier || "Not specified"],
                                    ["Tracking", item.replacement_tracking_number],
                                    ["Replacement status", label(item.replacement_status)]
                                  ]
                                : [])
                            ]}
                          />
                          {!isReplacement && (
                            <DetailGroup
                              title="Refund payment details"
                              rows={[
                                ["Method", label(item.refund_payment_method)],
                                ["UPI ID", item.refund_destination?.upi_id],
                                ["Account holder", item.refund_destination?.account_holder],
                                ["Bank", item.refund_destination?.bank_name],
                                ["Account number", item.refund_destination?.account_number],
                                ["IFSC", item.refund_destination?.ifsc]
                              ]}
                            />
                          )}
                          <DetailGroup
                            title="Items"
                            rows={[
                              ...(item.items || []).map(row => [row.product_name, `× ${row.quantity}`]),
                              ["Merchandise value (GST included)", returnValueLabel(item)]
                            ]}
                          />
                        </div>

                        {item.customer_note && (
                          <div className="cod-note"><b>Customer note</b>{item.customer_note}</div>
                        )}
                        {!isReplacement && (
                          <div className="cod-note"><b>Refund timeline</b>3–4 business days after successful warehouse inspection and refund approval. Bank credit time may vary.</div>
                        )}

                        <div className="cod-footer">
                          <Link className="cod-link" to={`/admin/orders/${item.order_id}`}>
                            Open original order →
                          </Link>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </>
          )}
        </section>
      </main>
    </div>
  );
}