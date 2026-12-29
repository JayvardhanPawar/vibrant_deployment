import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Package, MapPin, CreditCard, Truck, Clock, XCircle, RefreshCw, Check, ClipboardList, PackageCheck, Home, Receipt } from "lucide-react";
import Navbar from "../components/Navbar";
import { customerApiRequest } from "../services/customerApi";
import { API_URL } from "../services/api";
import { printInvoice } from "../utils/invoiceDocument";

/* ---------- UI styles only (red & white theme) ---------- */
const css = `
.od {
  --a1: #c91f32;
  --a2: #9f1020;
  --a3: #7a0b14;
  --soft: #ffffff;
  --line: #f0cbd0;
  --ink: #351b20;
  --muted: #795c60;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background: #ffffff;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
.od *, .od *::before, .od *::after { box-sizing: border-box; }
.od-main { width: 100%; max-width: 1000px; margin: 0 auto; padding: 24px 18px 72px; }

.od-back {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 16px;
  color: var(--a2);
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition: transform .25s var(--ease);
}
.od-back:hover { transform: translateX(-3px); }

/* hero */
.od-hero {
  position: relative;
  overflow: hidden;
  padding: 28px;
  border-radius: 24px;
  color: #fff;
  background: linear-gradient(135deg, var(--a1) 0%, var(--a2) 55%, var(--a3) 100%);
  box-shadow: 0 30px 60px -38px rgba(122, 11, 20, 0.85);
}
.od-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse at 85% 40%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 85% 40%, #000 0%, transparent 70%);
  pointer-events: none;
}
.od-hero > * { position: relative; }
.od-hero-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
}
.od-eyebrow { font-size: 11px; font-weight: 800; letter-spacing: .16em; color: rgba(255,255,255,0.75); }
.od-hero h1 {
  margin: 8px 0 6px;
  font-size: clamp(24px, 4vw, 34px);
  line-height: 1.15;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
}
.od-hero p { margin: 0; color: rgba(255,255,255,0.82); font-size: 13.5px; line-height: 1.5; }
.od-hero-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.od-refresh {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 15px;
  border: 1.5px solid rgba(255,255,255,0.7);
  border-radius: 11px;
  background: transparent;
  color: #fff;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition: background .25s ease, color .25s ease, transform .3s var(--ease);
}
.od-refresh:hover:not(:disabled) { background: #fff; color: var(--a2); transform: translateY(-2px); }
.od-refresh:disabled { opacity: .6; cursor: not-allowed; }
.od-refresh:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

.od-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border-radius: 999px;
  background: #fff;
  color: var(--a2);
  font-size: 12.5px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}
.od-pill::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.od-pill.good { background: var(--soft); }

/* tracker */
.od-track {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  margin-top: 26px;
  padding: 18px 12px 14px;
  border-radius: 16px;
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.22);
}
.od-step { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; }
.od-step::before {
  content: "";
  position: absolute;
  top: 17px;
  right: 50%;
  width: 100%;
  height: 3px;
  border-radius: 3px;
  background: rgba(255,255,255,0.3);
}
.od-step:first-child::before { display: none; }
.od-step.done::before, .od-step.current::before { background: #fff; }
.od-dot {
  position: relative;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255,255,255,0.22);
  color: rgba(255,255,255,0.85);
  border: 2px solid rgba(255,255,255,0.4);
}
.od-step.done .od-dot { background: #fff; color: var(--a2); border-color: #fff; }
.od-step.current .od-dot { background: #fff; color: var(--a2); border-color: #fff; box-shadow: 0 0 0 5px rgba(255,255,255,0.28); }
.od-step span { font-size: 11.5px; font-weight: 700; color: rgba(255,255,255,0.72); line-height: 1.25; }
.od-step.done span, .od-step.current span { color: #fff; }

/* panels */
.od-panel {
  margin-top: 18px;
  padding: 22px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  box-shadow: 0 12px 30px rgba(110, 20, 30, 0.045);
}
.od-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 18px;
  color: var(--a3);
  font-size: 18px;
  line-height: 1.2;
  letter-spacing: -0.02em;
}
.od-title i {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--soft);
  color: var(--a1);
}
.od-muted { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.6; }
.od-small { display: block; margin-top: 5px; color: #866d71; font-size: 12px; line-height: 1.4; }
.od-note { margin: 12px 0 0; color: #866d71; font-size: 12.5px; line-height: 1.6; }
.od-text { margin: 4px 0; color: var(--muted); font-size: 13px; line-height: 1.55; }

.od-alert, .od-ok {
  margin: 18px 0 0;
  padding: 13px 16px;
  border-radius: 12px;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.5;
}
.od-alert { background: #fff0f1; border: 1px solid #f7c9ce; color: var(--a2); }
.od-ok { background: var(--soft); border: 1px solid var(--a1); color: var(--a3); }

/* summary tiles */
.od-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 14px;
}
.od-tile {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 14px;
  background: #fffafa;
  border: 1px solid #f7e1e4;
  border-radius: 14px;
}
.od-tile-icon {
  display: grid;
  place-items: center;
  flex: 0 0 40px;
  width: 40px;
  height: 40px;
  border-radius: 11px;
  background: var(--soft);
  color: var(--a2);
}
.od-tile small { display: block; color: #866d71; font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.od-tile strong { display: block; margin-top: 4px; color: #492b30; font-size: 14px; line-height: 1.35; overflow-wrap: anywhere; }

.od-box {
  margin-top: 16px;
  padding: 14px;
  border-radius: 12px;
  background: #fffafa;
  border: 1px solid #f2e2e4;
}

/* items */
.od-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px dashed var(--line);
}
.od-item:first-of-type { padding-top: 0; }
.od-item-main { display: flex; gap: 13px; min-width: 0; }
.od-product-image {
  display: block;
  flex: 0 0 76px;
  width: 76px;
  height: 76px;
  object-fit: contain;
  padding: 5px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fff;
}
.od-product-image-fallback {
  display: grid;
  place-items: center;
  flex: 0 0 76px;
  width: 76px;
  height: 76px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fffafa;
  color: var(--a1);
}
.od-item-ico {
  display: grid;
  place-items: center;
  flex: 0 0 46px;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--soft);
  color: var(--a1);
}
.od-item-name { display: block; color: #492b30; font-size: 14.5px; line-height: 1.35; overflow-wrap: anywhere; }
.od-amount { color: var(--a2); font-size: 15px; font-weight: 800; white-space: nowrap; }

.od-totals {
  max-width: 460px;
  margin: 16px 0 0 auto;
  padding: 6px 16px;
  border-radius: 14px;
  background: #fffafa;
  border: 1px solid #f7e1e4;
}
.od-total-row { display: flex; justify-content: space-between; gap: 15px; padding: 10px 0; color: #65494e; font-size: 14px; }
.od-total-row.grand {
  margin-top: 4px;
  padding-top: 14px;
  border-top: 1px dashed #e7b5bb;
  color: var(--a2);
  font-size: 19px;
  font-weight: 800;
}

/* status rows */
.od-status-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  padding: 13px 14px;
  background: var(--soft);
  border: 1px solid #f7c9ce;
  border-radius: 12px;
  color: var(--a2);
}

/* timeline */
.od-tl { display: grid; gap: 0; }
.od-tl-row {
  position: relative;
  display: grid;
  grid-template-columns: 14px minmax(0, 1fr);
  gap: 14px;
  padding-bottom: 20px;
}
.od-tl-row:last-child { padding-bottom: 0; }
.od-tl-row::before {
  content: "";
  position: absolute;
  top: 18px;
  bottom: 0;
  left: 6px;
  width: 2px;
  background: var(--line);
}
.od-tl-row:last-child::before { display: none; }
.od-tl-dot {
  width: 14px;
  height: 14px;
  margin-top: 3px;
  border-radius: 50%;
  background: var(--a1);
  box-shadow: 0 0 0 4px var(--soft);
}
.od-tl-row:not(:first-child) .od-tl-dot { background: #e6a2a9; }

.od-address {
  margin: 0;
  padding: 16px;
  border-radius: 12px;
  background: #fffafa;
  border: 1px solid #f7e1e4;
  color: #594247;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

/* forms */
.od-form { display: grid; gap: 10px; margin-top: 16px; }
.od-label { margin-top: 6px; color: #65494e; font-size: 13px; font-weight: 700; }
.od-choice {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px;
  border: 1.5px solid #f2e2e4;
  border-radius: 12px;
  background: #fffafa;
  color: #492b30;
  font-size: 13.5px;
  cursor: pointer;
  transition: border-color .25s ease, background .25s ease;
}
.od-choice:hover { border-color: #eba5ab; }
.od-choice input[type="checkbox"] { width: 18px; height: 18px; accent-color: var(--a1); flex-shrink: 0; }
.od-choice > span { flex: 1; min-width: 0; }
.od-input {
  display: block;
  width: 100%;
  padding: 12px 13px;
  border: 1.5px solid var(--line);
  border-radius: 11px;
  background: #fffafa;
  color: #492b30;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.4;
  outline: 0;
  transition: border-color .25s ease, box-shadow .3s ease, background .25s ease;
}
textarea.od-input { resize: vertical; min-height: 84px; }
.od-input:hover { border-color: #eba5ab; }
.od-input:focus { border-color: var(--a1); background: #fff; box-shadow: 0 0 0 4px rgba(201, 31, 50, 0.12); }
select.od-input.qty { width: auto; min-width: 64px; padding: 8px 10px; }
select.od-input:disabled { opacity: .5; }

.od-actions { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 10px; margin-top: 8px; }
.od-btn, .od-btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 11px;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;
  transition: transform .3s var(--ease), box-shadow .3s ease, opacity .2s ease, background .25s ease;
}
.od-btn {
  border: 0;
  background: linear-gradient(135deg, var(--a1), var(--a2));
  color: #fff;
  box-shadow: 0 14px 24px -14px rgba(159, 16, 32, 0.95);
}
.od-btn-ghost { border: 1.5px solid #dcaab1; background: #fff; color: var(--a2); }
.od-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 18px 28px -14px rgba(159, 16, 32, 1); }
.od-btn-ghost:hover:not(:disabled) { background: var(--soft); transform: translateY(-2px); }
.od-btn:disabled, .od-btn-ghost:disabled { opacity: .55; cursor: not-allowed; }
.od-btn:focus-visible, .od-btn-ghost:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }

.od-cancel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 18px;
  padding: 20px 22px;
  background: linear-gradient(135deg, #fff, #fff0f1);
  border: 1px solid var(--line);
  border-radius: 18px;
}

.od-skel {
  height: 160px;
  margin-top: 18px;
  border-radius: 18px;
  border: 1px solid var(--line);
  background: linear-gradient(90deg, #fff 0%, #ffffff 50%, #fff 100%);
  background-size: 200% 100%;
  animation: od-shimmer 1.4s linear infinite;
}
@keyframes od-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }

.od-folds { display: grid; gap: 10px; margin-top: 18px; }
.od-fold { background: #fff; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
.od-fold summary { display: flex; align-items: center; gap: 12px; padding: 14px 18px; cursor: pointer; list-style: none; }
.od-fold summary::-webkit-details-marker { display: none; }
.od-fold summary:hover, .od-fold[open] summary { background: var(--soft); }
.od-fold summary:focus-visible { outline: 2px solid var(--a1); outline-offset: -2px; }
.od-fold summary > svg { flex-shrink: 0; color: var(--a1); }
.od-fold-title { color: var(--a3); font-size: 14.5px; font-weight: 800; }
.od-fold-sum { flex: 1; min-width: 0; text-align: right; color: var(--muted); font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.od-fold summary i { flex-shrink: 0; width: 8px; height: 8px; border-right: 2px solid var(--a1); border-bottom: 2px solid var(--a1); transform: rotate(45deg); }
.od-fold[open] summary i { transform: rotate(225deg); }
.od-fold-body { padding: 18px; border-top: 1px solid var(--line); }

@media (max-width: 560px) {
  .od-main { padding: 16px 14px 56px; }
  .od-hero { padding: 22px 18px; border-radius: 20px; }
  .od-panel { padding: 18px; }
  .od-track { padding: 16px 4px 12px; }
  .od-dot { width: 30px; height: 30px; }
  .od-step::before { top: 14px; }
  .od-step span { font-size: 10px; }
  .od-item { flex-direction: column; gap: 8px; }
  .od-choice { flex-wrap: wrap; }
  .od-actions .od-btn, .od-actions .od-btn-ghost, .od-cancel .od-btn-ghost { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .od *, .od *::before { animation: none !important; transition: none !important; }
}
`;

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const humanize = (v) => String(v || "—").replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());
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

const dateText = formatISTDateTime;

// The API derives cancellation eligibility from both order and shipping status.
const canCancel = order => order?.can_cancel === true;

const trackSteps = [
  { label: "Placed", icon: ClipboardList },
  { label: "Packing", icon: PackageCheck },
  { label: "Shipped", icon: Package },
  { label: "Out for delivery", icon: Truck },
  { label: "Delivered", icon: Home }
];

function trackRank(order) {
  const o = order?.order_status;
  const s = order?.shipping_status;
  if (o === "delivered" || s === "delivered") return 4;
  if (s === "out_for_delivery") return 3;
  if (["shipped", "in_transit"].includes(s) || o === "shipped") return 2;
  if (["packing", "ready_to_ship"].includes(o) || s === "ready_to_ship") return 1;
  return 0;
}

export default function CustomerOrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [returning, setReturning] = useState(false);
  const [showReturnForm, setShowReturnForm] = useState(false);
  const [returnReason, setReturnReason] = useState("damaged_product");
  const [returnRequestType, setReturnRequestType] = useState("refund");
  const [returnNote, setReturnNote] = useState("");
  const [refundPaymentMethod, setRefundPaymentMethod] = useState("upi");
  const [refundUpiId, setRefundUpiId] = useState("");
  const [refundAccountHolder, setRefundAccountHolder] = useState("");
  const [refundBankName, setRefundBankName] = useState("");
  const [refundAccountNumber, setRefundAccountNumber] = useState("");
  const [refundIfsc, setRefundIfsc] = useState("");
  const [selectedReturnItems, setSelectedReturnItems] = useState({});
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadOrder = useCallback(async (refresh = false) => {
    refresh ? setRefreshing(true) : setLoading(true);
    setError("");
    try {
      const data = await customerApiRequest(`/orders/${id}`);
      setOrder(data.order || null);
    } catch (e) {
      setError(e.message || "Unable to load order details.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [id]);

  useEffect(() => { loadOrder(); }, [loadOrder]);

  async function cancelOrder() {
    if (!window.confirm(`Cancel order ${order.order_number}? This cannot be undone.`)) return;
    setCancelling(true);
    setError("");
    setMessage("");
    try {
      const data = await customerApiRequest(`/orders/${id}/cancel`, {
        method: "POST",
        body: JSON.stringify({ reason: "Customer requested cancellation" }),
      });
      setMessage(data.message || "Your order has been cancelled.");
      await loadOrder(true);
    } catch (e) {
      setError(e.message || "Unable to cancel this order.");
    } finally {
      setCancelling(false);
    }
  }

  const items = order?.items || [];
  const history = order?.history || [];
  const cancellationRequests = order?.cancellation_requests || [];
  const productReturn = order?.product_return || null;
  const lifecycleTimeline = [
    ...(order?.created_at ? [{
      source: "order", new_status: "order_placed", note: "Order placed successfully",
      actor_type: "system", created_at: order.created_at, _key: "order-created"
    }] : []),
    ...history.map((entry, index) => ({
      ...entry, source: "order", actor_type: entry.changed_by_type || "system",
      _key: `order-${index}`
    })),
    ...((productReturn?.history || []).map((entry, index) => ({
      ...entry, source: "return", _key: `return-${index}`
    })))
  ].sort((a, b) => (parseISTDate(a.created_at)?.getTime() ?? 0) - (parseISTDate(b.created_at)?.getTime() ?? 0));
  const isDelivered = order?.order_status === "delivered" && order?.shipping_status === "delivered" && !!order?.delivered_at;
  const eligibleItems = items.filter(item => returnRequestType === "refund"
    ? Number(item.refund_enabled_snapshot) === 1 && Number(item.refund_window_open) === 1
    : Number(item.replacement_enabled_snapshot) === 1 && Number(item.replacement_window_open) === 1);
  const canRequestRefund = order?.payment_status === "paid" && items.some(item => Number(item.refund_enabled_snapshot) === 1 && Number(item.refund_window_open) === 1);
  const canRequestReplacement = order?.payment_status === "paid" && items.some(item => Number(item.replacement_enabled_snapshot) === 1 && Number(item.replacement_window_open) === 1);
  const rank = trackRank(order);
  const cancelled = order?.order_status === "cancelled";

  function toggleReturnItem(item, checked) {
    const itemId = Number(item.order_item_id);
    setSelectedReturnItems(current => {
      const next = { ...current };
      if (checked) next[itemId] = Number(item.quantity);
      else delete next[itemId];
      return next;
    });
  }

  async function submitReturn() {
    const returnItems = Object.entries(selectedReturnItems).map(([order_item_id, quantity]) => ({
      order_item_id: Number(order_item_id), quantity: Number(quantity)
    }));
    if (!returnItems.length) {
      setError("Select at least one item to return.");
      return;
    }
    if (returnRequestType === "refund") {
      if (refundPaymentMethod === "upi") {
        if (!/^[\w.\-]{2,256}@[\w.-]{2,64}$/.test(refundUpiId.trim())) {
          setError("Enter a valid UPI ID to receive your refund.");
          return;
        }
      } else if (!refundAccountHolder.trim() || !refundBankName.trim() ||
          !/^\d{6,34}$/.test(refundAccountNumber.replace(/\s+/g, "")) ||
          !/^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test(refundIfsc.trim())) {
        setError("Enter valid account holder, bank name, account number and IFSC details.");
        return;
      }
    }
    setReturning(true);
    setError("");
    setMessage("");
    try {
      const data = await customerApiRequest(`/orders/${id}/return`, {
        method: "POST",
        body: JSON.stringify({
          request_type: returnRequestType,
          reason: returnReason,
          customer_note: returnNote,
          items: returnItems,
          ...(returnRequestType === "refund" ? {
            refund_payment_method: refundPaymentMethod,
            refund_upi_id: refundPaymentMethod === "upi" ? refundUpiId.trim() : undefined,
            refund_account_holder: refundPaymentMethod === "bank_transfer" ? refundAccountHolder.trim() : undefined,
            refund_bank_name: refundPaymentMethod === "bank_transfer" ? refundBankName.trim() : undefined,
            refund_account_number: refundPaymentMethod === "bank_transfer" ? refundAccountNumber.replace(/\s+/g, "") : undefined,
            refund_ifsc: refundPaymentMethod === "bank_transfer" ? refundIfsc.trim().toUpperCase() : undefined
          } : {})
        }),
      });
      setMessage(data.message || "Your return request has been submitted.");
      setShowReturnForm(false);
      setSelectedReturnItems({});
      await loadOrder(true);
    } catch (e) {
      setError(e.message || "Unable to submit your return request.");
    } finally {
      setReturning(false);
    }
  }

  async function downloadTaxInvoice() {
    setError(""); setMessage("");
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      setError("Allow pop-ups to print or save the invoice.");
      return;
    }
    printWindow.document.write("<p style='font-family:Arial;padding:24px'>Loading invoice…</p>");
    try {
      const data = await customerApiRequest(`/orders/${id}/invoice`);
      printInvoice(data.invoice, printWindow);
      setMessage(`Invoice ${data.invoice.invoice_number} opened for printing or saving as PDF.`);
    } catch (e) {
      printWindow.close();
      setError(e.message || "Invoice is not available yet.");
    }
  }

  return (
    <div className="od">
      <style>{css}</style>
      <Navbar />
      <main className="od-main">
        <Link to="/account/orders" className="od-back"><ArrowLeft size={17} /> Back to My Orders</Link>

        <header className="od-hero">
          <div className="od-hero-top">
            <div>
              <span className="od-eyebrow">ORDER INFORMATION</span>
              <h1>{order ? order.order_number : "Order Details"}</h1>
              <p>
                {order
                  ? `Placed on ${dateText(order.created_at)}`
                  : "Review your items, delivery information and order progress."}
              </p>
            </div>
            <div className="od-hero-actions">
              {order && <span className={`od-pill ${order.order_status === "delivered" ? "good" : ""}`}>{humanize(order.order_status)}</span>}
              {order && ["confirmed", "processing", "packing", "ready_to_ship", "shipped", "delivered"].includes(order.order_status) && (
                <button onClick={downloadTaxInvoice} className="od-refresh" type="button">
                  <Receipt size={16} /> Tax Invoice
                </button>
              )}
              <button onClick={() => loadOrder(true)} disabled={refreshing || loading} className="od-refresh">
                <RefreshCw size={16} /> {refreshing ? "Refreshing..." : "Refresh"}
              </button>
            </div>
          </div>

          {order && !cancelled && (
            <div className="od-track" aria-label="Order progress">
              {trackSteps.map((step, i) => {
                const Icon = step.icon;
                const state = i < rank ? "done" : i === rank ? "current" : "";
                return (
                  <div key={step.label} className={`od-step ${state}`}>
                    <div className="od-dot">{i < rank ? <Check size={17} /> : <Icon size={16} />}</div>
                    <span>{step.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </header>

        {error && <p role="alert" className="od-alert">{error}</p>}
        {message && <p role="status" className="od-ok">{message}</p>}

        {loading ? (
          <div aria-busy="true"><div className="od-skel" /><div className="od-skel" /></div>
        ) : !order && !error ? (
          <section className="od-panel">
            <h2 className="od-title">Order not found</h2>
            <p className="od-muted">We couldn't find this order or you may not have permission to view it.</p>
          </section>
        ) : order && <>
          <section className="od-panel">
            <div className="od-grid">
              <Summary icon={<Package size={18} />} label="Order status" value={humanize(order.order_status)} />
              <Summary icon={<CreditCard size={18} />} label="Payment" value={`${humanize(order.payment_method)} · ${humanize(order.payment_status)}`} />
              <Summary icon={<Truck size={18} />} label="Delivery status" value={humanize(order.shipping_status)} />
            </div>
          </section>

          {productReturn ? <section className="od-panel">
            <SectionTitle icon={<RefreshCw size={18} />} title="Return request" />
            <div className="od-status-row">
              <strong>{humanize(productReturn.request_type === "replacement" && productReturn.inspection_result === "passed" && productReturn.replacement_status
                ? `replacement_${productReturn.replacement_status}`
                : productReturn.return_status)}</strong>
              {productReturn.return_number && <small style={{ fontWeight: 700 }}>Return ID: {productReturn.return_number}</small>}
            </div>
            <div style={{ marginTop: 12 }}>
              <p className="od-text">Reason: {humanize(productReturn.reason)}</p>
              {productReturn.customer_note && <p className="od-text">Your note: {productReturn.customer_note}</p>}
              {productReturn.admin_note && <p className="od-text">Admin update: {productReturn.admin_note}</p>}
              {productReturn.request_type === "refund" && <p className="od-note">Refunds are processed within 3–4 business days after successful product inspection and approval. Bank credit time may vary.</p>}
              {productReturn.request_type === "refund" && productReturn.refund_estimate != null && (
                <p className="od-note">Estimated merchandise refund: <strong>{money(productReturn.refund_estimate)}</strong> (including GST paid; delivery charges excluded).</p>
              )}
              {productReturn.request_type === "replacement" && productReturn.inspection_result === "passed" && (
                <>
                  {productReturn.replacement_courier && <p className="od-text">Courier: {productReturn.replacement_courier}</p>}
                  {productReturn.replacement_tracking_number && <p className="od-text">Tracking number: {productReturn.replacement_tracking_number}</p>}
                </>
              )}
              {productReturn.items?.length > 0 && productReturn.items.map((item, index) => (
                <p key={`${item.order_item_id}-${index}`} className="od-text">{item.product_name} · Qty: {item.quantity}</p>
              ))}
            </div>

            <p className="od-note">
              {productReturn.request_type === "replacement" && productReturn.replacement_status === "delivered"
                ? "Your replacement has been delivered. This request is complete."
                : productReturn.return_status === "requested" ? "Your request is waiting for admin review." :
               productReturn.return_status === "pickup_pending" ? "Your return is approved. A delivery partner will be assigned for pickup." :
               productReturn.return_status === "pickup_assigned" ? "Your return is approved and pickup has been assigned." :
               productReturn.return_status === "picked_up" ? "The product has been collected and is awaiting return transit." :
               productReturn.return_status === "in_transit" ? "Your product is on its way back to our warehouse." :
               productReturn.return_status === "received_at_warehouse" ? "The warehouse has received your product. Inspection is pending." :
               productReturn.return_status === "refund_pending" ? "Your returned product passed inspection. Refund processing can now begin." :
               productReturn.return_status === "refund_processing" ? "Your refund is being processed." :
               productReturn.return_status === "inspection_failed" ? "The returned product did not pass inspection. Our team will contact you with the next update." :
               productReturn.return_status === "rejected" ? "Your return request was rejected. Please review the admin note above." :
               productReturn.return_status === "completed" ? "Your return has been completed." :
               productReturn.request_type === "replacement" && productReturn.replacement_status === "out_for_delivery" ? "Your replacement is out for delivery." :
               productReturn.request_type === "replacement" && productReturn.replacement_status === "shipped" ? "Your replacement has been shipped." :
               productReturn.request_type === "replacement" && productReturn.replacement_status === "packed" ? "Your replacement is packed and being prepared for dispatch." :
               "Pickup and product inspection must be completed before any refund is processed."}
            </p>
          </section> : isDelivered && <section className="od-panel">
            <SectionTitle icon={<RefreshCw size={18} />} title="Return this order" />
            <p className="od-muted">Choose an available option and select the eligible item(s) you want to return or replace.</p>
            {!showReturnForm ? (
              (canRequestRefund || canRequestReplacement) ? (
                <div className="od-actions" style={{ justifyContent: "flex-start", marginTop: 16 }}>
                  <button className="od-btn" onClick={() => {
                    const defaultType = canRequestRefund ? "refund" : "replacement";
                    const allowed = items.filter(item => defaultType === "refund"
                      ? Number(item.refund_enabled_snapshot) === 1 && Number(item.refund_window_open) === 1
                      : Number(item.replacement_enabled_snapshot) === 1 && Number(item.replacement_window_open) === 1);
                    setReturnRequestType(defaultType);
                    setSelectedReturnItems(Object.fromEntries(allowed.map(item => [Number(item.order_item_id), Number(item.quantity)])));
                    setShowReturnForm(true);
                  }}>Request Return / Replacement</button>
                </div>
              ) : <p className="od-note">{order.payment_status !== "paid" ? "Return and replacement requests become available after your original payment is verified." : "No refund or replacement option is currently available for these items."}</p>
            ) : <div className="od-form">
              <label className="od-label">Request type</label>
              <select value={returnRequestType} onChange={e => {
                setReturnRequestType(e.target.value);
                setSelectedReturnItems({});
              }} className="od-input">
                {canRequestRefund && <option value="refund">Refund</option>}
                {canRequestReplacement && <option value="replacement">Replacement</option>}
              </select>
              <label className="od-label">Select items for {returnRequestType}</label>
              {items.map((item, index) => <label key={`${item.order_item_id}-${index}`} className="od-choice">
                <input type="checkbox" checked={!!selectedReturnItems[Number(item.order_item_id)]}
                  disabled={!item.order_item_id || !(returnRequestType === "refund"
                    ? Number(item.refund_enabled_snapshot) === 1 && Number(item.refund_window_open) === 1
                    : Number(item.replacement_enabled_snapshot) === 1 && Number(item.replacement_window_open) === 1)}
                  onChange={e => toggleReturnItem(item, e.target.checked)} />
                <span><strong>{item.product_name}</strong><small className="od-small">Purchased quantity: {item.quantity}</small></span>
                <select aria-label={`Return quantity for ${item.product_name}`} value={selectedReturnItems[Number(item.order_item_id)] || ""} disabled={!selectedReturnItems[Number(item.order_item_id)]} onChange={e => setSelectedReturnItems(current => ({ ...current, [Number(item.order_item_id)]: Number(e.target.value) }))} className="od-input qty">
                  {Array.from({ length: Number(item.quantity) || 0 }, (_, i) => i + 1).map(qty => <option key={qty} value={qty}>{qty}</option>)}
                </select>
              </label>)}
              <label className="od-label">Reason for return</label>
              <select value={returnReason} onChange={e => setReturnReason(e.target.value)} className="od-input">
                <option value="damaged_product">Damaged product</option>
                <option value="defective_product">Defective product</option>
                <option value="wrong_product">Wrong product received</option>
                <option value="missing_parts">Missing parts or accessories</option>
                <option value="other">Other</option>
              </select>
              {returnRequestType === "refund" && (
                <div className="od-refund-destination" style={{ border: "1px solid var(--line)", borderRadius: 12, padding: 14, margin: "14px 0" }}>
                  <strong style={{ display: "block", marginBottom: 8 }}>Refund payment details (required)</strong>
                  <p className="od-note" style={{ marginTop: 0 }}>Provide a UPI ID or bank account for the manual refund. The refund covers the merchandise amount actually charged, including GST; delivery charges are excluded.</p>
                  <label className="od-label">Refund method</label>
                  <select value={refundPaymentMethod} onChange={e => setRefundPaymentMethod(e.target.value)} className="od-input">
                    <option value="upi">UPI ID</option>
                    <option value="bank_transfer">Bank account</option>
                  </select>
                  {refundPaymentMethod === "upi" ? <>
                    <label className="od-label">UPI ID</label>
                    <input value={refundUpiId} onChange={e => setRefundUpiId(e.target.value)} maxLength={120} required placeholder="name@bank" className="od-input" />
                  </> : <>
                    <label className="od-label">Account holder name</label>
                    <input value={refundAccountHolder} onChange={e => setRefundAccountHolder(e.target.value)} maxLength={150} required className="od-input" />
                    <label className="od-label">Bank name</label>
                    <input value={refundBankName} onChange={e => setRefundBankName(e.target.value)} maxLength={150} required className="od-input" />
                    <label className="od-label">Account number</label>
                    <input value={refundAccountNumber} onChange={e => setRefundAccountNumber(e.target.value)} inputMode="numeric" maxLength={34} required className="od-input" />
                    <label className="od-label">IFSC code</label>
                    <input value={refundIfsc} onChange={e => setRefundIfsc(e.target.value.toUpperCase())} maxLength={11} required className="od-input" />
                  </>}
                  <p className="od-note">Refunds are processed within 3–4 business days after the returned product passes inspection and the refund is approved. Bank credit time may vary.</p>
                </div>
              )}
              <label className="od-label">Additional details (optional)</label>
              <textarea value={returnNote} onChange={e => setReturnNote(e.target.value)} maxLength={2000} rows={3} placeholder="Tell us more about the issue..." className="od-input" />
              <div className="od-actions">
                <button type="button" onClick={() => setShowReturnForm(false)} className="od-btn-ghost">Cancel</button>
                <button type="button" onClick={submitReturn} disabled={returning} className="od-btn">{returning ? "Submitting..." : `Submit ${returnRequestType === "refund" ? "Refund" : "Replacement"} Request`}</button>
              </div>
            </div>}
            <p className="od-note">Requests are subject to the product policy and admin approval. The returned product must be received and inspected first.</p>
          </section>}

          {canCancel(order) && <section className="od-cancel">
            <div>
              <strong>Need to cancel this order?</strong>
              <p className="od-muted" style={{ marginTop: 5 }}>You can cancel before packing starts. Once the order enters packing, cancellation is no longer available.</p>
            </div>
            <button onClick={cancelOrder} disabled={cancelling} className="od-btn-ghost">
              <XCircle size={17} /> {cancelling ? "Cancelling..." : "Cancel order"}
            </button>
          </section>}

          {cancelled && <p className="od-alert">This order has been cancelled.</p>}

          <div className="od-folds">
            <Fold icon={<Package size={18} />} title="Items ordered" summary={`${items.length} ${items.length === 1 ? "item" : "items"} · ${money(order.total_amount)}`}>
            {items.length ? items.map((item, i) => (
              <div key={`${item.product_id}-${i}`} className="od-item">
                <div className="od-item-main">
                  {item.product_id ? (
                    <img
                      className="od-product-image"
                      src={`${API_URL}/products/${item.product_id}/image`}
                      alt={item.product_name || "Product image"}
                      loading="lazy"
                      onError={(event) => {
                        const fallback = document.createElement("span");
                        fallback.className = "od-product-image-fallback";
                        fallback.setAttribute("aria-label", "Product image unavailable");
                        fallback.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>';
                        event.currentTarget.replaceWith(fallback);
                      }}
                    />
                  ) : (
                    <span className="od-product-image-fallback">
                      <Package size={24} />
                    </span>
                  )}
                  <div style={{ minWidth: 0 }}>
                    <strong className="od-item-name">{item.product_name}</strong>
                    {item.sku && <small className="od-small">SKU: {item.sku}</small>}
                    <small className="od-small">{money(item.unit_price)} × {item.quantity}</small>
                    <small className="od-small">Delivery: {money(item.delivery_charge_per_unit)} per unit · {money(item.delivery_total)} total</small>
                  </div>
                </div>
                <strong className="od-amount">{money(item.line_total)}</strong>
              </div>
            )) : <p className="od-muted">No item details are available.</p>}

            <div className="od-totals">
              <div className="od-total-row"><span>Items subtotal</span><strong>{money(order.subtotal)}</strong></div>
              <div className="od-total-row"><span>Delivery charges</span><strong>{money(order.shipping_charge)}</strong></div>
              <div className="od-total-row grand"><span>Order total</span><strong>{money(order.total_amount)}</strong></div>
            </div>
            <p className="od-note">Delivery charges are calculated from each product's delivery charge multiplied by the ordered quantity.</p>
            </Fold>

          {order.refund && (
            <Fold icon={<CreditCard size={18} />} title="Refund information" summary={`${humanize(order.refund.refund_status)} · ${money(order.refund.refund_amount)}`}>
            <div className="od-grid">
              <Summary icon={<CreditCard size={18} />} label="Refund status" value={humanize(order.refund.refund_status)} />
              <Summary icon={<CreditCard size={18} />} label="Refund amount" value={money(order.refund.refund_amount)} />
              <Summary icon={<CreditCard size={18} />} label="Refund method" value={humanize(order.refund.refund_method)} />
            </div>
            {(order.refund.transaction_reference || order.refund.admin_note || order.refund.completed_at) && (
              <div className="od-box">
                {order.refund.transaction_reference && <p className="od-text">Transaction reference: {order.refund.transaction_reference}</p>}
                {order.refund.admin_note && <p className="od-text">Update: {order.refund.admin_note}</p>}
                {order.refund.completed_at && <small className="od-small">Updated: {dateText(order.refund.completed_at)}</small>}
              </div>
            )}
            {order.refund.refund_status === "processing" && <p className="od-note">Your refund is being processed. Please check again later for the final status.</p>}
            {order.refund.refund_status === "refunded" && <p className="od-note">Your refund has been marked as completed by our team.</p>}
            {order.refund.refund_status === "failed" && <p className="od-note">The refund could not be completed. Please contact customer support.</p>}
            </Fold>
          )}

            <Fold icon={<MapPin size={18} />} title="Delivery address" summary={order.shipping_address || "Not available"}>
            <p className="od-address">{order.shipping_address || "Delivery address not available."}</p>
            </Fold>

          {lifecycleTimeline.length > 0 && (
            <Fold icon={<Clock size={18} />} title="Order timeline" summary={`${lifecycleTimeline.length} ${lifecycleTimeline.length === 1 ? "update" : "updates"}`}>
            <div className="od-tl">
              {lifecycleTimeline.map((entry, index) => {
                const status = String(entry.new_status || "");
                const isReplacement = status.startsWith("replacement_");
                const title = status === "order_placed" ? "Order Placed" :
                  isReplacement ? humanize(status) :
                  `${entry.source === "order" ? "Order" : "Return"} ${humanize(status)}`;
                return <div key={entry._key || `${entry.created_at}-${index}`} className="od-tl-row">
                  <span className="od-tl-dot" />
                  <div>
                    <strong className="od-item-name">{title}</strong>
                    {entry.note && <p className="od-text">{entry.note}</p>}
                    <small className="od-small">{dateText(entry.created_at)}{entry.actor_type ? ` · ${humanize(entry.actor_type)}` : ""}</small>
                  </div>
                </div>;
              })}
            </div>
            </Fold>
          )}

          {cancellationRequests.length > 0 && (
            <Fold icon={<XCircle size={18} />} title="Cancellation requests" summary={humanize(cancellationRequests[cancellationRequests.length - 1].request_status)}>
            {cancellationRequests.map(req => <div key={req.id} className="od-box" style={{ marginTop: 0, marginBottom: 10 }}>
              <strong>{humanize(req.request_status)}</strong>
              <p className="od-text">{req.reason}</p>
              {req.admin_note && <p className="od-text">Admin note: {req.admin_note}</p>}
              <small className="od-small">{dateText(req.created_at)}</small>
            </div>)}
            </Fold>
          )}
          </div>
        </>}
      </main>
    </div>
  );
}

function SectionTitle({ icon, title }) {
  return <h2 className="od-title"><i>{icon}</i>{title}</h2>;
}
function Summary({ icon, label, value }) {
  return <div className="od-tile">
    <span className="od-tile-icon">{icon}</span>
    <div style={{ minWidth: 0 }}><small>{label}</small><strong>{value}</strong></div>
  </div>;
}
function Fold({ icon, title, summary, children }) {
  return (
    <details className="od-fold">
      <summary>
        {icon}
        <span className="od-fold-title">{title}</span>
        <span className="od-fold-sum">{summary}</span>
        <i aria-hidden="true" />
      </summary>
      <div className="od-fold-body">{children}</div>
    </details>
  );
}