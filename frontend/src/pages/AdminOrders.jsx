import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";
import Navbar from "../components/Navbar";
import useAdminPermissions from "../hooks/useAdminPermissions";

const money = value =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;

const dateTime = value =>
  value
    ? new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
    : "—";

const label = value =>
  String(value || "—").replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());

const STATUSES = [
  "pending_confirmation",
  "confirmed",
  "processing",
  "packing",
  "ready_to_ship",
  "shipped",
  "delivered",
  "cancelled"
];

const IN_PROGRESS = ["confirmed", "processing", "packing", "ready_to_ship", "shipped"];
const FINAL = ["delivered", "cancelled"];

const matches = (order, value) => {
  if (value === "all") return true;
  if (value === "in_progress") return IN_PROGRESS.includes(order.order_status);
  if (value === "awaiting_payment") return order.payment_method === "razorpay" &&
    order.payment_status === "pending" && !FINAL.includes(order.order_status);
  if (value === "cod_payment_pending") return order.payment_method === "cod" &&
    order.order_status === "delivered" && order.payment_status === "pending" && !Number(order.is_replacement);
  if (value === "refund_review") return order.order_status === "cancelled" && order.payment_status === "paid";
  if (value === "delivery_failed") return !FINAL.includes(order.order_status) && order.shipping_status === "delivery_failed";
  return order.order_status === value;
};

// Local calendar date (not UTC), so early-morning orders fall on the right day.
const localDay = value => {
  const d = new Date(value);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const daysAgo = n => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return localDay(d);
};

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
.cod-filters{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap}
.cod-field{display:flex;flex-direction:column;gap:5px;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.cod-field input,.cod-field select{height:40px;min-width:160px;padding:0 11px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font:14px "DM Sans",system-ui,sans-serif}
.cod-field input:focus,.cod-field select:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}
.cod-quick{display:flex;gap:6px;flex-wrap:wrap;align-items:center;width:100%}
.cod-quick button{border:1px solid var(--line);background:#fff;border-radius:20px;padding:6px 13px;font:inherit;font-size:13px;font-weight:700;color:var(--muted);cursor:pointer}
.cod-quick button.active{background:var(--red);border-color:var(--red);color:#fff}
.cod-quick span{margin-left:auto;color:var(--muted);font-size:13px}
.cod-search{width:320px;max-width:100%;padding:10px 13px;border:1px solid var(--line);border-radius:10px;font:inherit;background:#fff}
.cod-search:focus,.cod-review textarea:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}

.cod-row{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1.2fr) minmax(0,1.2fr) 70px 100px 125px 16px;gap:14px;align-items:center;padding:0 18px}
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
.cod-badge.submitted{background:#ffe3e6;border-color:#ffe3e6;color:var(--dark)}
.cod-badge.verified{background:var(--red);color:#fff}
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
 .cod-row{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 100px 115px 16px;gap:10px}
 .cod-hide-md{display:none}
 .cod-groups{grid-template-columns:1fr}
}
@media(max-width:600px){
 .cod-wrap{padding:18px 12px 50px}
 .cod-controls,.cod-search,.cod-filters,.cod-field{width:100%}
 .cod-columns{display:none}
 .cod-row{grid-template-columns:minmax(0,1fr) auto auto 14px;gap:9px;padding:0 13px}
 .cod-hide-sm{display:none}
 .cod-details{padding:12px}
 .cod-actions,.cod-actions .cod-btn{width:100%}
}
.cod-orders{grid-template-columns:minmax(0,1.3fr) minmax(0,1.2fr) minmax(0,1.1fr) 70px 110px 190px 30px}
.cod-line{min-height:58px;cursor:pointer;background:#fff}
.cod-line:hover,.cod-item.open .cod-line{background:var(--soft)}
.cod-item.open .cod-line{box-shadow:inset 3px 0 0 var(--red)}
.cod-select{width:100%;min-width:0;padding:8px 10px;border:1px solid var(--line);border-radius:9px;background:#fff;color:var(--dark);font:inherit;font-size:13px;font-weight:700;text-transform:capitalize;cursor:pointer}
.cod-select:focus,.cod-toggle:focus-visible{outline:2px solid var(--red)}
.cod-select:disabled{background:var(--soft);color:var(--muted);cursor:not-allowed}
.cod-toggle{width:30px;height:30px;display:grid;place-items:center;border:0;border-radius:8px;background:transparent;cursor:pointer}
@media(max-width:900px){.cod-orders{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 100px 170px 30px}}
@media(max-width:600px){.cod-orders{grid-template-columns:minmax(0,1fr) auto 30px;row-gap:8px;padding:10px 13px}
 .cod-orders>.cod-order{grid-area:1/1}.cod-orders>.cod-amount{grid-area:1/2}.cod-orders>.cod-toggle{grid-area:1/3}.cod-orders>.cod-state{grid-area:2/1/3/-1}}
`;

function DetailGroup({ title, rows }) {
  return (
    <div className="cod-group">
      <h3>{title}</h3>
      <dl>
        {rows.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value || "—"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function AdminOrders() {
  const { can } = useAdminPermissions();
  const canEditOrders = can("orders", "edit");
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadOrders() {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest("/orders/admin/all");
      setOrders(data.orders || []);
    } catch (e) {
      setError(e.message || "Unable to load orders.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function updateStatus(order, status) {
    if (status === order.order_status || busy || !(order.allowed_statuses || []).includes(status)) return;

    // Delivered and cancelled lock the order, so confirm first.
    if (FINAL.includes(status) &&
        !window.confirm(`Mark order ${order.order_number} as ${label(status)}? This cannot be changed afterwards.`)) {
      return;
    }

    setBusy(String(order.id));
    setError("");
    setSuccess("");

    try {
      await apiRequest(`/orders/admin/${order.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ order_status: status })
      });
      setSuccess(`Order ${order.order_number} updated to ${label(status)}.`);
      await loadOrders();
    } catch (e) {
      setError(e.message || "Unable to update order status.");
    } finally {
      setBusy("");
    }
  }

  const dated = orders.filter(o => {
    if (!from && !to) return true;
    if (!o.created_at) return false;
    const day = localDay(o.created_at);
    return (!from || day >= from) && (!to || day <= to);
  });
  const countFor = value => dated.filter(order => matches(order, value)).length;

  const needle = query.trim().toLowerCase();
  const shown = dated.filter(
    o =>
      matches(o, filter) &&
      [o.order_number, o.customer_name, o.customer_email, o.customer_mobile]
        .join(" ")
        .toLowerCase()
        .includes(needle)
  );

  const today = daysAgo(0);
  const ranges = [
    ["All time", "", ""],
    ["Today", today, today],
    ["Last 7 days", daysAgo(6), today],
    ["Last 30 days", daysAgo(29), today]
  ];
  const hasFilters = filter !== "all" || from || to || query;
  const clearFilters = () => {
    setFilter("all");
    setFrom("");
    setTo("");
    setQuery("");
  };

  const cards = [
    ["all", "Total orders"],
    ["pending_confirmation", "Pending"],
    ["in_progress", "In progress"],
    ["delivered", "Delivered"]
  ];

  return (
    <div className="cod">
      <style>{css}</style>
      <Navbar admin />
      <main className="cod-wrap">
        <header className="cod-head">
          <div>
            <span className="cod-eyebrow">STORE MANAGEMENT</span>
            <h1>Order Management</h1>
            <p>Review orders, update fulfilment and track delivery charges.</p>
          </div>
          <button type="button" className="cod-refresh" onClick={loadOrders} disabled={loading}>
            {loading ? "Refreshing…" : "↻ Refresh orders"}
          </button>
        </header>

        <section className="cod-stats" aria-label="Order summary">
          {cards.map(([value, title]) => (
            <button
              key={value}
              type="button"
              className={`cod-stat ${filter === value ? "active" : ""}`}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              <span>{title}</span>
              <strong>{countFor(value)}</strong>
            </button>
          ))}
        </section>

        {error && <p className="cod-alert" role="alert">{error}</p>}
        {success && <p className="cod-success" role="status">{success}</p>}

        <section className="cod-panel">
          <div className="cod-controls">
            <div className="cod-filters">
              <label className="cod-field">
                Status
                <select value={filter} onChange={e => setFilter(e.target.value)}>
                  {["all", "in_progress", "awaiting_payment", "cod_payment_pending", "refund_review", "delivery_failed", ...STATUSES].map(value => (
                    <option key={value} value={value}>
                      {value === "all" ? "All statuses" : label(value)} ({countFor(value)})
                    </option>
                  ))}
                </select>
              </label>
              <label className="cod-field">
                From date
                <input type="date" value={from} max={to || undefined} onChange={e => setFrom(e.target.value)} />
              </label>
              <label className="cod-field">
                To date
                <input type="date" value={to} min={from || undefined} onChange={e => setTo(e.target.value)} />
              </label>
            </div>
            <input
              type="search"
              className="cod-search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search order, customer, email or mobile…"
              aria-label="Search orders"
            />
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
              {hasFilters && <button type="button" onClick={clearFilters}>✕ Clear filters</button>}
              <span>Showing {shown.length} of {orders.length} orders</span>
            </div>
          </div>

          {loading && !orders.length ? (
            <p className="cod-empty">Loading orders…</p>
          ) : !shown.length ? (
            <p className="cod-empty">
              {needle ? "No orders match your search." : "No orders found for these filters."}
            </p>
          ) : (
            <>
              <div className="cod-row cod-orders cod-columns" aria-hidden="true">
                <span>Order</span>
                <span className="cod-hide-sm">Customer</span>
                <span className="cod-hide-md">Placed</span>
                <span className="cod-hide-md">Payment</span>
                <span className="cod-amount">Total</span>
                <span>Order status</span>
                <span />
              </div>

              {shown.map(o => {
                const isExpanded = expanded === o.id;
                const isBusy = busy === String(o.id);
                const allowed = o.allowed_statuses || [];
                const toggle = () => setExpanded(isExpanded ? null : o.id);
                return (
                  <article key={o.id} className={`cod-item ${isExpanded ? "open" : ""}`}>
                    <div className="cod-row cod-orders cod-line" onClick={toggle}>
                      <span className="cod-cell cod-order">{o.order_number}</span>
                      <span className="cod-cell cod-hide-sm">
                        {o.customer_name || `Customer #${o.customer_id}`}
                      </span>
                      <span className="cod-cell cod-muted cod-hide-md">{dateTime(o.created_at)}</span>
                      <span className="cod-cell cod-method cod-hide-md">
                        {String(o.payment_method || "—").toUpperCase()} · {label(o.payment_status)}
                      </span>
                      <span className="cod-amount">{money(o.total_amount)}</span>
                      <span className="cod-state" onClick={e => e.stopPropagation()}>
                        {canEditOrders ? <select
                          className="cod-select"
                          aria-label={`Status of order ${o.order_number}`}
                          value={o.order_status}
                          disabled={Boolean(busy) || !allowed.length}
                          onChange={e => updateStatus(o, e.target.value)}
                        >
                          {[o.order_status, ...allowed].map(s => (
                            <option key={s} value={s}>
                              {isBusy && s === o.order_status ? "Updating…" : label(s)}
                            </option>
                          ))}
                        </select> : <span>{label(o.order_status)}</span>}
                      </span>
                      <button
                        type="button"
                        className="cod-toggle"
                        aria-expanded={isExpanded}
                        aria-label={`Details of order ${o.order_number}`}
                        onClick={e => {
                          e.stopPropagation();
                          toggle();
                        }}
                      >
                        <span className="cod-chevron" />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="cod-details">
                        <div className="cod-groups">
                          <DetailGroup
                            title="Customer"
                            rows={[
                              ["Name", o.customer_name || `Customer #${o.customer_id}`],
                              ["Email", o.customer_email],
                              ["Mobile", o.customer_mobile]
                            ]}
                          />
                          <DetailGroup
                            title="Amount"
                            rows={[
                              ["Items subtotal", money(o.subtotal)],
                              ["Delivery", money(o.shipping_charge)],
                              ["Total", money(o.total_amount)]
                            ]}
                          />
                          <DetailGroup
                            title="Order"
                            rows={[
                              ["Order ID", `#${o.id}`],
                              ["Placed", dateTime(o.created_at)],
                              ["Shipping", label(o.shipping_status)],
                              ["Payment method", String(o.payment_method || "").toUpperCase()],
                              ["Payment status", label(o.payment_status)]
                            ]}
                          />
                        </div>

                        {o.fulfilment_block_reason && !FINAL.includes(o.order_status) && (
                          <div className="cod-note">{o.fulfilment_block_reason}</div>
                        )}
                        {o.delivery_staff_name && <div className="cod-note">Delivery staff: {o.delivery_staff_name}</div>}
                        {o.order_status === "cancelled" && o.payment_status === "paid" && (
                          <div className="cod-note">Payment received. Review refund before closing this case.</div>
                        )}
                        {o.order_status === "packing" && (
                          <div className="cod-note">Packing has started. Customer cancellation is locked.</div>
                        )}

                        <div className="cod-footer">
                          <Link className="cod-link" to={`/admin/orders/${o.id}`}>
                            {canEditOrders ? "View / Manage Order →" : "View Order Details →"}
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