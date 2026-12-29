import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Phone, AtSign, Pencil, Save, X, CheckCircle2, AlertCircle, BadgeCheck, Lock } from "lucide-react";
import { apiRequest } from "../services/api";

/* ---------- UI styles only (red & white theme) ---------- */
const css = `
.dd {
  --a1: #e11d2e;
  --a2: #b3121f;
  --a3: #7a0b14;
  --soft: #ffffff;
  --line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background: #fffafa;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
.dd *, .dd *::before, .dd *::after { box-sizing: border-box; }
.dd-wrap { max-width: 1140px; margin: 0 auto; padding: 24px 20px 64px; }

/* header */
.dd-header {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding: 26px 28px;
  margin-bottom: 20px;
  border-radius: 24px;
  color: #fff;
  background: linear-gradient(135deg, var(--a1) 0%, var(--a2) 55%, var(--a3) 100%);
  box-shadow: 0 30px 60px -36px rgba(122, 11, 20, 0.8);
}
.dd-header::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse at 85% 50%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 85% 50%, #000 0%, transparent 70%);
  pointer-events: none;
}
.dd-header > * { position: relative; }
.dd-header h1 {
  margin: 0 0 6px;
  font-size: clamp(22px, 3.4vw, 30px);
  line-height: 1.15;
  letter-spacing: -0.03em;
}
.dd-header p { margin: 0; color: rgba(255,255,255,0.82); font-size: 14px; line-height: 1.4; }
.dd-logout {
  padding: 11px 20px;
  border: 1.5px solid rgba(255,255,255,0.7);
  border-radius: 12px;
  background: transparent;
  color: #fff;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition: background .25s ease, color .25s ease, transform .3s var(--ease);
}
.dd-logout:hover { background: #fff; color: var(--a2); transform: translateY(-2px); }
.dd-logout:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }


/* delivery staff profile */
.dd-profile {
  margin-bottom: 20px;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 22px;
  box-shadow: 0 26px 44px -38px rgba(122, 11, 20, .6);
  animation: dd-in .55s var(--ease) both;
}
.dd-profile.is-editing { border-color: var(--a1); box-shadow: 0 0 0 4px rgba(225, 29, 46, .08), 0 26px 44px -34px rgba(122, 11, 20, .6); }
.dd-profile-top {
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding: 22px 24px;
  background: linear-gradient(135deg, var(--soft) 0%, #fff 75%);
  border-bottom: 1px solid var(--line);
}
.dd-profile-top::after {
  content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 5px;
  background: linear-gradient(180deg, var(--a1), var(--a3));
}
.dd-avatar {
  width: 68px; height: 68px; flex-shrink: 0;
  display: grid; place-items: center;
  border-radius: 20px;
  background: linear-gradient(135deg, var(--a1), var(--a2));
  color: #fff; font-size: 24px; font-weight: 800; letter-spacing: .02em;
  box-shadow: 0 16px 24px -14px rgba(179, 18, 31, .85);
}
.dd-profile-id { flex: 1 1 220px; min-width: 0; }
.dd-profile-id h2 { margin: 0 0 8px; color: var(--a3); font-size: 22px; line-height: 1.15; letter-spacing: -.02em; overflow-wrap: anywhere; }
.dd-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.dd-chip {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 5px 11px; border-radius: 999px;
  background: #fff; border: 1px solid var(--line);
  color: var(--muted); font-size: 12px; font-weight: 800; line-height: 1;
}
.dd-chip.role { background: var(--a1); border-color: var(--a1); color: #fff; }
.dd-pbtn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 11px 18px; border: 1.5px solid var(--line); border-radius: 12px;
  background: #fff; color: var(--a2);
  font-family: inherit; font-size: 13.5px; font-weight: 800; line-height: 1; cursor: pointer;
  transition: transform .3s var(--ease), box-shadow .3s ease, background .25s ease, color .25s ease, border-color .25s ease;
}
.dd-pbtn:hover:not(:disabled) { transform: translateY(-2px); border-color: var(--a1); background: var(--a1); color: #fff; box-shadow: 0 12px 22px -14px rgba(179, 18, 31, .8); }
.dd-pbtn:disabled { opacity: .55; cursor: not-allowed; }
.dd-pbtn:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }

.dd-profile-body { padding: 22px 24px 24px; }
.dd-info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
  gap: 14px;
}
.dd-info {
  display: flex; align-items: center; gap: 13px; min-width: 0;
  padding: 14px 16px;
  border: 1px solid var(--line); border-radius: 16px; background: #fffafa;
  transition: border-color .25s ease, background .25s ease, transform .3s var(--ease);
}
.dd-info:hover { border-color: #eba5ab; background: #fff; transform: translateY(-2px); }
.dd-info-icon {
  width: 42px; height: 42px; flex-shrink: 0; display: grid; place-items: center;
  border-radius: 13px; background: var(--soft); color: var(--a1);
}
.dd-info-text { min-width: 0; }
.dd-info-text span { display: block; margin-bottom: 3px; color: var(--muted); font-size: 11.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
.dd-info-text strong { display: block; font-size: 14.5px; font-weight: 700; overflow-wrap: anywhere; }
.dd-info-text strong a { color: inherit; text-decoration: none; }
.dd-info-text strong a:hover { color: var(--a1); text-decoration: underline; }
.dd-info-text .dd-empty-val { color: #b48a8f; font-weight: 600; }

.dd-pform {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 6px 18px;
}
.dd-pform .dd-field { margin-bottom: 8px; }
.dd-pform .dd-field.bad .dd-input { border-color: var(--a1); background-color: #fff7f8; }
.dd-ferr { display: flex; align-items: center; gap: 6px; margin: 7px 0 0; color: var(--a2); font-size: 12.5px; font-weight: 600; }
.dd-fhelp { display: flex; align-items: center; gap: 6px; margin: 7px 0 0; color: var(--muted); font-size: 12.5px; font-weight: 600; }
.dd-input[readonly] { background-color: #f6f0f0; color: var(--muted); cursor: not-allowed; }
.dd-input[readonly]:hover { border-color: var(--line); }
.dd-profile-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px; }
.dd-profile-actions .dd-btn { flex: 1 1 180px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }
.dd-profile-secondary {
  flex: 1 1 140px; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 13px; border: 1.5px solid var(--line); border-radius: 12px;
  background: #fff; color: var(--ink); font: inherit; font-size: 13.5px; font-weight: 800; cursor: pointer;
  transition: border-color .25s ease, color .25s ease, transform .3s var(--ease);
}
.dd-profile-secondary:hover:not(:disabled) { border-color: var(--a1); color: var(--a1); transform: translateY(-2px); }
.dd-profile-secondary:disabled { opacity: .55; cursor: not-allowed; }
.dd-profile-note { display: flex; align-items: center; gap: 9px; margin-top: 16px; }
.dd-profile-note svg { flex-shrink: 0; }
.dd-pskel { display: flex; align-items: center; gap: 16px; padding: 22px 24px; }
.dd-pskel i { display: block; border-radius: 12px; background: linear-gradient(90deg, #f6e8ea 25%, #fdf3f4 50%, #f6e8ea 75%); background-size: 200% 100%; animation: dd-shimmer 1.3s linear infinite; }
.dd-pskel .a { width: 68px; height: 68px; border-radius: 20px; flex-shrink: 0; }
.dd-pskel .b { flex: 1; display: grid; gap: 10px; }
.dd-pskel .b i:first-child { height: 18px; width: 40%; }
.dd-pskel .b i:last-child { height: 13px; width: 60%; }

@keyframes dd-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes dd-shimmer { to { background-position: -200% 0; } }

/* report */
.dd-report {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 14px;
  margin-bottom: 20px;
}
.dd-stat {
  min-width: 0;
  padding: 18px 20px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
}
.dd-stat h2 {
  margin: 0 0 14px;
  color: var(--a2);
  font-size: 12px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.dd-stat-nums { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.dd-stat-num { text-align: center; padding: 10px 4px; border-radius: 12px; background: #fffafa; border: 1px solid var(--line); }
.dd-stat-num strong { display: block; font-size: 24px; font-weight: 800; line-height: 1.1; letter-spacing: -0.03em; color: var(--ink); }
.dd-stat-num span { display: block; margin-top: 4px; color: var(--muted); font-size: 11px; font-weight: 700; }
.dd-stat-num.pending { background: var(--soft); border-color: #f7c9ce; }
.dd-stat-num.pending strong { color: var(--a1); }
.dd-stat-num.done { background: #effaf3; border-color: #bfe8cf; }
.dd-stat-num.done strong { color: #14753f; }

/* navbar */
.dd-nav {
  position: sticky;
  top: 10px;
  z-index: 10;
  display: flex;
  gap: 6px;
  padding: 6px;
  margin-bottom: 26px;
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid var(--line);
  border-radius: 16px;
  box-shadow: 0 18px 34px -26px rgba(179, 18, 31, 0.7);
  overflow-x: auto;
}
.dd-tab {
  flex: 1 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 12px 18px;
  border: 0;
  border-radius: 11px;
  background: transparent;
  color: var(--muted);
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background .25s ease, color .25s ease, box-shadow .3s ease;
}
.dd-tab:hover { background: var(--soft); color: var(--a2); }
.dd-tab:focus-visible { outline: 2px solid var(--a1); outline-offset: 2px; }
.dd-tab.active {
  background: linear-gradient(135deg, var(--a1), var(--a2));
  color: #fff;
  box-shadow: 0 12px 22px -14px rgba(179, 18, 31, 0.95);
}
.dd-tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 7px;
  border-radius: 999px;
  background: var(--a1);
  color: #fff;
  font-size: 11px;
  font-weight: 800;
  line-height: 1;
}
.dd-tab-badge.zero { background: #f4f1f1; color: #7c6a6c; }
.dd-tab.active .dd-tab-badge { background: #fff; color: var(--a2); }

.dd-alert {
  margin: 0 0 20px;
  padding: 13px 16px;
  border-radius: 12px;
  background: #fff0f1;
  border: 1px solid #f7c9ce;
  color: var(--a2);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
}

.dd-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 18px;
  color: var(--a3);
  font-size: 20px;
  line-height: 1.2;
  letter-spacing: -0.02em;
}
.dd-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 24px;
  padding: 0 11px;
  border-radius: 999px;
  background: var(--soft);
  border: 1px solid #f7c9ce;
  color: var(--a2);
  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}
.dd-empty {
  margin: 0 0 8px;
  padding: 50px 20px;
  text-align: center;
  background: #fff;
  border: 1.5px dashed var(--line);
  border-radius: 16px;
  color: var(--muted);
  font-size: 14px;
}

/* cards */
.dd-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: 18px;
  align-items: stretch;
}
.dd-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: 20px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  transition: transform .3s var(--ease), box-shadow .3s ease, border-color .25s ease;
}
.dd-card > * { flex-shrink: 0; margin-top: 0; margin-bottom: 0; }
/* last block sits at the bottom so buttons line up across cards */
.dd-card > :last-child { margin-top: auto; }
.dd-card:hover {
  transform: translateY(-3px);
  border-color: #eba5ab;
  box-shadow: 0 24px 40px -30px rgba(179, 18, 31, 0.7);
}
.dd-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.dd-card-top > div { min-width: 0; }
.dd-card h3 {
  margin: 0;
  color: var(--ink);
  font-size: 17px;
  line-height: 1.3;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}
.dd-total {
  display: block;
  margin-top: 4px;
  color: var(--a1);
  font-size: 22px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
}
.dd-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding: 6px 11px;
  border-radius: 999px;
  background: #f4f1f1;
  color: #7c6a6c;
  font-size: 11px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}
.dd-badge::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.dd-badge.shipped, .dd-badge.in_transit, .dd-badge.out_for_delivery { background: var(--soft); color: var(--a2); }
.dd-badge.delivered, .dd-badge.paid, .dd-badge.received_at_warehouse { background: #effaf3; color: #14753f; }
.dd-badge.delivery_failed { background: var(--a2); color: #fff; }
.dd-pills { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px; }
.dd-badge.replacement-tag { background: #fff1d6; color: #8a4b08; border: 1px solid #f2d19b; letter-spacing: .05em; }
.dd-muted { color: var(--muted); font-size: 12px; line-height: 1.5; }


.dd-rows { display: grid; gap: 10px; }
.dd-row {
  display: grid;
  grid-template-columns: minmax(90px, 40%) minmax(0, 1fr);
  align-items: start;
  column-gap: 14px;
  font-size: 13px;
  line-height: 1.45;
}
.dd-row span { color: var(--muted); font-weight: 600; }
.dd-row strong { text-align: right; font-weight: 700; overflow-wrap: anywhere; }

.dd-section {
  padding-top: 16px;
  border-top: 1px dashed var(--line);
}
.dd-section h4 {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0 0 14px;
  color: var(--a2);
  font-size: 12px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.dd-section h4::before { content: ""; width: 4px; height: 14px; border-radius: 4px; background: var(--a1); }
.dd-section > .dd-rows { margin-top: 12px; }
.dd-section > .dd-rows:first-child { margin-top: 0; }

.dd-field {
  display: block;
  margin-bottom: 14px;
  color: var(--ink);
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.3;
}
.dd-input {
  display: block;
  width: 100%;
  margin-top: 7px;
  padding: 12px 13px;
  border: 1.5px solid var(--line);
  border-radius: 11px;
  background: #fffafa;
  color: var(--ink);
  font-family: inherit;
  font-size: 14px;
  line-height: 1.4;
  outline: 0;
  transition: border-color .25s ease, box-shadow .3s ease, background .25s ease;
}
select.dd-input {
  height: 46px;
  padding-right: 38px;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  background-color: #fffafa;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%23b3121f' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
}
select.dd-input:focus { background-color: #fff; }
input.dd-input { height: 46px; }
textarea.dd-input { min-height: 84px; resize: vertical; }
.dd-input:hover { border-color: #eba5ab; }
.dd-input:focus { border-color: var(--a1); background-color: #fff; box-shadow: 0 0 0 4px rgba(225, 29, 46, 0.12); }

.dd-btn {
  display: block;
  width: 100%;
  padding: 13px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--a1), var(--a2));
  color: #fff;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1.2;
  text-align: center;
  cursor: pointer;
  box-shadow: 0 14px 24px -14px rgba(179, 18, 31, 0.95);
  transition: transform .3s var(--ease), box-shadow .3s ease, opacity .2s ease;
}
.dd-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 18px 28px -14px rgba(179, 18, 31, 1); }
.dd-btn:active:not(:disabled) { transform: scale(0.98); }
.dd-btn:disabled { opacity: .55; cursor: not-allowed; }
.dd-btn:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }

.dd-note {
  margin: 0;
  padding: 11px 13px;
  border-radius: 11px;
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.5;
}
.dd-section > .dd-note { margin-bottom: 0; }
.dd-section > .dd-rows + .dd-note { margin-top: 14px; }
.dd-note.success { background: #effaf3; border: 1px solid #bfe8cf; color: #14753f; }
.dd-note.warning { background: #fff8e8; border: 1px solid #f3dfae; color: #8a5b00; }
.dd-note.error { background: #fff0f1; border: 1px solid #f7c9ce; color: var(--a2); }

@media (max-width: 520px) {
  .dd-wrap { padding: 16px 14px 52px; }
  .dd-header { padding: 20px 18px; border-radius: 20px; }
  .dd-card { padding: 18px; }
  .dd-row { grid-template-columns: minmax(80px, 38%) minmax(0, 1fr); }
  .dd-tab { padding: 11px 14px; font-size: 13px; }
  .dd-profile-top { padding: 18px 18px 18px 22px; }
  .dd-profile-body { padding: 18px; }
  .dd-avatar { width: 58px; height: 58px; border-radius: 17px; font-size: 20px; }
  .dd-profile-id h2 { font-size: 19px; }
  .dd-pbtn { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .dd *, .dd *::before { animation: none !important; transition: none !important; }
}
`;

const money = v =>
  `₹${Number(v || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2
  })}`;

const statusLabels = {
  ready_to_ship: "Ready to ship",
  shipped: "Shipped",
  in_transit: "In transit",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  delivery_failed: "Delivery failed"
};

/* ---------- profile helpers ---------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const cleanMobile = v => String(v || "").replace(/[\s\-().]/g, "");
const cleanName = v => String(v || "").trim().replace(/\s+/g, " ");

function initials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

function validateProfile(f) {
  const errors = {};
  if (cleanName(f.full_name).length < 2) errors.full_name = "Enter your full name (at least 2 characters).";
  const email = String(f.email || "").trim();
  if (!email) errors.email = "Email address is required.";
  else if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email, e.g. name@example.com.";
  const mobile = cleanMobile(f.mobile);
  if (!mobile) errors.mobile = "Mobile number is required.";
  else if (!/^\+?\d{7,15}$/.test(mobile)) errors.mobile = "Enter a valid mobile number (7–15 digits).";
  return errors;
}

export default function DeliveryDashboard() {
  const navigate = useNavigate();

  const [staff, setStaff] = useState(null);
  const [orders, setOrders] = useState([]);
  const [returns, setReturns] = useState([]);
  const [replacements, setReplacements] = useState([]);
  const [error, setError] = useState("");
  const [forms, setForms] = useState({});
  const [qrCodes, setQrCodes] = useState({});
  const [qrBusyId, setQrBusyId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [tab, setTab] = useState("orders");
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ full_name: "", email: "", mobile: "" });
  const [profileTouched, setProfileTouched] = useState({});
  const [profileBusy, setProfileBusy] = useState(false);
  const [profileNote, setProfileNote] = useState(null); // { type: "success" | "error", text }

  const load = useCallback(async () => {
    try {
      const [me, data, returnData, replacementData] = await Promise.all([
        apiRequest("/delivery/me"),
        apiRequest("/delivery/my-orders"),
        apiRequest("/delivery/my-returns"),
        apiRequest("/delivery/my-replacements")
      ]);

      setStaff(me.staff);
      setOrders(data.orders || []);
      setReturns(returnData.returns || []);
      setReplacements(replacementData.replacements || []);
      setError("");
    } catch (e) {
      setError(e.message);

      if (/login|session|expired/i.test(e.message)) {
        navigate("/delivery/login", { replace: true });
      }
    }
  }, [navigate]);

  useEffect(() => {
    load();
  }, [load]);

  // Auto-hide the profile success message
  useEffect(() => {
    if (profileNote?.type !== "success") return undefined;
    const t = setTimeout(() => setProfileNote(null), 4500);
    return () => clearTimeout(t);
  }, [profileNote]);

  function updateForm(id, key, value) {
    setForms(old => ({
      ...old,
      [id]: {
        ...(old[id] || {}),
        [key]: value
      }
    }));
  }

  async function updateDeliveryStatus(order) {
    const form = forms[order.id] || {};
    const status = form.nextStatus;
    const isReplacement = Number(order.is_replacement) === 1;

    if (!status || !(order.allowed_delivery_statuses || []).includes(status)) {
      setError("Please select a delivery status.");
      return;
    }

    if (
      status === "delivered" && !isReplacement &&
      !["yes", "no"].includes(form.paymentReceived)
    ) {
      setError("Please confirm whether payment was received.");
      return;
    }

    if (
      (status === "delivery_failed" ||
        (status === "delivered" && !isReplacement && form.paymentReceived === "no")) &&
      !String(form.statusNote || "").trim()
    ) {
      setError("Please enter a reason or note.");
      return;
    }

    setBusyId(order.id);
    setError("");

    try {
      await apiRequest(
        `/delivery/orders/${order.id}/delivery-status`,
        {
          method: "PATCH",
          body: JSON.stringify({
            shipping_status: status,
            payment_received:
              status === "delivered" && !isReplacement
                ? form.paymentReceived === "yes"
                : undefined,
            note: form.statusNote || ""
          })
        }
      );

      setForms(old => ({
        ...old,
        [order.id]: {}
      }));

      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyId(null);
    }
  }

  async function generateUpiQr(order) {
    setQrBusyId(order.id);
    setError("");
    try {
      const data = await apiRequest(`/delivery/orders/${order.id}/upi-qr`);
      setQrCodes(old => ({ ...old, [order.id]: data }));
      updateForm(order.id, "method", "upi");
    } catch (e) {
      setError(e.message);
    } finally {
      setQrBusyId(null);
    }
  }

  async function shareUpiQr(order) {
    const qr = qrCodes[order.id];
    if (!qr?.qr_code_data_url) return;

    try {
      const response = await fetch(qr.qr_code_data_url);
      const blob = await response.blob();
      const file = new File([blob], `${order.order_number}-UPI-QR.png`, { type: "image/png" });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: `UPI payment for ${order.order_number}`,
          text: `Scan to pay ₹${Number(qr.amount).toFixed(2)} for order ${order.order_number}.`,
          files: [file]
        });
      } else {
        const link = document.createElement("a");
        link.href = qr.qr_code_data_url;
        link.download = `${order.order_number}-UPI-QR.png`;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
    } catch (e) {
      setError(e.message || "Unable to share QR. Please download or display it to the customer.");
    }
  }

  async function submitCollection(order) {
    const form = forms[order.id] || {};

    setBusyId(order.id);
    setError("");

    try {
      await apiRequest(`/delivery/orders/${order.id}/collection`, {
        method: "POST",
        body: JSON.stringify({
          collection_method: form.method || "cash",
          transaction_reference: form.reference || "",
          qr_request_id:
            (form.method || "cash") === "upi"
              ? qrCodes[order.id]?.qr_request_id || null
              : null,
          collection_note: form.note || ""
        })
      });

      await load();

      setForms(old => ({
        ...old,
        [order.id]: {
          ...old[order.id],
          submitted: true
        }
      }));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyId(null);
    }
  }


  async function updateReturnStatus(returnItem) {
    const formKey = `return-${returnItem.id}`;
    const form = forms[formKey] || {};
    const currentStatus = returnItem.return_status;

    const nextStatus = {
      pickup_assigned: "picked_up",
      picked_up: "in_transit",
      in_transit: "received_at_warehouse"
    }[currentStatus];

    if (!nextStatus) return;

    if (
      nextStatus === "received_at_warehouse" &&
      !String(form.note || "").trim()
    ) {
      setError("Please enter the warehouse handover note.");
      return;
    }

    setBusyId(formKey);
    setError("");

    try {
      await apiRequest(`/delivery/returns/${returnItem.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({
          return_status: nextStatus,
          note: form.note || ""
        })
      });

      setForms(old => ({
        ...old,
        [formKey]: {}
      }));

      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyId(null);
    }
  }

  async function updateReplacementStatus(item, status) {
    const formKey = `replacement-${item.id}`;
    const form = forms[formKey] || {};
    setBusyId(formKey);
    setError("");
    try {
      await apiRequest(`/delivery/replacements/${item.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ replacement_status: status, note: form.note || "" })
      });
      setForms(old => ({ ...old, [formKey]: {} }));
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyId(null);
    }
  }

  /* ---------- profile ---------- */
  function startEditProfile() {
    // Pre-fill the form with the current details (fixes empty fields on first edit)
    setProfileForm({
      full_name: staff?.full_name || "",
      email: staff?.email || "",
      mobile: staff?.mobile || ""
    });
    setProfileTouched({});
    setProfileNote(null);
    setEditingProfile(true);
  }

  function cancelEditProfile() {
    setEditingProfile(false);
    setProfileTouched({});
    setProfileNote(null);
  }

  const profileErrors = validateProfile(profileForm);
  const profileDirty =
    !!staff &&
    (cleanName(profileForm.full_name) !== cleanName(staff.full_name) ||
      String(profileForm.email).trim().toLowerCase() !== String(staff.email || "").toLowerCase() ||
      cleanMobile(profileForm.mobile) !== cleanMobile(staff.mobile));
  const showProfileError = key => profileTouched[key] && profileErrors[key];

  async function saveProfile(e) {
    if (e) e.preventDefault();
    if (profileBusy) return;

    setProfileTouched({ full_name: true, email: true, mobile: true });
    const firstBad = Object.keys(profileErrors)[0];
    if (firstBad) {
      setProfileNote({ type: "error", text: "Please fix the highlighted fields." });
      document.getElementById(`profile-${firstBad}`)?.focus();
      return;
    }
    if (!profileDirty) {
      setEditingProfile(false);
      return;
    }

    setProfileBusy(true);
    setProfileNote(null);
    try {
      const result = await apiRequest("/delivery/me", {
        method: "PATCH",
        body: JSON.stringify({
          full_name: cleanName(profileForm.full_name),
          email: String(profileForm.email).trim().toLowerCase(),
          mobile: cleanMobile(profileForm.mobile)
        })
      });
      if (result?.staff) setStaff(result.staff);
      setEditingProfile(false);
      setProfileTouched({});
      setProfileNote({ type: "success", text: "Profile updated successfully." });
    } catch (err) {
      setProfileNote({ type: "error", text: err?.message || "Unable to update profile." });
    } finally {
      setProfileBusy(false);
    }
  }

  async function logout() {
    await apiRequest("/delivery/logout", {
      method: "POST"
    }).catch(() => {});

    navigate("/delivery/login", { replace: true });
  }

  const orderDone = orders.filter(o => o.shipping_status === "delivered").length;
  const returnDone = returns.filter(r => r.return_status === "received_at_warehouse").length;
  const replacementDone = replacements.filter(
    r => (r.replacement_status || "packed") === "delivered"
  ).length;

  const report = [
    { label: "Orders", total: orders.length, done: orderDone },
    { label: "Returns", total: returns.length, done: returnDone },
    { label: "Replacements", total: replacements.length, done: replacementDone }
  ];

  const tabs = [
    { key: "orders", label: "Orders", count: orders.length },
    { key: "returns", label: "Returns", count: returns.length },
    { key: "replacements", label: "Replacements", count: replacements.length }
  ];

  const profileField = (key, label, type, placeholder, autoComplete) => {
    const err = showProfileError(key);
    return (
      <div className={`dd-field ${err ? "bad" : ""}`} style={{ marginBottom: 8 }}>
        <label htmlFor={`profile-${key}`}>{label}</label>
        <input
          id={`profile-${key}`}
          className="dd-input"
          type={type}
          autoFocus={key === "full_name"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={key === "mobile" ? "tel" : key === "email" ? "email" : undefined}
          maxLength={key === "mobile" ? 20 : key === "email" ? 120 : 80}
          autoCapitalize={key === "email" ? "none" : undefined}
          spellCheck={key === "email" ? false : undefined}
          value={profileForm[key]}
          aria-invalid={err ? "true" : undefined}
          aria-describedby={err ? `profile-${key}-err` : undefined}
          onChange={e => setProfileForm(old => ({ ...old, [key]: e.target.value }))}
          onBlur={() => setProfileTouched(old => ({ ...old, [key]: true }))}
        />
        {err && (
          <p className="dd-ferr" id={`profile-${key}-err`} role="alert">
            <AlertCircle size={14} /> {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <main className="dd">
      <style>{css}</style>

      <div className="dd-wrap">
        <header className="dd-header">
          <div>
            <h1>Delivery Dashboard</h1>
            <p>
              {staff
                ? `Welcome, ${staff.full_name}`
                : "Loading staff profile…"}
            </p>
          </div>

          <button onClick={logout} className="dd-logout">
            Logout
          </button>
        </header>

        <section className={`dd-profile ${editingProfile ? "is-editing" : ""}`} aria-label="My profile">
          {!staff ? (
            <div className="dd-pskel" aria-busy="true" aria-label="Loading profile">
              <i className="a" />
              <div className="b"><i /><i /></div>
            </div>
          ) : (
            <>
              <div className="dd-profile-top">
                <div className="dd-avatar" aria-hidden="true">{initials(staff.full_name)}</div>
                <div className="dd-profile-id">
                  <h2>{staff.full_name || "Delivery staff"}</h2>
                  <div className="dd-chips">
                    <span className="dd-chip role"><BadgeCheck size={13} /> Delivery staff</span>
                    {staff.username && <span className="dd-chip"><AtSign size={13} />{staff.username}</span>}
                  </div>
                </div>
                {!editingProfile && (
                  <button type="button" className="dd-pbtn" onClick={startEditProfile}>
                    <Pencil size={15} /> Edit profile
                  </button>
                )}
              </div>

              <div className="dd-profile-body">
                {editingProfile ? (
                  <form onSubmit={saveProfile} noValidate>
                    <div className="dd-pform">
                      {profileField("full_name", "Full name", "text", "Enter your full name", "name")}
                      {profileField("email", "Email address", "email", "name@example.com", "email")}
                      {profileField("mobile", "Mobile number", "tel", "Enter mobile number", "tel")}
                      <div className="dd-field" style={{ marginBottom: 8 }}>
                        <label htmlFor="profile-username">Username</label>
                        <input id="profile-username" className="dd-input" value={staff.username || ""} readOnly
                          aria-describedby="profile-username-help" />
                        <p className="dd-fhelp" id="profile-username-help">
                          <Lock size={13} /> Username can only be changed by the admin.
                        </p>
                      </div>
                    </div>

                    <div className="dd-profile-actions">
                      <button type="submit" className="dd-btn" disabled={profileBusy || !profileDirty}>
                        <Save size={16} /> {profileBusy ? "Saving…" : "Save profile"}
                      </button>
                      <button type="button" className="dd-profile-secondary" disabled={profileBusy} onClick={cancelEditProfile}>
                        <X size={16} /> Cancel
                      </button>
                    </div>
                    {!profileDirty && <p className="dd-muted" style={{ margin: "10px 0 0" }}>Make a change to enable saving.</p>}
                  </form>
                ) : (
                  <div className="dd-info-grid">
                    <div className="dd-info">
                      <div className="dd-info-icon"><Mail size={19} /></div>
                      <div className="dd-info-text">
                        <span>Email address</span>
                        <strong>
                          {staff.email
                            ? <a href={`mailto:${staff.email}`}>{staff.email}</a>
                            : <em className="dd-empty-val" style={{ fontStyle: "normal" }}>Not added</em>}
                        </strong>
                      </div>
                    </div>
                    <div className="dd-info">
                      <div className="dd-info-icon"><Phone size={19} /></div>
                      <div className="dd-info-text">
                        <span>Mobile number</span>
                        <strong>
                          {staff.mobile
                            ? <a href={`tel:${staff.mobile}`}>{staff.mobile}</a>
                            : <em className="dd-empty-val" style={{ fontStyle: "normal" }}>Not added</em>}
                        </strong>
                      </div>
                    </div>
                    <div className="dd-info">
                      <div className="dd-info-icon"><AtSign size={19} /></div>
                      <div className="dd-info-text">
                        <span>Username</span>
                        <strong>{staff.username || "—"}</strong>
                      </div>
                    </div>
                  </div>
                )}

                {profileNote && (
                  <p className={`dd-note ${profileNote.type} dd-profile-note`} role={profileNote.type === "error" ? "alert" : "status"}>
                    {profileNote.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                    {profileNote.text}
                  </p>
                )}
              </div>
            </>
          )}
        </section>

        <section className="dd-report" aria-label="Delivery report">
          {report.map(r => (
            <div key={r.label} className="dd-stat">
              <h2>{r.label}</h2>
              <div className="dd-stat-nums">
                <div className="dd-stat-num">
                  <strong>{r.total}</strong>
                  <span>Assigned</span>
                </div>
                <div className="dd-stat-num pending">
                  <strong>{r.total - r.done}</strong>
                  <span>Pending</span>
                </div>
                <div className="dd-stat-num done">
                  <strong>{r.done}</strong>
                  <span>Completed</span>
                </div>
              </div>
            </div>
          ))}
        </section>

        <nav className="dd-nav" aria-label="Dashboard sections">
          {tabs.map(t => (
            <button
              key={t.key}
              type="button"
              className={`dd-tab ${tab === t.key ? "active" : ""}`}
              aria-current={tab === t.key ? "page" : undefined}
              onClick={() => setTab(t.key)}
            >
              {t.label}
              <span className={`dd-tab-badge ${t.count ? "" : "zero"}`}>
                {t.count}
              </span>
            </button>
          ))}
        </nav>

        {error && <p role="alert" className="dd-alert">{error}</p>}

        {tab === "orders" && (
          <>
            <h2 className="dd-title">
              My assigned orders
              <span className="dd-count">{orders.length}</span>
            </h2>

            {!orders.length && (
              <p className="dd-empty">No assigned orders found.</p>
            )}

            <div className="dd-grid">
              {orders.map(order => {
                const form = forms[order.id] || {};
                const isReplacement = Number(order.is_replacement) === 1;

                const delivered =
                  order.order_status === "delivered" &&
                  order.shipping_status === "delivered";

                const submitted = [
                  "submitted",
                  "verified"
                ].includes(order.collection_status);

                const canCollect =
                  delivered && !isReplacement && order.payment_method === "cod" &&
                  Number(order.delivery_payment_received) === 1 &&
                  order.payment_status === "pending" &&
                  !submitted;

                const canGenerateQr =
                  order.payment_method === "cod" && !isReplacement &&
                  order.payment_status === "pending" &&
                  ["out_for_delivery", "delivered"].includes(order.shipping_status) &&
                  !["submitted", "verified"].includes(order.collection_status);
                const qr = qrCodes[order.id];

                const available = order.allowed_delivery_statuses || [];

                return (
                  <section key={order.id} className="dd-card">
                    <div className="dd-card-top">
                      <div>
                        <h3>{order.order_number}</h3>
                        <span className="dd-total">{money(order.total_amount)}</span>
                      </div>

                      <span className={`dd-badge ${order.shipping_status}`}>
                        {statusLabels[order.shipping_status] ||
                          order.shipping_status}
                      </span>
                    </div>

                    <div className="dd-rows">
                      <div className="dd-row">
                        <span>Payment status</span>
                        <strong>{order.payment_status}</strong>
                      </div>

                      <div className="dd-row">
                        <span>Address</span>
                        <strong>{order.shipping_address}</strong>
                      </div>

                      {order.collection_status && (
                        <div className="dd-row">
                          <span>Collection</span>
                          <strong>
                            {order.collection_status}
                            {order.collection_method
                              ? ` (${order.collection_method})`
                              : ""}
                          </strong>
                        </div>
                      )}
                    </div>

                    {!delivered && available.length > 0 && (
                      <div className="dd-section">
                        <h4>Update delivery status</h4>

                        <label className="dd-field">
                          New status
                          <select
                            className="dd-input"
                            value={form.nextStatus || ""}
                            onChange={e =>
                              updateForm(
                                order.id,
                                "nextStatus",
                                e.target.value
                              )
                            }
                          >
                            <option value="">Select status</option>
                            {available.map(status => (
                              <option key={status} value={status}>
                                {statusLabels[status]}
                              </option>
                            ))}
                          </select>
                        </label>

                        {form.nextStatus === "delivered" && !isReplacement && (
                          <label className="dd-field">
                            Was payment received?
                            <select
                              className="dd-input"
                              value={form.paymentReceived || ""}
                              onChange={e =>
                                updateForm(
                                  order.id,
                                  "paymentReceived",
                                  e.target.value
                                )
                              }
                            >
                              <option value="">Select answer</option>
                              <option value="yes">Yes, received</option>
                              <option value="no">No, not received</option>
                            </select>
                          </label>
                        )}

                        {(form.nextStatus === "delivery_failed" ||
                          (form.nextStatus === "delivered" && !isReplacement &&
                            form.paymentReceived === "no")) && (
                          <label className="dd-field">
                            Reason / Note
                            <textarea
                              className="dd-input"
                              value={form.statusNote || ""}
                              onChange={e =>
                                updateForm(
                                  order.id,
                                  "statusNote",
                                  e.target.value
                                )
                              }
                              placeholder="Enter reason or details"
                            />
                          </label>
                        )}

                        <button
                          disabled={
                            busyId === order.id ||
                            !form.nextStatus
                          }
                          className="dd-btn"
                          onClick={() => updateDeliveryStatus(order)}
                        >
                          {busyId === order.id
                            ? "Updating…"
                            : "Update delivery"}
                        </button>
                      </div>
                    )}

                    {delivered && (
                      <div className="dd-section">
                        <p className="dd-note success">
                          Order delivered.
                        </p>

                        <div className="dd-rows">
                          <div className="dd-row">
                            <span>{isReplacement ? "Payment collection" : "Payment received by staff"}</span>
                            <strong>
                              {isReplacement ? "No charge" : Number(order.delivery_payment_received) === 1 ? "Yes" : "No"}
                            </strong>
                          </div>

                          {order.delivery_payment_note && (
                            <div className="dd-row">
                              <span>Staff note</span>
                              <strong>{order.delivery_payment_note}</strong>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {order.refund_status && (
                      <div className="dd-section">
                        <h4>Refund update</h4>
                        <div className="dd-rows">
                          <div className="dd-row">
                            <span>Refund status</span>
                            <strong>{String(order.refund_status).replaceAll("_", " ")}</strong>
                          </div>
                          {order.refund_amount != null && (
                            <div className="dd-row">
                              <span>Refund amount</span>
                              <strong>{money(order.refund_amount)}</strong>
                            </div>
                          )}
                        </div>
                        <p className="dd-note warning" style={{ marginTop: 14 }}>
                          Refunds are managed by the admin team. No action is required from delivery staff.
                        </p>
                      </div>
                    )}

                    {canGenerateQr && (
                      <div className="dd-section">
                        <h4>Collect COD payment by UPI</h4>
                        <p className="dd-note">Generate a QR with the exact order amount. Ask the customer to scan and pay. The demo UPI ID must be replaced before accepting real payments.</p>
                        <button
                          type="button"
                          className="dd-btn"
                          disabled={qrBusyId === order.id}
                          onClick={() => generateUpiQr(order)}
                        >
                          {qrBusyId === order.id ? "Generating QR…" : qr ? "Regenerate UPI QR" : "Generate UPI QR"}
                        </button>
                        {qr && (
                          <div style={{ marginTop: 14, padding: 14, border: "1px solid #f3d3d6", borderRadius: 12, textAlign: "center", background: "#fff" }}>
                            <strong style={{ display: "block", marginBottom: 6 }}>Pay ₹{Number(qr.amount).toFixed(2)}</strong>
                            <img
                              src={qr.qr_code_data_url}
                              alt={`UPI QR for ${order.order_number}`}
                              style={{ width: 220, maxWidth: "100%", height: "auto", display: "block", margin: "0 auto" }}
                            />
                            <p style={{ margin: "8px 0", fontSize: 12, color: "#7c5b5f" }}>UPI ID: {qr.merchant_upi_id}</p>
                            {qr.is_demo_upi && (
                              <p className="dd-note warning">Demo QR only. This placeholder UPI ID cannot receive real payments.</p>
                            )}
                            <button
                              type="button"
                              className="dd-btn"
                              onClick={() => shareUpiQr(order)}
                            >
                              Share / Download QR
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {order.collection_status === "rejected" && (
                      <p className="dd-note error">
                        Previous payment submission rejected.
                        You may submit again.
                      </p>
                    )}

                    {canCollect && (
                      <div className="dd-section">
                        <h4>Submit received payment</h4>
                        <p className="dd-note">Order amount: <strong>{money(order.total_amount)}</strong>. Amount is locked and calculated by the server.</p>

                        <label className="dd-field">
                          Method
                          <select
                            className="dd-input"
                            value={form.method || "cash"}
                            onChange={e =>
                              updateForm(order.id, "method", e.target.value)
                            }
                          >
                            <option value="cash">Cash</option>
                            <option value="upi">UPI</option>
                          </select>
                        </label>

                        {form.method === "upi" && (
                          <label className="dd-field">
                            UPI transaction reference
                            <input
                              className="dd-input"
                              value={form.reference || ""}
                              onChange={e =>
                                updateForm(order.id, "reference", e.target.value)
                              }
                            />
                          </label>
                        )}

                        <label className="dd-field">
                          Note (optional)
                          <textarea
                            className="dd-input"
                            value={form.note || ""}
                            onChange={e =>
                              updateForm(order.id, "note", e.target.value)
                            }
                          />
                        </label>

                        <button
                          disabled={busyId === order.id}
                          className="dd-btn"
                          onClick={() => submitCollection(order)}
                        >
                          {busyId === order.id
                            ? "Submitting…"
                            : "Submit payment collection"}
                        </button>
                      </div>
                    )}

                    {!isReplacement && Number(order.delivery_payment_received) === 0 &&
                      delivered && (
                        <p className="dd-note warning">
                          Payment was not received. Admin must follow up.
                        </p>
                      )}

                    {submitted && (
                      <p className="dd-note warning">
                        Payment submitted. Awaiting admin verification.
                      </p>
                    )}

                    {order.payment_status === "paid" && (
                      <p className="dd-note success">
                        Payment verified by admin.
                      </p>
                    )}
                  </section>
                );
              })}
            </div>
          </>
        )}

        {tab === "returns" && (
          <>
            <h2 className="dd-title">
              My assigned return pickups
              <span className="dd-count">{returns.length}</span>
            </h2>

            {!returns.length && (
              <p className="dd-empty">No assigned return pickups found.</p>
            )}

            <div className="dd-grid">
              {returns.map(returnItem => {
                const formKey = `return-${returnItem.id}`;
                const form = forms[formKey] || {};
                const nextStatus = {
                  pickup_assigned: "picked_up",
                  picked_up: "in_transit",
                  in_transit: "received_at_warehouse"
                }[returnItem.return_status];

                const returnStatusLabels = {
                  pickup_assigned: "Pickup assigned",
                  picked_up: "Picked up",
                  in_transit: "In transit",
                  received_at_warehouse: "Received at warehouse"
                };

                const actionLabels = {
                  picked_up: "Confirm pickup",
                  in_transit: "Mark in transit",
                  received_at_warehouse: "Confirm warehouse handover"
                };

                return (
                  <section key={returnItem.id} className="dd-card">
                    <div className="dd-card-top">
                      <div>
                        <h3>{returnItem.return_number}</h3>
                        <span className="dd-total">{returnItem.order_number}</span>
                      </div>
                      <span className={`dd-badge ${returnItem.return_status}`}>
                        {returnStatusLabels[returnItem.return_status] ||
                          String(returnItem.return_status || "").replaceAll("_", " ")}
                      </span>
                    </div>

                    <div className="dd-rows">
                      <div className="dd-row">
                        <span>Customer</span>
                        <strong>{returnItem.customer_name || "—"}</strong>
                      </div>
                      <div className="dd-row">
                        <span>Mobile</span>
                        <strong>{returnItem.customer_mobile || "—"}</strong>
                      </div>
                      <div className="dd-row">
                        <span>Pickup address</span>
                        <strong>{returnItem.shipping_address || "—"}</strong>
                      </div>
                      <div className="dd-row">
                        <span>Return reason</span>
                        <strong>{returnItem.reason || "—"}</strong>
                      </div>
                      {returnItem.customer_note && (
                        <div className="dd-row">
                          <span>Customer note</span>
                          <strong>{returnItem.customer_note}</strong>
                        </div>
                      )}
                    </div>

                    {Array.isArray(returnItem.items) && returnItem.items.length > 0 && (
                      <div className="dd-section">
                        <h4>Return items</h4>
                        <div className="dd-rows">
                          {returnItem.items.map((item, index) => (
                            <div className="dd-row" key={`${returnItem.id}-${index}`}>
                              <span>{item.product_name} × {item.quantity}</span>
                              <strong>{money(Number(item.unit_price) * Number(item.quantity))}</strong>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {returnItem.return_status === "received_at_warehouse" ? (
                      <p className="dd-note success">
                        Return handed over to the warehouse. Admin can now inspect it.
                      </p>
                    ) : nextStatus ? (
                      <div className="dd-section">
                        <h4>Update return pickup</h4>

                        {(nextStatus === "picked_up" ||
                          nextStatus === "received_at_warehouse") && (
                          <label className="dd-field">
                            {nextStatus === "picked_up"
                              ? "Pickup note (optional)"
                              : "Warehouse handover note"}
                            <textarea
                              className="dd-input"
                              value={form.note || ""}
                              onChange={e =>
                                updateForm(formKey, "note", e.target.value)
                              }
                              placeholder={
                                nextStatus === "received_at_warehouse"
                                  ? "Enter handover details"
                                  : "Enter pickup details"
                              }
                            />
                          </label>
                        )}

                        <button
                          className="dd-btn"
                          disabled={
                            busyId === formKey ||
                            (nextStatus === "received_at_warehouse" &&
                              !String(form.note || "").trim())
                          }
                          onClick={() => updateReturnStatus(returnItem)}
                        >
                          {busyId === formKey
                            ? "Updating…"
                            : actionLabels[nextStatus]}
                        </button>
                      </div>
                    ) : null}
                  </section>
                );
              })}
            </div>
          </>
        )}

        {tab === "replacements" && (
          <>
            <h2 className="dd-title">
              My replacement deliveries
              <span className="dd-count">{replacements.length}</span>
            </h2>

            {!replacements.length && (
              <p className="dd-empty">No replacement deliveries assigned to you.</p>
            )}

            <div className="dd-grid">
              {replacements.map(item => {
                const formKey = `replacement-${item.id}`;
                const form = forms[formKey] || {};
                const current = item.replacement_status || "packed";
                const nextStatus = {
                  packed: "shipped",
                  shipped: "out_for_delivery",
                  out_for_delivery: "delivered"
                }[current];
                const labels = {
                  packed: "Packed",
                  shipped: "Shipped",
                  out_for_delivery: "Out for delivery",
                  delivered: "Delivered"
                };
                return (
                  <section key={item.id} className="dd-card">
                    <div className="dd-card-top">
                      <div>
                        <h3>{item.order_number}</h3>
                        <span className="dd-total">Replacement delivery</span>
                      </div>
                      <div className="dd-pills">
                        <span className="dd-badge replacement-tag">REPLACEMENT</span>
                        <span className={`dd-badge ${current}`}>{labels[current] || current.replaceAll("_", " ")}</span>
                      </div>
                    </div>
                    <div className="dd-rows">
                      <div className="dd-row"><span>Return reference</span><strong>{item.return_number}</strong></div>
                      <div className="dd-row"><span>Customer</span><strong>{item.customer_name || "—"}</strong></div>
                      <div className="dd-row"><span>Mobile</span><strong>{item.customer_mobile || "—"}</strong></div>
                      <div className="dd-row"><span>Delivery address</span><strong>{item.shipping_address || "—"}</strong></div>
                      {item.replacement_courier && <div className="dd-row"><span>Courier</span><strong>{item.replacement_courier}</strong></div>}
                      {item.replacement_tracking_number && <div className="dd-row"><span>Tracking / AWB</span><strong>{item.replacement_tracking_number}</strong></div>}
                      {Array.isArray(item.items) && item.items.length > 0 && (
                        <div className="dd-section">
                          <h4>Replacement items</h4>
                          <div className="dd-rows">
                            {item.items.map((product, index) => (
                              <div className="dd-row" key={`${item.id}-${index}`}>
                                <span>{product.product_name} × {product.quantity}</span>
                                <strong>{money(Number(product.unit_price) * Number(product.quantity))}</strong>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    {nextStatus ? (
                      <div className="dd-section">
                        <h4>Update replacement delivery</h4>
                        {nextStatus === "delivered" && (
                          <label className="dd-field">
                            Delivery note (optional)
                            <textarea className="dd-input" value={form.note || ""} onChange={e => updateForm(formKey, "note", e.target.value)} placeholder="Add delivery confirmation details" />
                          </label>
                        )}
                        <button className="dd-btn" disabled={busyId === formKey} onClick={() => updateReplacementStatus(item, nextStatus)}>
                          {busyId === formKey ? "Updating…" : `Mark ${labels[nextStatus]}`}
                        </button>
                      </div>
                    ) : (
                      <p className="dd-note success">Replacement delivered successfully.</p>
                    )}
                  </section>
                );
              })}
            </div>
          </>
        )}
      </div>
    </main>
  );
}