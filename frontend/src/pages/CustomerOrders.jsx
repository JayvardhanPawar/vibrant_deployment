import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import RazorpayPayment from "../components/RazorpayPayment";
import { customerApiRequest, getCustomerToken } from "../services/customerApi";

/* ---------- UI styles only (red & white theme) ---------- */
const css = `
.co {
  --red: #c91f32;
  --red-dark: #9f1020;
  --soft: #fff0f1;
  --line: #efdfe1;
  --ink: #2b171b;
  --muted: #7d6468;
  min-height: 100vh;
  background: #fbf7f7;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
.co *, .co *::before, .co *::after { box-sizing: border-box; }
.co-wrap { max-width: 880px; margin: 0 auto; padding: 32px 18px 72px; }

.co-header { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 14px; margin-bottom: 22px; }
.co-header h1 { margin: 0 0 4px; font-size: clamp(26px, 4vw, 34px); line-height: 1.15; letter-spacing: -0.03em; }
.co-header p { margin: 0; color: var(--muted); font-size: 14px; }

.co-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 11px 18px; border-radius: 10px; border: 1px solid var(--red);
  background: var(--red); color: #fff;
  font: inherit; font-size: 13.5px; font-weight: 700; line-height: 1;
  text-decoration: none; cursor: pointer;
  transition: background .2s, color .2s;
}
.co-btn:hover { background: var(--red-dark); border-color: var(--red-dark); }
.co-btn.ghost { background: #fff; color: var(--red-dark); border-color: #e5bfc3; }
.co-btn.ghost:hover { background: var(--soft); border-color: var(--red); }
.co :is(.co-btn, .co-tab):focus-visible { outline: 2px solid var(--red); outline-offset: 2px; }

/* toolbar */
.co-toolbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 18px; }
.co-tabs { display: flex; gap: 6px; overflow-x: auto; max-width: 100%; padding: 3px; }
.co-tab {
  display: inline-flex; align-items: center; gap: 7px; white-space: nowrap;
  padding: 8px 14px; border-radius: 999px; border: 1px solid var(--line);
  background: #fff; color: var(--muted);
  font: inherit; font-size: 13px; font-weight: 700; cursor: pointer;
}
.co-tab span { font-size: 11px; opacity: .75; }
.co-tab[aria-pressed="true"] { background: var(--ink); border-color: var(--ink); color: #fff; }
.co-search {
  flex: 1 1 200px; max-width: 260px; padding: 10px 14px;
  border: 1px solid var(--line); border-radius: 10px; background: #fff;
  color: var(--ink); font: inherit; font-size: 13.5px;
}
.co-search:focus { outline: 2px solid var(--red); outline-offset: 1px; }

/* cards */
.co-list { display: grid; gap: 14px; }
.co-card { background: #fff; border: 1px solid var(--line); border-radius: 16px; transition: border-color .2s, box-shadow .2s; }
.co-card:hover { border-color: #e3adb3; box-shadow: 0 16px 32px -24px rgba(122, 11, 20, .5); }
.co-top { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding: 18px 20px 0; }
.co-no { display: block; margin: 0; font-size: 16px; font-weight: 800; letter-spacing: -0.01em; overflow-wrap: anywhere; }
.co-date { display: block; margin-top: 3px; color: var(--muted); font-size: 12.5px; }

.co-badges { display: flex; flex-wrap: wrap; gap: 6px; }
.co-badge {
  display: inline-flex; align-items: center; gap: 6px; padding: 6px 11px;
  border-radius: 999px; background: #f4f1f1; color: #6f5c5f;
  font-size: 12px; font-weight: 700; line-height: 1; white-space: nowrap; text-transform: capitalize;
}

.co-badge::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.co-badge.warn { background: #fff6df; color: #855700; }
.co-badge.info { background: #eef4ff; color: #2455a6; }
.co-badge.good { background: #eaf7ef; color: #136b39; }
.co-badge.bad, .co-badge.returned { background: var(--soft); color: var(--red-dark); }

/* progress tracker */
.co-track { display: grid; grid-template-columns: repeat(4, 1fr); margin: 20px 8px 0; padding: 0; list-style: none; }
.co-step { position: relative; padding-top: 22px; text-align: center; color: var(--muted); font-size: 12px; font-weight: 600; }
.co-step::before {
  content: ""; position: absolute; z-index: 1; top: 0; left: calc(50% - 7px);
  width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 3px solid #e6d6d8;
}
.co-step::after { content: ""; position: absolute; top: 6px; right: 50%; width: 100%; height: 2px; background: #e6d6d8; }
.co-step:first-child::after { display: none; }
.co-step.done { color: var(--ink); }
.co-step.done::before { border-color: var(--red); background: var(--red); }
.co-step.done::after { background: var(--red); }
.co-step.now::before { background: #fff; box-shadow: 0 0 0 4px var(--soft); }

.co-refund {
  margin: 16px 20px 0; padding: 11px 14px; border-radius: 10px;
  background: #fff6df; color: #6f4b0c; font-size: 13px; line-height: 1.5;
}
.co-refund span { text-transform: capitalize; }

.co-bottom {
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;
  margin-top: 18px; padding: 16px 20px; border-top: 1px solid var(--line);
}
.co-total { display: block; font-size: 21px; font-weight: 800; letter-spacing: -0.02em; }
.co-break { display: block; margin-top: 3px; color: var(--muted); font-size: 12.5px; line-height: 1.5; }

/* states */
.co-alert {
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
  margin-bottom: 18px; padding: 13px 16px; border-radius: 12px;
  background: var(--soft); border: 1px solid #f7c9ce; color: var(--red-dark);
  font-size: 13.5px; font-weight: 600;
}
.co-empty { padding: 52px 22px; text-align: center; background: #fff; border: 1.5px dashed #e8cdd0; border-radius: 16px; }
.co-empty h2 { margin: 0 0 6px; font-size: 19px; }
.co-empty p { margin: 0 0 18px; color: var(--muted); font-size: 14px; }
.co-skel {
  height: 210px; border-radius: 16px; border: 1px solid var(--line);
  background: linear-gradient(90deg, #fff 0%, #fbeced 50%, #fff 100%);
  background-size: 200% 100%; animation: co-shimmer 1.4s linear infinite;
}
@keyframes co-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }

@media (max-width: 520px) {
  .co-wrap { padding: 20px 12px 56px; }
  .co-header .co-btn, .co-bottom .co-btn { width: 100%; }
  .co-search { max-width: none; flex-basis: 100%; }
  .co-top, .co-bottom { padding-left: 16px; padding-right: 16px; }
  .co-track { margin-left: 4px; margin-right: 4px; }
  .co-step { font-size: 11px; }
  .co-refund { margin-left: 16px; margin-right: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .co *, .co *::before { animation: none !important; transition: none !important; }
}
`;

const money = (n) => n == null ? "₹0" : `₹${Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const label = (v) => String(v || "").replaceAll("_", " ");
const lower = (v) => String(v || "").toLowerCase();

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

const formatDate = formatISTDateTime;

/* Progress tracker: adjust these to match the statuses your backend sends */
const STEPS = ["Placed", "Processing", "Shipped", "Delivered"];
const STEP_INDEX = {
  pending: 0, placed: 0, confirmed: 0,
  processing: 1, packed: 1,
  shipped: 2, out_for_delivery: 2,
  delivered: 3,
};
const CLOSED = ["cancelled", "canceled", "failed", "rejected"];

function tone(status) {
  const s = lower(status);
  if (["delivered", "paid", "completed", "verified"].includes(s)) return "good";
  if ([...CLOSED, "delivery_failed"].includes(s)) return "bad";
  if (["pending", "placed", "processing", "unpaid", "pending_payment"].includes(s)) return "warn";
  return "info";
}

/* Reads the return status from whichever field the API sends */
function returnStatusOf(o) {
  return (
    o.return_status ||
    o.product_return?.return_status ||
    o.return?.return_status ||
    ""
  );
}

/* Returned = return completed, or (if the list API sends no return data)
   a delivered order whose refund is already marked refunded */
function isReturned(o) {
  const s = lower(returnStatusOf(o));
  if (s) return s === "completed";
  return o.order_status === "delivered" && lower(o.refund_status) === "refunded";
}

function returnBadge(o) {
  if (isReturned(o)) return { text: "Returned", tone: "returned" };
  const s = lower(returnStatusOf(o));
  if (!s) return null;
  if (["rejected", "inspection_failed"].includes(s)) {
    return { text: `Return ${label(s)}`, tone: "bad" };
  }
  return { text: `Return: ${label(s)}`, tone: "warn" };
}

const FILTERS = [
  { id: "all", name: "All", match: () => true },
  { id: "active", name: "Active", match: (o) => ![...CLOSED, "delivered"].includes(lower(o.order_status)) },
  { id: "delivered", name: "Delivered", match: (o) => lower(o.order_status) === "delivered" && !isReturned(o) },
  { id: "returns", name: "Returns", match: (o) => Boolean(returnStatusOf(o)) || isReturned(o) },
  { id: "cancelled", name: "Cancelled", match: (o) => CLOSED.includes(lower(o.order_status)) },
];

function OrderCard({ order: o, onPaymentUpdate }) {
  const step = STEP_INDEX[lower(o.order_status)];
  const ret = returnBadge(o);

  return (
    <article className="co-card">
      <div className="co-top">
        <div>
          <h2 className="co-no">{o.order_number}</h2>
          <span className="co-date">Placed {formatDate(o.created_at)}</span>
        </div>
        <div className="co-badges">
          <span className={`co-badge ${tone(o.order_status)}`}>{label(o.order_status)}</span>
          {ret && <span className={`co-badge ${ret.tone}`}>{ret.text}</span>}
        </div>
      </div>

      {step !== undefined && !ret && (
        <ol className="co-track" aria-label="Order progress">
          {STEPS.map((name, i) => (
            <li
              key={name}
              className={`co-step${i <= step ? " done" : ""}${i === step && i < STEPS.length - 1 ? " now" : ""}`}
              aria-current={i === step ? "step" : undefined}
            >
              {name}
            </li>
          ))}
        </ol>
      )}

      {o.refund_status && (
        <div className="co-refund">
          <strong>Refund: {label(o.refund_status)}</strong>
          {o.refund_amount != null && <> · {money(o.refund_amount)}</>}
          {o.refund_method && <> · <span>{label(o.refund_method)}</span></>}
        </div>
      )}

      <div className="co-bottom">
        <div>
          <span className="co-total">{o.total_amount == null ? "Awaiting quote" : money(o.total_amount)}</span>
          <span className="co-break">
            Items {money(o.subtotal)} · Delivery{" "}
            {o.shipping_status === "quoted" ? money(o.shipping_charge) : "awaiting quote"}
            <br />
            {String(o.payment_method || "").toUpperCase()} · {label(o.payment_status)}
          </span>
          {o.order_status === "cancelled" && o.payment_method === "razorpay" && o.payment_status === "paid" &&
            <p>Payment received on cancelled order. Contact support for refund.</p>}
          <RazorpayPayment order={o} buttonClass="co-btn" onUpdate={(patch) => onPaymentUpdate(o.id, patch)} />
        </div>
        <Link
          to={`/account/orders/${o.id}`}
          className="co-btn ghost"
          aria-label={`View details for order ${o.order_number}`}
        >
          View details →
        </Link>
      </div>
    </article>
  );
}

export default function CustomerOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const loadOrders = useCallback(() => {
    setLoading(true);
    setError("");
    customerApiRequest("/orders/mine")
      .then((data) => setOrders(data.orders || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!getCustomerToken()) {
      navigate("/login?redirect=/account/orders", { replace: true });
      return;
    }
    loadOrders();
  }, [navigate, loadOrders]);

  const active = FILTERS.find((f) => f.id === filter);
  const visible = orders.filter(
    (o) => active.match(o) && lower(o.order_number).includes(lower(query.trim()))
  );

  return (
    <div className="co">
      <style>{css}</style>
      <Navbar />

      <main className="co-wrap">
        <header className="co-header">
          <div>
            <h1>My Orders</h1>
            <p>Track your purchases, returns and refunds.</p>
          </div>
          <Link to="/products" className="co-btn">Continue shopping →</Link>
        </header>

        {error && (
          <div role="alert" className="co-alert">
            {error}
            <button type="button" className="co-btn ghost" onClick={loadOrders}>Try again</button>
          </div>
        )}

        {loading ? (
          <div className="co-list" aria-busy="true" aria-label="Loading your orders">
            <div className="co-skel" />
            <div className="co-skel" />
          </div>
        ) : !orders.length ? (
          !error && (
            <section className="co-empty">
              <h2>No orders yet</h2>
              <p>Your placed orders will appear here.</p>
              <Link to="/products" className="co-btn">Browse products</Link>
            </section>
          )
        ) : (
          <>
            <div className="co-toolbar">
              <div className="co-tabs" role="group" aria-label="Filter orders">
                {FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className="co-tab"
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                  >
                    {f.name}
                    <span>{orders.filter(f.match).length}</span>
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="co-search"
                placeholder="Search order number"
                aria-label="Search by order number"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            {visible.length ? (
              <div className="co-list">
                {visible.map((o) => <OrderCard key={o.id} order={o}
                  onPaymentUpdate={(id, patch) => setOrders(rows => rows.map(row => row.id === id ? { ...row, ...patch } : row))} />)}
              </div>
            ) : (
              <section className="co-empty">
                <h2>No matching orders</h2>
                <p>Try a different filter or order number.</p>
                <button
                  type="button"
                  className="co-btn ghost"
                  onClick={() => { setFilter("all"); setQuery(""); }}
                >
                  Show all orders
                </button>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}