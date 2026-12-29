import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";
import { ArrowLeft, User, MapPin, Package, Receipt, Truck } from "lucide-react";
import Navbar from "../components/Navbar";
import { printInvoice } from "../utils/invoiceDocument";
import useAdminPermissions from "../hooks/useAdminPermissions";

/* ---------- UI styles only (same red & white theme as AdminDashboard) ---------- */
const css = `
.adm {
  --a1: #e11d2e;
  --a2: #b3121f;
  --a3: #7a0b14;
  --soft: #ffffff;
  --line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background: radial-gradient(900px 420px at 100% -80px, rgba(225, 29, 46, 0.07), transparent 70%), #fffafa;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 15px;
}
.adm *, .adm *::before, .adm *::after { box-sizing: border-box; }
.adm-wrap { max-width: 1280px; margin: 0 auto; padding: 30px 24px 80px; }

/* Banner */
.adm-banner {
  position: relative;
  overflow: hidden;
  margin-bottom: 24px;
  padding: 32px 36px;
  border-radius: 26px;
  color: #fff;
  background: linear-gradient(135deg, var(--a1) 0%, var(--a2) 55%, var(--a3) 100%);
  box-shadow: 0 34px 60px -38px rgba(122, 11, 20, 0.85);
  animation: adm-in .7s var(--ease) both;
}
.adm-banner::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 46px 46px;
  mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  pointer-events: none;
}
.adm-banner > * { position: relative; }
.adm-eyebrow { display: inline-block; padding: 6px 14px; border-radius: 999px; background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.42); font-size: 12px; font-weight: 800; letter-spacing: .16em; }
.adm-banner h1 { margin: 14px 0 8px; color: #fff; font-size: clamp(28px, 3.6vw, 42px); line-height: 1.08; letter-spacing: -.035em; }
.adm-banner p { margin: 0; color: rgba(255,255,255,0.88); font-size: 16px; line-height: 1.55; }

/* Buttons */
.adm-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 20px; border-radius: 12px; border: 1.5px solid var(--line); background: #fff; color: var(--ink); font-family: inherit; font-size: 14.5px; font-weight: 700; cursor: pointer; transition: transform .3s var(--ease), box-shadow .3s ease, background .25s ease, color .25s ease, border-color .25s ease; }
.adm-btn:hover:not(:disabled) { transform: translateY(-2px); border-color: var(--a1); color: var(--a1); box-shadow: 0 12px 22px -14px rgba(179, 18, 31, 0.7); }
.adm-btn:active:not(:disabled) { transform: scale(.97); }
.adm-btn:disabled { opacity: .55; cursor: not-allowed; }
.adm-btn:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }
.adm-btn-primary { border-color: transparent; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; box-shadow: 0 14px 24px -14px rgba(179, 18, 31, .9); }
.adm-btn-primary:hover:not(:disabled) { color: #fff; border-color: transparent; box-shadow: 0 18px 28px -14px rgba(179, 18, 31, 1); }
.adm-btn-danger { background: var(--soft); border-color: #f7c9ce; color: var(--a2); }
.adm-btn-danger:hover:not(:disabled) { background: var(--a1); border-color: var(--a1); color: #fff; }
.adm-btn-block { width: 100%; padding: 15px; font-size: 15.5px; }

/* Alerts */
.adm-alert { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; font-size: 15px; font-weight: 600; }
.adm-alert.error { background: #fff0f1; border: 1px solid #f7c9ce; color: var(--a2); }
.adm-alert.success { background: var(--soft); border: 1px solid var(--a1); color: var(--a3); }

/* Banner with action */
.adm-banner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; }
.adm-btn-light { border-color: transparent; color: var(--a2); box-shadow: 0 16px 28px -16px rgba(0,0,0,.55); }
.adm-btn-light:hover:not(:disabled) { border-color: transparent; color: var(--a2); }

.adm-empty { padding: 56px 20px; text-align: center; background: #fff; border: 1.5px dashed var(--line); border-radius: 20px; color: var(--muted); font-size: 16px; }
.adm-muted { color: var(--muted); font-size: 13.5px; line-height: 1.55; overflow-wrap: anywhere; }
.adm-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.adm-pill { padding: 6px 12px; border-radius: 999px; background: var(--soft); border: 1px solid #f7c9ce; color: var(--a2); font-size: 12.5px; font-weight: 800; text-transform: capitalize; }
.adm-pill.done { background: var(--a1); border-color: var(--a1); color: #fff; }
.adm-pill.wait { background: #fff; border-color: var(--a1); color: var(--a1); }
.adm-label { display: block; margin-bottom: 6px; color: var(--muted); font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.adm-value { display: block; font-size: 16px; font-weight: 800; overflow-wrap: anywhere; }
.adm-value.total { color: var(--a1); font-size: 23px; letter-spacing: -.03em; }
.adm-cap { text-transform: capitalize; }
.adm a.adm-btn { text-decoration: none; }
.adm a.adm-btn-primary, .adm a.adm-btn-primary:hover { color: #fff; }
@keyframes adm-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
.adm-banner h1 { overflow-wrap: anywhere; }

/* Layout and cards */
.adm-card { background: #fff; border: 1px solid var(--line); border-radius: 24px; padding: 26px; box-shadow: 0 26px 44px -36px rgba(122, 11, 20, .55); animation: adm-in .6s var(--ease) both; }
.adm-card-title { display: flex; align-items: center; gap: 12px; margin: 0 0 20px; color: var(--a3); font-size: 20px; letter-spacing: -.02em; }
.adm-card-title svg { flex-shrink: 0; padding: 9px; width: 40px; height: 40px; border-radius: 13px; background: var(--soft); color: var(--a1); }
.adm-text { margin: 4px 0 0; line-height: 1.6; white-space: pre-line; overflow-wrap: anywhere; }

/* Items and totals */
.adm-item { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; padding: 16px; margin-bottom: 10px; border: 1px solid var(--line); border-radius: 16px; background: #fffafa; }
.adm-item > div { min-width: 0; }
.adm-item strong { white-space: nowrap; font-size: 17px; color: var(--a3); }
.adm-row { display: flex; justify-content: space-between; gap: 12px; padding: 12px 4px; border-bottom: 1px dashed var(--line); color: var(--muted); font-weight: 600; }
.adm-row b { color: var(--ink); text-align: right; overflow-wrap: anywhere; }
.adm-total { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 8px; padding: 16px 4px 0; font-size: 17px; font-weight: 800; }
.adm-total strong { color: var(--a1); font-size: 30px; letter-spacing: -.03em; }

/* Assignment */
.adm-assign { display: grid; gap: 12px; }
.adm-assign label { font-size: 14px; font-weight: 700; }
.adm-assign select, .adm-assign input, .adm-assign textarea { width: 100%; min-width: 0; padding: 13px 15px; border: 1.5px solid var(--line); border-radius: 13px; background: #fffafa; color: var(--ink); font-family: inherit; font-size: 15px; outline: 0; }
.adm-assign select:focus, .adm-assign input:focus, .adm-assign textarea:focus { border-color: var(--a1); box-shadow: 0 0 0 4px rgba(225, 29, 46, .12); }
.adm-warn { margin: 0; padding: 12px 15px; border-radius: 13px; background: var(--soft); border: 1px solid #f7c9ce; color: var(--a3); font-size: 14px; font-weight: 600; }

/* Activity timeline: same connected history treatment as order progress. */
.adm-timeline { display: grid; gap: 0; margin-top: 14px; }
.adm-timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 16px minmax(0, 1fr);
  gap: 13px;
  padding-bottom: 20px;
}
.adm-timeline-item:last-child { padding-bottom: 0; }
.adm-timeline-item::before {
  content: "";
  position: absolute;
  top: 17px;
  bottom: 0;
  left: 6px;
  width: 2px;
  background: var(--line);
}
.adm-timeline-item:last-child::before { display: none; }
.adm-timeline-dot {
  width: 14px;
  height: 14px;
  margin-top: 3px;
  border-radius: 50%;
  background: var(--a1);
  box-shadow: 0 0 0 4px var(--soft);
}
.adm-timeline-item:not(:first-child) .adm-timeline-dot { background: #e6a2a9; }
.adm-timeline-content { min-width: 0; padding: 0 0 2px; }
.adm-timeline-title { display: block; color: var(--a3); font-size: 15px; font-weight: 800; text-transform: capitalize; }
.adm-timeline-note { margin: 5px 0; color: var(--muted); font-size: 13.5px; line-height: 1.55; overflow-wrap: anywhere; white-space: pre-line; }
.adm-timeline-meta { color: var(--muted); font-size: 12px; }

.adm-status { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); margin-bottom: 24px; background: #fff; border: 1px solid var(--line); border-radius: 18px; overflow: hidden; }
.adm-status > div { padding: 15px 18px; border-left: 1px solid var(--line); min-width: 0; }
.adm-status > div:first-child { border-left: 0; }
.adm-heading { margin: 0 0 12px; color: var(--a3); font-size: 17px; }
.adm-actions { columns: 2 420px; column-gap: 20px; margin-bottom: 8px; }
.adm-actions > .adm-card { break-inside: avoid; margin: 0 0 20px; }
.adm-folds { display: grid; gap: 10px; }
.adm-fold { background: #fff; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
.adm-fold summary { display: flex; align-items: center; gap: 12px; padding: 15px 20px; cursor: pointer; list-style: none; }
.adm-fold summary::-webkit-details-marker { display: none; }
.adm-fold summary:hover, .adm-fold[open] summary { background: var(--soft); }
.adm-fold summary:focus-visible { outline: 2px solid var(--a1); outline-offset: -2px; }
.adm-fold summary > svg { flex-shrink: 0; color: var(--a1); }
.adm-fold-title { font-weight: 800; color: var(--a3); white-space: nowrap; }
.adm-fold-sum { margin-left: auto; min-width: 0; color: var(--muted); font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-transform: capitalize; }
.adm-fold summary i { flex-shrink: 0; width: 8px; height: 8px; border-right: 2px solid var(--a1); border-bottom: 2px solid var(--a1); transform: rotate(45deg); }
.adm-fold[open] summary i { transform: rotate(225deg); }
.adm-fold-body { padding: 18px 20px; border-top: 1px solid var(--line); }

/* compact sizing */
.adm-banner { padding: 22px 28px; border-radius: 20px; margin-bottom: 18px; }
.adm-banner h1 { margin: 10px 0 4px; font-size: clamp(24px, 3vw, 32px); }
.adm-banner p { font-size: 14.5px; }
.adm-status { margin-bottom: 22px; }
.adm-status .adm-pill { display: inline-block; }
.adm-card { padding: 20px 22px; border-radius: 18px; box-shadow: 0 18px 34px -32px rgba(122, 11, 20, .55); }
.adm-card-title { margin-bottom: 14px; font-size: 18px; }
.adm-card-title svg { width: 36px; height: 36px; border-radius: 11px; padding: 8px; }
.adm-row { padding: 10px 2px; }
.adm-assign { gap: 10px; }
.adm-assign select, .adm-assign input, .adm-assign textarea { padding: 11px 13px; background: #fff; }

@media (max-width: 860px) {
  .adm-status { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .adm-status > div { border-top: 1px solid var(--line); margin: -1px 0 0 -1px; border-left: 1px solid var(--line); }
  .adm-status > div:last-child { grid-column: 1 / -1; }
}
@media (max-width: 720px) {
  .adm-wrap { padding: 18px 14px 64px; }
  .adm-banner { padding: 24px 20px; border-radius: 20px; }
  .adm-banner h1 { overflow-wrap: anywhere; }
  .adm-banner .adm-btn { width: 100%; }
  .adm-card { padding: 20px 16px; border-radius: 18px; }
}
@media (max-width: 480px) {
  .adm-item { flex-direction: column; }
}
@media (prefers-reduced-motion: reduce) {
  .adm *, .adm *::before, .adm *::after { transition: none !important; animation: none !important; }
}
`;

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

const money = v => v == null ? "—" : `₹${Number(v).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const label = v => String(v || "—").replaceAll("_", " ");
const activityLabel = value => {
  const status = String(value || "").toLowerCase();
  const replacementLabels = {
    replacement_packed: "Replacement Packed",
    replacement_shipped: "Replacement Shipped",
    replacement_out_for_delivery: "Replacement Out for Delivery",
    replacement_delivered: "Replacement Delivered"
  };
  if (replacementLabels[status]) return replacementLabels[status];
  return label(status).replace(/\b\w/g, character => character.toUpperCase());
};
const pillTone = v =>
  v === "delivered" ? "done" : String(v || "").startsWith("pending") ? "wait" : "";

function Fold({ icon, title, summary, children }) {
  return (
    <details className="adm-fold">
      <summary>
        {icon}
        <span className="adm-fold-title">{title}</span>
        <span className="adm-fold-sum">{summary}</span>
        <i aria-hidden="true" />
      </summary>
      <div className="adm-fold-body">{children}</div>
    </details>
  );
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

/* ---------- Delivery challan print layout ---------- */
const challanStyles = `
  @page { size: A4; margin: 9mm; }
  * { box-sizing: border-box; margin: 0; padding: 0;
      -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font-family: "Segoe UI", Arial, sans-serif; color: #1f2733; font-size: 12px; line-height: 1.5; }
  .sheet { max-width: 192mm; margin: 0 auto; border: 1.5px solid #273444; border-top: 6px solid #a91527; }

  .head { display: flex; justify-content: space-between; align-items: stretch; border-bottom: 1.5px solid #273444; }
  .head > div { padding: 14px; }
  .head > div:first-child { flex: 1; }
  .brand { font-size: 22px; font-weight: 800; color: #a91527; line-height: 1.2; margin-bottom: 4px; }
  .tagline { font-size: 11px; color: #4b5565; }
  .doc { min-width: 64mm; text-align: right; background: #fbf1f2; border-left: 1px solid #c5ccd6; }
  .doc h1 { font-size: 18px; letter-spacing: 2px; color: #a91527; }
  .doc span { display: inline-block; margin-top: 6px; font-size: 13px; font-weight: 800; }

  .meta { display: grid; grid-template-columns: 1.4fr 1.3fr .8fr .7fr; border-bottom: 1px solid #c5ccd6; }
  .meta div { padding: 8px 10px; overflow-wrap: anywhere; }
  .meta div + div { border-left: 1px solid #c5ccd6; }
  .label { display: block; font-size: 9px; font-weight: 800; letter-spacing: .8px;
           text-transform: uppercase; color: #667085; }
  .meta b { font-size: 12px; }

  .transport { padding: 8px 10px; border-bottom: 1px solid #c5ccd6; background: #f4f6f8; overflow-wrap: anywhere; }

  .customer { padding: 0 10px 10px; overflow-wrap: anywhere; }
  .customer > .label { margin: 0 -10px 8px; padding: 6px 10px; background: #eef1f5;
                       border-bottom: 1px solid #c5ccd6; color: #273444; font-size: 10px; }
  .customer .name { font-size: 15px; font-weight: 800; margin-bottom: 2px; }
  .address { margin-top: 6px; padding-top: 6px; border-top: 1px dashed #c5ccd6; white-space: pre-line; }

  table { width: 100%; border-collapse: collapse; }
  th { padding: 8px 10px; background: #273444; color: #fff; text-align: left; border: 1px solid #4a5868;
       font-size: 9.5px; letter-spacing: .8px; text-transform: uppercase; }
  td { padding: 8px 10px; border: 1px solid #c5ccd6; vertical-align: top; overflow-wrap: anywhere; }
  th:first-child, td:first-child { border-left: 0; }
  th:last-child, td:last-child { border-right: 0; }
  tbody tr:nth-child(even) { background: #f7f8fa; }
  tr { break-inside: avoid; }
  .center { text-align: center; }

  .total { display: flex; justify-content: flex-end; border-bottom: 1.5px solid #273444; break-inside: avoid; }
  .total div { display: flex; justify-content: space-between; align-items: center; gap: 28px;
               min-width: 64mm; padding: 8px 12px; background: #a91527; color: #fff; font-weight: 700; }
  .total strong { font-size: 18px; }

  .closing { break-inside: avoid; }
  .note { padding: 9px 12px; border-bottom: 1px solid #c5ccd6; text-align: center; color: #4b5565; }
  .signs { display: grid; grid-template-columns: repeat(3, 1fr); }
  .sign { min-height: 105px; padding: 8px 10px; display: flex; flex-direction: column; justify-content: space-between; }
  .sign + .sign { border-left: 1px solid #c5ccd6; }
  .sign small { border-top: 1px solid #667085; padding-top: 5px; text-align: center; color: #4b5565; }
  footer { padding: 7px 10px; text-align: center; font-size: 9.5px; color: #667085;
           border-top: 1px solid #c5ccd6; background: #f4f6f8; }
`;

function buildChallanHtml(challan, challanDate) {
  const rows = (challan.items || []).map((item, index) => `
    <tr>
      <td class="center">${index + 1}</td>
      <td><b>${escapeHtml(item.product_name)}</b></td>
      <td>${escapeHtml(item.sku || "—")}</td>
      <td>${escapeHtml(item.hsn_code || "—")}</td>
      <td class="center"><b>${Number(item.quantity || 0)}</b></td>
    </tr>`).join("");

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(challan.challan_number)}</title>
  <style>${challanStyles}</style>
</head>
<body>
  <div class="sheet">
    <header class="head">
      <div>
        <div class="brand">${escapeHtml(challan.seller?.legal_name || "Vibrant Infotech")}</div>
        <div class="tagline">${escapeHtml([challan.seller?.address_line1, challan.seller?.address_line2, challan.seller?.city, challan.seller?.state, challan.seller?.pincode].filter(Boolean).join(", "))}</div>
        <div class="tagline">GSTIN: ${escapeHtml(challan.seller?.gstin || "Not configured")} · Goods dispatch document · No prices shown</div>
      </div>
      <div class="doc">
        <h1>DELIVERY CHALLAN</h1>
        <span>${escapeHtml(challan.challan_number)}</span>
      </div>
    </header>

    <section class="meta">
      <div><span class="label">Order No</span><b>${escapeHtml(challan.order_number)}</b></div>
      <div><span class="label">Challan Date</span><b>${escapeHtml(challanDate)}</b></div>
      <div><span class="label">Payment</span><b>${escapeHtml(String(challan.payment_method || "—").toUpperCase())}</b></div>
      <div><span class="label">Total Qty</span><b>${Number(challan.total_quantity || 0)}</b></div>
    </section>
    <section class="transport">
      <b>Dispatch purpose:</b> ${escapeHtml(challan.dispatch_reason || "Supply of goods")}
      &nbsp; <b>Transport mode:</b> ${escapeHtml(challan.transport_mode || "—")}
      &nbsp; <b>Vehicle / Tracking:</b> ${escapeHtml(challan.vehicle_number || "To be recorded")}
    </section>

    <section class="customer">
      <span class="label">Deliver To</span>
      <div class="name">${escapeHtml(challan.customer_name || "—")}</div>
      <div>Place of Supply: ${escapeHtml(challan.place_of_supply || "—")}</div>
      <div>${[challan.customer_mobile, challan.customer_email].filter(Boolean).map(escapeHtml).join(" &nbsp;•&nbsp; ")}</div>
      <div class="address">${escapeHtml(challan.shipping_address || "—")}</div>
    </section>

    <table>
      <thead>
        <tr>
          <th class="center" style="width:48px">#</th>
          <th>Product</th>
          <th style="width:20%">SKU</th>
          <th style="width:18%">HSN</th>
          <th class="center" style="width:64px">Qty</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>

    <div class="total">
      <div>Total quantity <strong>${Number(challan.total_quantity || 0)}</strong></div>
    </div>

    <div class="closing">
      <p class="note">Received the above goods in good condition.</p>
      <div class="signs">
        <div class="sign"><span class="label">Delivery Staff</span><small>Name &amp; Signature</small></div>
        <div class="sign"><span class="label">Customer</span><small>Signature &amp; Date</small></div>
        <div class="sign"><span class="label">For ${escapeHtml(challan.seller?.legal_name || "Vibrant Infotech")}</span><small>Authorized Signature</small></div>
      </div>
      <footer>This is a computer-generated delivery challan.</footer>
    </div>
  </div>
  <script>window.onload = () => { window.focus(); window.print(); };</script>
</body>
</html>`;
}

export default function AdminOrderDetail() {
  const { can } = useAdminPermissions();
  const canViewOrders = can("orders", "view");
  const canEditOrders = can("orders", "edit");
  const canEditReturns = can("returns_replacements", "edit");
  const canEditRefunds = can("refunds", "edit");
  const canCreateRefunds = can("refunds", "create");
  const canViewRefunds = can("refunds", "view") || canEditRefunds || canCreateRefunds;
  const canLoadStaff = can("delivery_staff", "view") || canEditOrders || canEditReturns;

  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [staff, setStaff] = useState([]);
  const [assignedStaff, setAssignedStaff] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [statusSaving, setStatusSaving] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState("");
  const [refund, setRefund] = useState(null);
  const [refundMethod, setRefundMethod] = useState("upi");
  const [refundReference, setRefundReference] = useState("");
  const [refundNote, setRefundNote] = useState("");
  const [refundSaving, setRefundSaving] = useState(false);
  const [returnStaffId, setReturnStaffId] = useState("");
  const [returnAdminNote, setReturnAdminNote] = useState("");
  const [inspectionResult, setInspectionResult] = useState("passed");
  const [inspectionNote, setInspectionNote] = useState("");
  const [returnSaving, setReturnSaving] = useState(false);
  const [replacementStatus, setReplacementStatus] = useState("packed");
  const [replacementDeliveryStaffId, setReplacementDeliveryStaffId] = useState("");
  const [replacementAssignSaving, setReplacementAssignSaving] = useState(false);
  const [replacementCourier, setReplacementCourier] = useState("");
  const [replacementTrackingNumber, setReplacementTrackingNumber] = useState("");
  const [replacementDispatchNote, setReplacementDispatchNote] = useState("");
  const [replacementTrackingSaving, setReplacementTrackingSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const [d, s, r] = await Promise.all([
        apiRequest(`/orders/admin/${id}`),
        canLoadStaff ? apiRequest("/delivery/admin/staff") : Promise.resolve({ staff: [] }),
        canViewRefunds ? apiRequest(`/delivery/admin/orders/${id}/refund`) : Promise.resolve({ refund: null })
      ]);
      setOrder(d.order);
      setStaff(s.staff || []);
      setRefund(r.refund || null);
      if (["upi", "bank_transfer"].includes(d.order.product_return?.refund_payment_method)) {
        setRefundMethod(d.order.product_return.refund_payment_method);
      }
      setAssignedStaff(d.order.delivery_staff_id ? String(d.order.delivery_staff_id) : "");
      setReturnStaffId(d.order.product_return?.delivery_staff_id ? String(d.order.product_return.delivery_staff_id) : "");
      setReplacementStatus(d.order.product_return?.replacement_status || "packed");
      setReplacementDeliveryStaffId(d.order.product_return?.replacement_delivery_staff_id ? String(d.order.product_return.replacement_delivery_staff_id) : "");
      setReplacementCourier(d.order.product_return?.replacement_courier || "");
      setReplacementTrackingNumber(d.order.product_return?.replacement_tracking_number || "");
      setReplacementDispatchNote(d.order.product_return?.replacement_dispatch_note || "");
      setError("");
    } catch (e) { setError(e.message); }
  }, [id, canLoadStaff, canViewRefunds]);

  useEffect(() => { load(); }, [load]);

  const FINAL_ORDER_STATUSES = ["delivered", "cancelled"];

  async function updateOrderStatus(nextStatus) {
    if (!order || statusSaving || nextStatus === order.order_status ||
        !(order.allowed_statuses || []).includes(nextStatus)) return;

    if (FINAL_ORDER_STATUSES.includes(nextStatus) &&
        !window.confirm(`Mark order ${order.order_number} as ${label(nextStatus)}? This action is final and cannot be changed from the admin screen.`)) {
      return;
    }

    setStatusSaving(true);
    setError("");
    setMessage("");
    try {
      await apiRequest(`/orders/admin/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({
          order_status: nextStatus,
          ...(nextStatus === "shipped" && trackingNumber.trim() ? { tracking_number: trackingNumber.trim() } : {})
        })
      });
      setMessage(`Order ${order.order_number} updated to ${label(nextStatus)}.`);
      setTrackingNumber("");
      await load();
    } catch (e) {
      setError(e.message || "Unable to update order status.");
    } finally {
      setStatusSaving(false);
    }
  }

  async function assign() {
    if (saving || order?.assignment_locked || (!assignedStaff && !order?.can_unassign_delivery)) return;
    setSaving(true); setError(""); setMessage("");
    try {
      await apiRequest(`/delivery/admin/orders/${id}/assign`, {
        method: "PATCH",
        body: JSON.stringify({ delivery_staff_id: assignedStaff || null })
      });
      setMessage("Delivery assignment updated.");
      await load();
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  }

  async function printDeliveryChallan() {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      setError("Allow pop-ups to print the delivery challan.");
      return;
    }
    printWindow.document.write("<p style='font-family:Arial;padding:24px'>Loading delivery challan…</p>");
    try {
      const data = await apiRequest(`/orders/admin/${id}/challan`);
      const challan = data.challan;
      const challanDate = new Intl.DateTimeFormat("en-IN", { timeZone: IST_TIME_ZONE, dateStyle: "medium" })
        .format(parseISTDate(challan.generated_at) || new Date());
      const html = buildChallanHtml(challan, challanDate);
      printWindow.document.open();
      printWindow.document.write(html);
      printWindow.document.close();
    } catch (e) {
      printWindow.close();
      setError(e.message || "Unable to generate delivery challan.");
    }
  }

  async function printTaxInvoice() {
    setError(""); setMessage("");
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      setError("Allow pop-ups to print the tax invoice.");
      return;
    }
    printWindow.document.write("<p style='font-family:Arial;padding:24px'>Preparing tax invoice…</p>");
    try {
      const data = await apiRequest(`/orders/admin/${id}/invoice`, { method: "POST" });
      printInvoice(data.invoice, printWindow);
      if (data.invoice.document_status === "draft") {
        setMessage(`Draft invoice ${data.invoice.invoice_number} created. It is NOT a valid tax invoice yet. Complete the accounting setup shown in the printed draft.`);
      } else {
        setMessage(`Tax invoice ${data.invoice.invoice_number} is ready.`);
      }
    } catch (e) {
      printWindow.close();
      setError(e.message || "Unable to generate tax invoice.");
    }
  }

  async function createRefund() {
    if (!refundEligible || refundSaving) return;
    const isReturnRefund = Boolean(order?.product_return);
    const confirmText = isReturnRefund
      ? "Record the refund for the returned products only? The refund will remain Processing until you confirm the money has been returned."
      : "Record a full refund for this paid order? The refund will remain Processing until you confirm the money has been returned.";
    if (!window.confirm(confirmText)) return;
    setRefundSaving(true); setError(""); setMessage("");
    try {
      await apiRequest(`/delivery/admin/orders/${id}/refund`, {
        method: "POST",
        body: JSON.stringify({
          refund_method: refundMethod,
          transaction_reference: refundReference,
          admin_note: refundNote
        })
      });
      setMessage("Refund recorded as processing.");
      setRefundReference("");
      await load();
    } catch (e) { setError(e.message); }
    finally { setRefundSaving(false); }
  }

  async function updateRefundStatus(status) {
    const promptText = status === "refunded"
      ? "Confirm that the money has actually been returned to the customer?"
      : "Mark this refund attempt as failed? The order will remain paid.";
    if (!window.confirm(promptText)) return;
    setRefundSaving(true); setError(""); setMessage("");
    try {
      await apiRequest(`/delivery/admin/refunds/${refund.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ refund_status: status, admin_note: refundNote, transaction_reference: refundReference })
      });
      setMessage(status === "refunded" ? "Refund completed." : "Refund marked failed.");
      setRefundReference(""); setRefundNote("");
      await load();
    } catch (e) { setError(e.message); }
    finally { setRefundSaving(false); }
  }

  async function retryRefund() {
    if (refundSaving || refund?.refund_status !== "failed") return;
    if (!window.confirm("Record a new manual refund attempt? This action does not transfer money.")) return;
    setRefundSaving(true); setError(""); setMessage("");
    try {
      await apiRequest(`/delivery/admin/refunds/${refund.id}/retry`, {
        method: "PATCH",
        body: JSON.stringify({ transaction_reference: refundReference, admin_note: refundNote })
      });
      setRefundReference(""); setRefundNote("");
      setMessage("Refund retry recorded as processing. Verify the actual transfer before confirming.");
      await load();
    } catch (e) { setError(e.message); }
    finally { setRefundSaving(false); }
  }

  async function reviewReturn(decision) {
    const note = returnAdminNote.trim();
    if (decision === "reject" && !note) {
      setError("Please enter a reason before rejecting this return.");
      return;
    }
    const requestLabel = order?.product_return?.request_type === "replacement" ? "replacement" : "refund";
    const promptText = decision === "approve"
      ? `Approve this ${requestLabel} request? Pickup can be assigned after approval.`
      : `Reject this ${requestLabel} request?`;
    if (!window.confirm(promptText)) return;
    setReturnSaving(true); setError(""); setMessage("");
    try {
      await apiRequest(`/orders/admin/returns/${order.product_return.id}/review`, {
        method: "PATCH",
        body: JSON.stringify({ decision, admin_note: note })
      });
      setMessage(
        decision === "approve"
          ? `${requestLabel.charAt(0).toUpperCase() + requestLabel.slice(1)} request approved. Assign delivery staff for pickup.`
          : `${requestLabel.charAt(0).toUpperCase() + requestLabel.slice(1)} request rejected.`
      );
      await load();
    } catch (e) { setError(e.message); }
    finally { setReturnSaving(false); }
  }

  async function assignReturnPickup() {
    if (!returnStaffId) {
      setError("Select delivery staff for the return pickup.");
      return;
    }
    setReturnSaving(true); setError(""); setMessage("");
    try {
      await apiRequest(`/orders/admin/returns/${order.product_return.id}/assign`, {
        method: "PATCH",
        body: JSON.stringify({ delivery_staff_id: returnStaffId })
      });
      setMessage("Return pickup assigned to delivery staff.");
      await load();
    } catch (e) { setError(e.message); }
    finally { setReturnSaving(false); }
  }

  async function assignReplacementDelivery() {
    const returnId = order?.product_return?.id;
    if (!returnId || !replacementDeliveryStaffId) {
      setError("Select a delivery partner for the replacement.");
      return;
    }
    setReplacementAssignSaving(true);
    setError("");
    setMessage("");
    try {
      const result = await apiRequest(`/orders/admin/returns/${returnId}/assign-replacement`, {
        method: "PATCH",
        body: JSON.stringify({ delivery_staff_id: replacementDeliveryStaffId })
      });
      setMessage(result.message || "Replacement delivery assigned.");
      await load();
    } catch (e) {
      setError(e.message || "Unable to assign replacement delivery.");
    } finally {
      setReplacementAssignSaving(false);
    }
  }

  async function saveReplacementTracking() {
    const returnId = order?.product_return?.id;
    if (!returnId) {
      setError("Replacement request not found for this order.");
      return;
    }
    if (!replacementCourier.trim() || !replacementTrackingNumber.trim()) {
      setError("Enter both courier name and tracking number before saving.");
      return;
    }
    setReplacementTrackingSaving(true);
    setError("");
    setMessage("");
    try {
      const result = await apiRequest(`/orders/admin/returns/${returnId}/replacement-tracking`, {
        method: "PATCH",
        body: JSON.stringify({
          replacement_status: replacementStatus,
          replacement_courier: replacementCourier.trim(),
          replacement_tracking_number: replacementTrackingNumber.trim(),
          replacement_dispatch_note: replacementDispatchNote.trim()
        })
      });
      setMessage(result.message || "Replacement tracking saved.");
      await load();
    } catch (e) {
      setError(e.message || "Unable to save replacement tracking.");
    } finally {
      setReplacementTrackingSaving(false);
    }
  }

  async function saveReturnInspection() {
    if (!inspectionNote.trim()) {
      setError("Enter inspection notes before saving the result.");
      return;
    }
    const requestLabel = order?.product_return?.request_type === "replacement" ? "replacement" : "refund";
    const promptText = inspectionResult === "passed"
      ? `Confirm that the returned product passed inspection? This will make it eligible for ${requestLabel}.`
      : `Confirm that the returned product failed inspection? ${requestLabel.charAt(0).toUpperCase() + requestLabel.slice(1)} will remain blocked.`;
    if (!window.confirm(promptText)) return;
    setReturnSaving(true); setError(""); setMessage("");
    try {
      await apiRequest(`/orders/admin/returns/${order.product_return.id}/inspection`, {
        method: "PATCH",
        body: JSON.stringify({ result: inspectionResult, inspection_note: inspectionNote.trim() })
      });
      setMessage(
        inspectionResult === "passed"
          ? `Inspection passed. ${requestLabel.charAt(0).toUpperCase() + requestLabel.slice(1)} is now eligible.`
          : `Inspection failed. ${requestLabel.charAt(0).toUpperCase() + requestLabel.slice(1)} is blocked.`
      );
      await load();
    } catch (e) { setError(e.message); }
    finally { setReturnSaving(false); }
  }

  const locked = Boolean(order?.assignment_locked);
  const allowedStatuses = order?.allowed_statuses || [];
  const returnRefundAmount = order?.product_return?.refund_estimate;
  const isReplacementRequest = order?.product_return?.request_type === "replacement";
  const refundEligible = order?.payment_status === "paid" && (order?.product_return
    ? order.order_status === "delivered" && order.product_return.request_type === "refund" &&
      order.product_return.return_status === "refund_pending" && order.product_return.inspection_result === "passed" &&
      Number(returnRefundAmount) > 0 && !!order.product_return.refund_destination
    : order.order_status === "cancelled");
  const replacementCurrent = order?.product_return?.replacement_status || "packed";
  const replacementStages = ["packed", "shipped", "out_for_delivery", "delivered"];
  const replacementNext = replacementStages[replacementStages.indexOf(replacementCurrent) + 1];
  const replacementOptions = [replacementCurrent,
    ...(!order?.product_return?.replacement_delivery_staff_id && replacementNext ? [replacementNext] : [])];
  const requestLabel = isReplacementRequest ? "Replacement" : "Refund";

  return (
    <div className="adm">
      <style>{css}</style>
      <Navbar admin />

      <main className="adm-wrap">
        <header className="adm-banner">
          <div>
            <span className="adm-eyebrow">ORDER DETAILS</span>
            <h1>{order ? order.order_number : "Order"}</h1>
            <p>Update status here. Open any section below for full details.</p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {order && ["confirmed", "processing", "packing", "ready_to_ship", "shipped", "delivered"].includes(order.order_status) && (
              <>
                <button type="button" className="adm-btn adm-btn-light" hidden={!canViewOrders} onClick={printTaxInvoice}>
                  <Receipt size={17} /> Tax invoice / Print
                </button>
                <button type="button" className="adm-btn adm-btn-light" hidden={!canViewOrders} onClick={printDeliveryChallan}>
                  <Receipt size={17} /> Delivery challan / Print
                </button>
              </>
            )}
            <Link to="/admin/orders" className="adm-btn adm-btn-light">
              <ArrowLeft size={17} /> Back to orders
            </Link>
          </div>
        </header>

        {error && <p role="alert" className="adm-alert error">{error}</p>}
        {message && <p role="status" className="adm-alert success">{message}</p>}
        {!order && !error && <div className="adm-empty">Loading order…</div>}

        {order && (
          <>
            <section className="adm-status" aria-label="Order status">
              {[
                ["Order", order.order_status],
                ["Shipping", order.shipping_status],
                ["Payment", order.payment_status]
              ].map(([title, value]) => (
                <div key={title}>
                  <span className="adm-label">{title}</span>
                  <span className={`adm-pill ${pillTone(value)}`}>{label(value)}</span>
                </div>
              ))}
              <div>
                <span className="adm-label">Method</span>
                <span className="adm-value">{String(order.payment_method || "—").toUpperCase()}</span>
              </div>
              <div>
                <span className="adm-label">Total</span>
                <span className="adm-value total">{money(order.total_amount)}</span>
              </div>
            </section>

            <h2 className="adm-heading">Update status</h2>
            <section className="adm-card" style={{ marginBottom: 20 }}>
              <h2 className="adm-card-title"><Package size={22} /> Order fulfilment status</h2>
              <div className="adm-assign">
                <label htmlFor="order-status">Order status</label>
                {canEditOrders ? (
                  <>
                    {allowedStatuses.includes("shipped") && order.payment_method === "razorpay" && !Number(order.is_replacement) && (
                      <>
                        <label htmlFor="dispatch-tracking">Courier tracking / dispatch reference (optional)</label>
                        <input id="dispatch-tracking" maxLength={150} value={trackingNumber} onChange={e => setTrackingNumber(e.target.value)} placeholder="Enter AWB or dispatch reference before marking shipped" />
                      </>
                    )}
                    <select
                      id="order-status"
                      value={order.order_status || "pending_confirmation"}
                      disabled={statusSaving || !allowedStatuses.length}
                      onChange={e => updateOrderStatus(e.target.value)}
                    >
                      {[order.order_status, ...allowedStatuses].map(status => (
                        <option key={status} value={status}>{label(status)}</option>
                      ))}
                    </select>
                    <p className="adm-muted">
                      Update the order through confirmation, processing, packing, dispatch and delivery.
                      Delivered and cancelled orders are final.
                    </p>
                    {order.fulfilment_block_reason && (
                      <p className="adm-warn">{order.fulfilment_block_reason}</p>
                    )}
                    {order.order_status === "cancelled" && order.payment_status === "paid" && !refund && (
                      <p className="adm-warn">Payment received for this cancelled order. Review the Refund section; no automatic refund is issued.</p>
                    )}
                  </>
                ) : (
                  <span className="adm-value">{label(order.order_status)}</span>
                )}
                {statusSaving && <p className="adm-muted">Saving order status…</p>}
              </div>
            </section>
            <div className="adm-actions">
              {order.product_return && (
                <section className="adm-card">
                  <h2 className="adm-card-title"><Package size={22} /> {requestLabel} request</h2>
                  <div className="adm-row">
                    <span>Return status</span>
                    <span className={`adm-pill ${["completed", "refunded"].includes(order.product_return.return_status) ? "done" : "wait"}`}>
                      {label(order.product_return.return_status)}
                    </span>
                  </div>
                  {order.product_return.request_type === "refund" && (
                    <div className="adm-warn" style={{ marginTop: 12 }}>
                      <strong>Customer refund destination</strong>
                      <p style={{ margin: "7px 0 0" }}>Method: {label(order.product_return.refund_payment_method)}</p>
                      {order.product_return.refund_destination?.upi_id && <p style={{ margin: "5px 0 0" }}>UPI ID: {order.product_return.refund_destination.upi_id}</p>}
                      {order.product_return.refund_destination?.account_holder && <>
                        <p style={{ margin: "5px 0 0" }}>Account holder: {order.product_return.refund_destination.account_holder}</p>
                        <p style={{ margin: "5px 0 0" }}>Bank: {order.product_return.refund_destination.bank_name}</p>
                        <p style={{ margin: "5px 0 0" }}>Account: {order.product_return.refund_destination.account_number}</p>
                        <p style={{ margin: "5px 0 0" }}>IFSC: {order.product_return.refund_destination.ifsc}</p>
                      </>}
                      <p style={{ margin: "8px 0 0" }}>Refund timeline: 3–4 business days after inspection and approval.</p>
                    </div>
                  )}
                  <div className="adm-assign" style={{ marginTop: 16 }}>
                    <div className="adm-row">
                      <span>Delivery staff</span>
                      <b>{order.product_return.delivery_staff_name || "Not assigned"}</b>
                    </div>
                    {["requested", "under_review"].includes(order.product_return.return_status) && (
                      <>
                        <label htmlFor="return-admin-note">Admin review note {order.product_return.return_status === "requested" ? "(required for rejection)" : ""}</label>
                        <textarea id="return-admin-note" rows="3" value={returnAdminNote} onChange={e => setReturnAdminNote(e.target.value)} placeholder="Add review notes or rejection reason" />
                        <div className="adm-pills">
                          <button type="button" className="adm-btn adm-btn-primary" disabled={returnSaving} hidden={!canEditReturns} onClick={() => reviewReturn("approve")}>{returnSaving ? "Saving…" : `Approve ${requestLabel.toLowerCase()}`}</button>
                          <button type="button" className="adm-btn adm-btn-danger" disabled={returnSaving || !returnAdminNote.trim()} hidden={!canEditReturns} onClick={() => reviewReturn("reject")}>Reject {requestLabel.toLowerCase()}</button>
                        </div>
                      </>
                    )}

                    {["pickup_pending", "pickup_assigned"].includes(order.product_return.return_status) && (
                      <>
                        <label htmlFor="return-delivery-staff">Assign return pickup to</label>
                        <select id="return-delivery-staff" value={returnStaffId} hidden={!canEditReturns} onChange={e => setReturnStaffId(e.target.value)}>
                          <option value="">Select delivery staff</option>
                          {staff.filter(person => person.is_active).map(person => <option key={person.id} value={person.id}>{person.full_name} — {person.mobile}</option>)}
                        </select>
                        <button type="button" className="adm-btn adm-btn-primary" disabled={returnSaving || !returnStaffId} hidden={!canEditReturns} onClick={assignReturnPickup}>{returnSaving ? "Saving…" : order.product_return.return_status === "pickup_assigned" ? "Reassign pickup" : "Assign pickup"}</button>
                      </>
                    )}

                    {["received_at_warehouse", "inspection_pending"].includes(order.product_return.return_status) && (
                      <>
                        <label htmlFor="inspection-result">Product inspection result</label>
                        <select id="inspection-result" value={inspectionResult} hidden={!canEditReturns} onChange={e => setInspectionResult(e.target.value)}>
                          <option value="passed">Passed – {isReplacementRequest ? "eligible for replacement" : "eligible for refund"}</option>
                          <option value="failed">Failed – {isReplacementRequest ? "block replacement" : "block refund"}</option>
                        </select>
                        <label htmlFor="inspection-note">Inspection notes (required)</label>
                        <textarea id="inspection-note" rows="3" value={inspectionNote} hidden={!canEditReturns} onChange={e => setInspectionNote(e.target.value)} placeholder="Condition, serial number, accessories and test results" />
                        <button type="button" className="adm-btn adm-btn-primary" disabled={returnSaving || !inspectionNote.trim()} hidden={!canEditReturns} onClick={saveReturnInspection}>{returnSaving ? "Saving…" : "Save inspection"}</button>
                      </>
                    )}

                    {order.product_return.return_status === "inspection_failed" && (
                      <p className="adm-warn">
                        Inspection failed. {requestLabel} is blocked until the request is resolved by an admin.
                      </p>
                    )}
                    {order.product_return.return_status === "refund_pending" && (
                      <p className="adm-warn">
                        Inspection passed. You can now record the return refund in the Refund section.
                      </p>
                    )}
                    {isReplacementRequest && order.product_return.inspection_result === "passed" &&
                      ["replacement_pending", "replacement_delivered"].includes(order.product_return.return_status) && (
                      <div className="adm-assign" style={{ marginTop: 22, paddingTop: 20, borderTop: "1px solid var(--line)" }}>
                        <h3 style={{ margin: "0 0 4px", color: "var(--a3)" }}>Replacement dispatch tracking</h3>
                        <p className="adm-muted">Tracking is attached to this original order. Saving will not create another order or payment.</p>
                        {order.product_return.return_status === "replacement_pending" && order.product_return.replacement_status !== "delivered" &&
                          (order.product_return.replacement_delivery_staff_id || replacementCurrent === "packed") && (
                          <div style={{ margin: "14px 0", padding: 14, border: "1px solid var(--line)", borderRadius: 12 }}>
                            <label htmlFor="replacement-delivery-staff">Assign replacement delivery partner</label>
                            <select
                              id="replacement-delivery-staff"
                              value={replacementDeliveryStaffId}
                              hidden={!canEditReturns} onChange={e => setReplacementDeliveryStaffId(e.target.value)}
                            >
                              <option value="">Select delivery partner</option>
                              {staff.filter(person => person.is_active).map(person => (
                                <option key={person.id} value={person.id}>{person.full_name} — {person.mobile}</option>
                              ))}
                            </select>
                            {order.product_return.replacement_delivery_staff_name && (
                              <p className="adm-muted">Currently assigned to: {order.product_return.replacement_delivery_staff_name}</p>
                            )}
                            <button
                              type="button"
                              className="adm-btn adm-btn-primary adm-btn-block"
                              style={{ marginTop: 12 }}
                              disabled={replacementAssignSaving || !replacementDeliveryStaffId}
                              hidden={!canEditReturns} onClick={assignReplacementDelivery}
                            >
                              {replacementAssignSaving ? "Assigning…" : order.product_return.replacement_delivery_staff_id ? "Reassign delivery partner" : "Assign delivery partner"}
                            </button>
                            {order.product_return.replacement_delivery_assigned_at && (
                              <p className="adm-muted">Assigned: {formatISTDateTime(order.product_return.replacement_delivery_assigned_at)}</p>
                            )}
                          </div>
                        )}
                        {order.product_return.replacement_status && (
                          <div className="adm-row">
                            <span>Current replacement status</span>
                            <b className="adm-cap">{label(order.product_return.replacement_status)}</b>
                          </div>
                        )}
                        {order.product_return.replacement_status === "delivered" || order.product_return.return_status === "replacement_delivered" ? (
                          <p className="adm-muted" style={{ marginTop: 12, color: "var(--ok)", fontWeight: 700 }}>
                            Replacement delivered. Tracking is read-only and can no longer be changed.
                          </p>
                        ) : (
                          <>
                            <label htmlFor="replacement-status">Replacement status</label>
                            <select id="replacement-status" value={replacementStatus} hidden={!canEditReturns} onChange={e => setReplacementStatus(e.target.value)}>
                              {replacementOptions.map(status => <option key={status} value={status}>{label(status)}</option>)}
                            </select>
                            {order.product_return.replacement_delivery_staff_id && <p className="adm-muted">The assigned delivery partner advances the delivery status. Admin can update tracking details at the current stage.</p>}
                            <label htmlFor="replacement-courier">Courier name</label>
                            <input id="replacement-courier" value={replacementCourier} hidden={!canEditReturns} onChange={e => setReplacementCourier(e.target.value)} placeholder="e.g. Delhivery, Blue Dart" />
                            <label htmlFor="replacement-tracking-number">Tracking / AWB number</label>
                            <input id="replacement-tracking-number" value={replacementTrackingNumber} hidden={!canEditReturns} onChange={e => setReplacementTrackingNumber(e.target.value)} placeholder="Enter courier tracking number" />
                            <label htmlFor="replacement-dispatch-note">Dispatch note</label>
                            <textarea id="replacement-dispatch-note" rows="3" value={replacementDispatchNote} onChange={e => setReplacementDispatchNote(e.target.value)} placeholder="Optional dispatch or delivery note" />
                            <button type="button" className="adm-btn adm-btn-primary adm-btn-block" disabled={replacementTrackingSaving || !replacementCourier.trim() || !replacementTrackingNumber.trim()} hidden={!canEditReturns} onClick={saveReplacementTracking}>
                              {replacementTrackingSaving ? "Saving replacement tracking…" : "Save replacement tracking"}
                            </button>
                          </>
                        )}
                        {order.product_return.replacement_shipped_at && <p className="adm-muted">Shipped: {formatISTDateTime(order.product_return.replacement_shipped_at)}</p>}
                        {order.product_return.replacement_delivered_at && <p className="adm-muted">Delivered: {formatISTDateTime(order.product_return.replacement_delivered_at)}</p>}
                      </div>
                    )}
                  </div>
                </section>
              )}

              {(order.payment_method === "cod" || Number(order.is_replacement) === 1) && (
                <section className="adm-card">
                  <h2 className="adm-card-title">
                    <Truck size={22} /> {Number(order.is_replacement) === 1 ? "Replacement delivery assignment" : "Delivery assignment"}
                  </h2>
                  {Number(order.is_replacement) === 1 && (
                    <p className="adm-muted">
                      This is a no-charge replacement order. Assign delivery staff to dispatch it to the customer.
                    </p>
                  )}
                  <div className="adm-assign">
                    <label htmlFor="delivery-staff">Delivery staff</label>
                    <p className="adm-muted">Currently assigned: {order.delivery_staff_name || "Not assigned"}</p>
                    <select id="delivery-staff" value={assignedStaff} hidden={!canEditOrders} disabled={locked || saving} onChange={e => setAssignedStaff(e.target.value)}>
                      <option value="" disabled={!order.can_unassign_delivery}>Unassigned</option>
                      {order.delivery_staff_id && !staff.some(person => String(person.id) === String(order.delivery_staff_id) && Number(person.is_active) === 1) && (
                        <option value={String(order.delivery_staff_id)} disabled>{order.delivery_staff_name || "Previous staff"} (inactive)</option>
                      )}
                      {staff.filter(person => Number(person.is_active) === 1).map(person => (
                        <option key={person.id} value={person.id}>{person.full_name} — {person.mobile}</option>
                      ))}
                    </select>
                    <button type="button" className="adm-btn adm-btn-primary" disabled={saving || locked || (!assignedStaff && !order.can_unassign_delivery) || String(assignedStaff) === String(order.delivery_staff_id || "")} hidden={!canEditOrders} onClick={assign}>
                      {saving ? "Saving…" : "Save assignment"}
                    </button>
                    {locked && <p className="adm-warn">Assignment is locked for delivered or cancelled orders.</p>}
                    {!locked && !order.can_unassign_delivery && <p className="adm-muted">Dispatched orders must stay assigned. You can reassign to another active staff member.</p>}
                    {order.payment_method === "cod" && order.cod_collection && (
                      <div className="adm-muted" style={{ marginTop: 12 }}>
                        <strong>COD collection: </strong>
                        <span style={{ textTransform: "capitalize" }}>{order.cod_collection.collection_status}</span>
                        {" · "}{money(order.cod_collection.amount)}
                      </div>
                    )}
                  </div>
                </section>
              )}

              {canViewRefunds && <section className="adm-card">
                <h2 className="adm-card-title"><Receipt size={22} /> Manual refund</h2>
                {refund ? (
                  <>
                    <div className="adm-row"><span>Refund amount</span><b>{money(refund.refund_amount)}</b></div>
                    <div className="adm-row"><span>Refund method</span><b className="adm-cap">{label(refund.refund_method)}</b></div>
                    <div className="adm-row"><span>Refund status</span><span className={`adm-pill ${refund.refund_status === "refunded" ? "done" : refund.refund_status === "processing" ? "wait" : ""}`}>{label(refund.refund_status)}</span></div>
                    <div className="adm-row"><span>Transaction reference</span><b>{refund.transaction_reference || "—"}</b></div>
                    <div className="adm-row"><span>Initiated</span><b>{refund.initiated_at ? formatISTDateTime(refund.initiated_at) : "—"}</b></div>
                    {refund.completed_at && <div className="adm-row"><span>Reviewed</span><b>{formatISTDateTime(refund.completed_at)}</b></div>}
                    {refund.admin_note && <p className="adm-muted">Note: {refund.admin_note}</p>}
                    {refund.refund_status === "processing" && (
                      <div className="adm-assign">
                        <label htmlFor="refund-confirm-reference">Confirmed transfer reference (required to complete)</label>
                        <input id="refund-confirm-reference" value={refundReference} onChange={e => setRefundReference(e.target.value)}
                          placeholder={refund.transaction_reference || "Enter actual bank / UPI transfer reference"} maxLength={150} hidden={!canEditRefunds} />
                        <label htmlFor="refund-note">Admin note (required if failed)</label>
                        <textarea id="refund-note" rows="3" value={refundNote} hidden={!canCreateRefunds && !canEditRefunds} onChange={e => setRefundNote(e.target.value)} />
                        <button type="button" className="adm-btn adm-btn-primary" disabled={refundSaving || !(refundReference.trim() || refund.transaction_reference)} hidden={!canEditRefunds} onClick={() => updateRefundStatus("refunded")}>
                          {refundSaving ? "Saving…" : "Confirm money returned"}
                        </button>
                        <button type="button" className="adm-btn adm-btn-danger" disabled={refundSaving || !refundNote.trim()} hidden={!canEditRefunds} onClick={() => updateRefundStatus("failed")}>
                          Mark refund failed
                        </button>
                      </div>
                    )}
                    {refund.refund_status === "failed" && canEditRefunds && (
                      <div className="adm-assign">
                        <label htmlFor="refund-retry-reference">New transfer reference (optional until completion)</label>
                        <input id="refund-retry-reference" value={refundReference} onChange={e => setRefundReference(e.target.value)} maxLength={150} />
                        <label htmlFor="refund-retry-note">Retry note</label>
                        <textarea id="refund-retry-note" value={refundNote} rows="3" onChange={e => setRefundNote(e.target.value)} />
                        <button type="button" className="adm-btn adm-btn-primary" disabled={refundSaving || (!!refundReference.trim() && refundReference.trim() === refund.transaction_reference)} onClick={retryRefund}>
                          {refundSaving ? "Saving…" : "Retry manual refund"}
                        </button>
                      </div>
                    )}
                  </>
                ) : refundEligible ? (
                  <div className="adm-assign">
                    <p className="adm-muted">{order.product_return ? "Record the refund for the returned products only. The backend calculates the return-item amount. The refund remains Processing until you confirm the money has been returned." : "Record a full manual refund. The order will remain Paid until you confirm that the money has been returned."}</p>
                    <label htmlFor="refund-method">Refund method</label>
                    <select id="refund-method" value={refundMethod} hidden={!canCreateRefunds} disabled={!!order.product_return} onChange={e => setRefundMethod(e.target.value)}>
                      <option value="upi">UPI</option>
                      <option value="bank_transfer">Bank transfer</option>
                    </select>
                    <label htmlFor="refund-reference">Transaction reference (optional until completion)</label>
                    <input id="refund-reference" value={refundReference} hidden={!canCreateRefunds} onChange={e => setRefundReference(e.target.value)} maxLength={150} />
                    <label htmlFor="refund-note-new">Admin note (optional)</label>
                    <textarea id="refund-note-new" rows="3" value={refundNote} hidden={!canCreateRefunds && !canEditRefunds} onChange={e => setRefundNote(e.target.value)} />
                    <div className="adm-row"><span>{order.product_return ? "Return item refund amount" : "Full refund amount"}</span><b>{money(order.product_return ? returnRefundAmount : order.total_amount)}</b></div>
                    <button type="button" className="adm-btn adm-btn-primary" disabled={refundSaving} hidden={!canCreateRefunds} onClick={createRefund}>
                      {refundSaving ? "Saving…" : "Record refund"}
                    </button>
                  </div>
                ) : (
                  <p className="adm-warn">{order.payment_status !== "paid" ? "Refund is available only for orders with Paid payment status." : !order.product_return ? "A full manual refund is available only for a paid cancelled order." : "A return refund requires passed inspection, an eligible refund amount and available customer refund details."}</p>
                )}
              </section>}
            </div>

            <h2 className="adm-heading">Details</h2>
            <div className="adm-folds">
              <Fold
                icon={<Package size={19} />}
                title="Products"
                summary={`${order.items.length} ${order.items.length === 1 ? "item" : "items"} · ${money(order.total_amount)}`}
              >
                {order.items.map((i, index) => (
                  <div className="adm-item" key={`${i.product_id}-${index}`}>
                    <div>
                      <span className="adm-value">{i.product_name} × {i.quantity}</span>
                      {i.sku && <div className="adm-muted">SKU: {i.sku}</div>}
                      <div className="adm-muted">
                        Item: {money(i.unit_price)} each · Delivery: {money(i.delivery_charge_per_unit)} per unit × {i.quantity} = {money(i.delivery_total)}
                      </div>
                    </div>
                    <strong>{money(i.line_total)}</strong>
                  </div>
                ))}
                <div className="adm-row"><span>Subtotal</span><b>{money(order.subtotal)}</b></div>
                <div className="adm-row"><span>Product delivery charges</span><b>{money(order.shipping_charge)}</b></div>
                <div className="adm-total"><span>Total</span><strong>{money(order.total_amount)}</strong></div>
              </Fold>

              <Fold icon={<User size={19} />} title="Customer" summary={order.customer_name}>
                <span className="adm-value">{order.customer_name}</span>
                <div className="adm-muted">{order.customer_email}</div>
                <div className="adm-muted">{order.customer_mobile}</div>
              </Fold>

              <Fold icon={<MapPin size={19} />} title="Delivery address" summary={order.shipping_address}>
                <p className="adm-text">{order.shipping_address}</p>
              </Fold>

              {order.product_return && (
                <>
                  <Fold
                    icon={<Receipt size={19} />}
                    title={`${requestLabel} details`}
                    summary={order.product_return.return_number}
                  >
                  <div className="adm-row">
                    <span>Return Number</span>
                    <b>{order.product_return.return_number || "—"}</b>
                  </div>
                  <div className="adm-row">
                    <span>Return Status</span>
                    <span className={`adm-pill ${["completed", "refunded"].includes(order.product_return.return_status) ? "done" : "wait"}`}>
                      {label(order.product_return.return_status)}
                    </span>
                  </div>
                  <div className="adm-row">
                    <span>Requested</span>
                    <b>{order.product_return.requested_at ? formatISTDateTime(order.product_return.requested_at) : "—"}</b>
                  </div>
                  <div className="adm-row">
                    <span>Reason</span>
                    <b>{order.product_return.reason || "—"}</b>
                  </div>

                  <div>
                    <span className="adm-label">Customer note</span>
                    <p className="adm-text">{order.product_return.customer_note || "No additional note"}</p>
                  </div>

                  <h3>{isReplacementRequest ? "Products requested for replacement" : "Products requested for refund"}</h3>
                  {(order.product_return.items || []).length ? (
                    order.product_return.items.map((item, index) => (
                      <div className="adm-item" key={`${item.order_item_id || item.product_id}-${index}`}>
                        <div>
                          <span className="adm-value">{item.product_name || "Product"}</span>
                          <div className="adm-muted">Quantity: {item.quantity}</div>
                          <div className="adm-muted">Unit price: {money(item.unit_price)}</div>
                        </div>
                        <strong>{money(Number(item.unit_price || 0) * Number(item.quantity || 0))}</strong>
                      </div>
                    ))
                  ) : (
                    <p className="adm-muted">No returned product details were found.</p>
                  )}
                    {order.product_return.approved_at && <div className="adm-row"><span>Approved</span><b>{formatISTDateTime(order.product_return.approved_at)}</b></div>}
                    {order.product_return.pickup_assigned_at && <div className="adm-row"><span>Pickup assigned</span><b>{formatISTDateTime(order.product_return.pickup_assigned_at)}</b></div>}
                    {order.product_return.picked_up_at && <div className="adm-row"><span>Picked up</span><b>{formatISTDateTime(order.product_return.picked_up_at)}</b></div>}
                    {order.product_return.in_transit_at && <div className="adm-row"><span>In transit</span><b>{formatISTDateTime(order.product_return.in_transit_at)}</b></div>}
                    {order.product_return.received_at && <div className="adm-row"><span>Warehouse received</span><b>{formatISTDateTime(order.product_return.received_at)}</b></div>}
                    {order.product_return.inspection_result && (
                      <>
                        <div className="adm-row"><span>Inspection result</span><b className="adm-cap">{order.product_return.inspection_result}</b></div>
                        {order.product_return.inspection_note && <p className="adm-muted">Inspection note: {order.product_return.inspection_note}</p>}
                      </>
                    )}

                    {order.product_return.pickup_note && <p className="adm-muted">Pickup note: {order.product_return.pickup_note}</p>}
                    {order.product_return.handover_note && <p className="adm-muted">Warehouse handover: {order.product_return.handover_note}</p>}
                  {order.product_return.admin_note && (
                    <div>
                      <span className="adm-label">Admin note</span>
                      <p className="adm-text">{order.product_return.admin_note}</p>
                    </div>
                  )}
                  </Fold>

                  <Fold
                    icon={<Truck size={19} />}
                    title={isReplacementRequest ? "Replacement & return activity" : "Return activity"}
                    summary={`${(order.product_return.history || []).length} updates`}
                  >
                    {(order.product_return.history || []).length > 0 ? (
                      <div className="adm-timeline" aria-label="Replacement and return history">
                        {[...(order.product_return.history || [])].map((entry, index) => ({ ...entry, _index: index }))
                          .sort((a, b) => (parseISTDate(a.created_at)?.getTime() || 0) - (parseISTDate(b.created_at)?.getTime() || 0))
                          // Ignore repeated saves that do not change the status or activity note.
                          .filter((entry, index, entries) => {
                            if (index === 0) return true;
                            const previous = entries[index - 1];
                            return !(String(entry.new_status || '') === String(previous.new_status || '') &&
                              String(entry.note || '') === String(previous.note || ''));
                          })
                          .map(entry => (
                            <div className="adm-timeline-item" key={`${entry.created_at}-${entry._index}`}>
                              <span className="adm-timeline-dot" />
                              <div className="adm-timeline-content">
                                <strong className="adm-timeline-title">{activityLabel(entry.new_status)}</strong>
                                {entry.note && <p className="adm-timeline-note">{entry.note}</p>}
                                <span className="adm-timeline-meta">
                                  {entry.created_at ? formatISTDateTime(entry.created_at) : "—"}
                                  {entry.actor_type ? ` · ${label(entry.actor_type)}` : ""}
                                </span>
                              </div>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <p className="adm-muted">Activity will appear here as the return and replacement progress is updated.</p>
                    )}
                  </Fold>
                </>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}