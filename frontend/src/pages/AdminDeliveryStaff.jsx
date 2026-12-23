import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { apiRequest } from "../services/api";
import {
  UserPlus, Users, UserCheck, UserX, Phone, AtSign, Mail, Eye, EyeOff, Search, Pencil, X,
  RefreshCw, Wand2, AlertCircle, CheckCircle2, ShieldAlert, Save, Truck
} from "lucide-react";
import Navbar from "../components/Navbar";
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
  --ok: #14753f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background:
    radial-gradient(900px 420px at 100% -80px, rgba(225, 29, 46, 0.08), transparent 70%),
    radial-gradient(700px 380px at -10% 40%, rgba(225, 29, 46, 0.04), transparent 70%),
    #fffafa;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 15px;
}
.adm *, .adm *::before, .adm *::after { box-sizing: border-box; }
.adm-wrap { max-width: 1280px; margin: 0 auto; padding: 30px 24px 80px; }

/* Banner */
.adm-banner {
  position: relative; overflow: hidden; margin-bottom: 24px; padding: 34px 38px; border-radius: 28px; color: #fff;
  background: linear-gradient(135deg, var(--a1) 0%, var(--a2) 55%, var(--a3) 100%);
  box-shadow: 0 34px 60px -38px rgba(122, 11, 20, 0.85);
  animation: adm-in .7s var(--ease) both;
}
.adm-banner::before {
  content: ""; position: absolute; inset: 0;
  background-image: linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 46px 46px;
  mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  pointer-events: none;
}
.adm-banner-art { position: absolute; right: 38px; top: 50%; transform: translateY(-50%); width: 120px; height: 120px; display: grid; place-items: center; border-radius: 34px; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.3); backdrop-filter: blur(4px); }
.adm-banner > * { position: relative; }
.adm-banner > .adm-banner-art { position: absolute; }
.adm-eyebrow { display: inline-block; padding: 6px 14px; border-radius: 999px; background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.42); font-size: 12px; font-weight: 800; letter-spacing: .16em; }
.adm-banner h1 { margin: 14px 0 8px; color: #fff; font-size: clamp(28px, 3.6vw, 42px); line-height: 1.08; letter-spacing: -.035em; }
.adm-banner p { margin: 0; max-width: 520px; color: rgba(255,255,255,0.88); font-size: 16px; line-height: 1.55; }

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
.adm-btn-sm { padding: 9px 14px; font-size: 13.5px; border-radius: 10px; }
.adm-spin { animation: adm-spin 0.9s linear infinite; }

/* Stats */
.adm-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-bottom: 24px; }
.adm-stat { position: relative; overflow: hidden; display: flex; align-items: center; gap: 16px; padding: 22px 20px; background: #fff; border: 1px solid var(--line); border-radius: 20px; transition: transform .3s var(--ease), box-shadow .3s ease, border-color .25s ease; animation: adm-in .7s var(--ease) both; }
.adm-stat:nth-child(2) { animation-delay: .06s; }
.adm-stat:nth-child(3) { animation-delay: .12s; }
.adm-stat::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: linear-gradient(180deg, var(--a1), var(--a3)); }
.adm-stat:hover { transform: translateY(-4px); border-color: #eba5ab; box-shadow: 0 26px 40px -30px rgba(179, 18, 31, .75); }
.adm-stat-icon { width: 54px; height: 54px; flex-shrink: 0; display: grid; place-items: center; border-radius: 16px; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; box-shadow: 0 14px 22px -12px rgba(179, 18, 31, .8); }
.adm-stat span { display: block; color: var(--muted); font-size: 14px; font-weight: 700; }
.adm-stat h2 { margin: 3px 0 0; color: var(--a3); font-size: 32px; line-height: 1.1; letter-spacing: -.03em; }

/* Alerts */
.adm-alert { display: flex; align-items: flex-start; gap: 10px; margin: 0 0 18px; padding: 14px 16px; border-radius: 14px; font-size: 15px; font-weight: 600; animation: adm-in .35s var(--ease) both; }
.adm-alert > svg { flex-shrink: 0; margin-top: 1px; }
.adm-alert > span { flex: 1; min-width: 0; }
.adm-alert.error { background: #fff0f1; border: 1px solid #f7c9ce; color: var(--a2); }
.adm-alert.success { background: #effaf3; border: 1px solid #bfe8cf; color: var(--ok); }
.adm-alert-x { flex-shrink: 0; display: grid; place-items: center; width: 28px; height: 28px; margin: -3px -4px 0 0; border: 0; border-radius: 8px; background: transparent; color: inherit; cursor: pointer; }
.adm-alert-x:hover { background: rgba(0,0,0,0.06); }

/* Layout and cards */
.adm-layout { display: grid; grid-template-columns: minmax(0, 420px) minmax(0, 1fr); gap: 24px; align-items: start; }
.adm-card { position: relative; background: #fff; border: 1px solid var(--line); border-radius: 24px; padding: 30px; box-shadow: 0 26px 44px -36px rgba(122, 11, 20, .55); transition: border-color .3s ease, box-shadow .3s ease; }
.adm-card.is-editing { border-color: var(--a1); box-shadow: 0 0 0 4px rgba(225, 29, 46, .08), 0 26px 44px -30px rgba(122, 11, 20, .65); }
.adm-card-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 0 24px; }
.adm-card-title { display: flex; align-items: center; gap: 12px; margin: 0; color: var(--a3); font-size: 22px; letter-spacing: -.02em; }
.adm-card-title svg { flex-shrink: 0; padding: 9px; width: 42px; height: 42px; border-radius: 13px; background: var(--soft); color: var(--a1); }
.adm-pill { display: inline-grid; place-items: center; min-width: 28px; height: 28px; padding: 0 9px; border-radius: 999px; background: var(--soft); color: var(--a2); font-size: 13px; font-weight: 800; }
.adm-editbar { display: flex; align-items: center; gap: 10px; margin: -6px 0 20px; padding: 11px 14px; border-radius: 13px; background: var(--soft); border: 1px dashed #eba5ab; color: var(--a2); font-size: 13.5px; font-weight: 700; }
.adm-editbar > span { flex: 1; min-width: 0; overflow-wrap: anywhere; }

/* Form */
.adm-fields { display: grid; gap: 18px; }
.fld { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.fld-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.fld label { font-size: 14px; font-weight: 700; }
.fld label i { color: var(--a1); font-style: normal; }
.fld label small { color: var(--muted); font-size: 12.5px; font-weight: 600; }
.adm .fld input { width: 100%; min-width: 0; padding: 13px 15px; border: 1.5px solid var(--line); border-radius: 13px; background: #fffafa; color: var(--ink); font-family: inherit; font-size: 15px; outline: 0; transition: border-color .25s ease, box-shadow .3s ease, background .25s ease; }
.adm .fld input::placeholder { color: #b48a8f; }
.adm .fld input:hover { border-color: #eba5ab; }
.adm .fld input:focus { border-color: var(--a1); background: #fff; box-shadow: 0 0 0 4px rgba(225, 29, 46, .12); }
.adm .fld.bad input { border-color: var(--a1); background: #fff7f8; }
.adm .fld.good input { border-color: #8fd1ab; }
.fld-msg { display: flex; align-items: center; gap: 6px; margin: 0; font-size: 13px; font-weight: 600; color: var(--a2); }
.fld-help { margin: 0; font-size: 13px; color: var(--muted); }
.adm-pass { position: relative; }
.adm .adm-pass input { padding-right: 52px; }
.adm-pass button { position: absolute; top: 50%; right: 8px; transform: translateY(-50%); display: grid; place-items: center; width: 36px; height: 36px; border: 0; border-radius: 9px; background: transparent; color: var(--a2); cursor: pointer; }
.adm-pass button:hover { background: var(--soft); }
.adm-link { display: inline-flex; align-items: center; gap: 5px; padding: 3px 6px; margin: -3px -6px; border: 0; border-radius: 8px; background: transparent; color: var(--a1); font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
.adm-link:hover { background: var(--soft); }
.adm-hint { color: var(--muted); font-size: 13.5px; }
.adm-actions { display: grid; gap: 10px; }

/* Password strength */
.adm-meter { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; margin-top: 2px; }
.adm-meter i { height: 5px; border-radius: 99px; background: #f1e4e5; transition: background .3s ease; }
.adm-meter[data-s="1"] i:nth-child(-n+1) { background: #e11d2e; }
.adm-meter[data-s="2"] i:nth-child(-n+2) { background: #e8873a; }
.adm-meter[data-s="3"] i:nth-child(-n+3) { background: #c9a227; }
.adm-meter[data-s="4"] i { background: #1f9d57; }
.adm-meter-label { font-size: 12.5px; font-weight: 700; color: var(--muted); }

/* Staff list */
.adm-tools { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 16px; }
.adm-search { flex: 1 1 240px; display: flex; align-items: center; gap: 10px; padding: 0 12px 0 15px; border: 1.5px solid var(--line); border-radius: 13px; background: #fffafa; color: var(--a1); }
.adm-search:focus-within { border-color: var(--a1); background: #fff; box-shadow: 0 0 0 4px rgba(225, 29, 46, .12); }
.adm-search input { flex: 1; min-width: 0; padding: 14px 0; border: 0; outline: 0; background: transparent; color: var(--ink); font-family: inherit; font-size: 15px; }
.adm-search button { display: grid; place-items: center; width: 28px; height: 28px; border: 0; border-radius: 8px; background: transparent; color: var(--muted); cursor: pointer; }
.adm-search button:hover { background: var(--soft); color: var(--a2); }
.adm-tabs { display: inline-flex; padding: 4px; gap: 4px; border: 1.5px solid var(--line); border-radius: 13px; background: #fffafa; }
.adm-tab { padding: 9px 14px; border: 0; border-radius: 9px; background: transparent; color: var(--muted); font-family: inherit; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: background .25s ease, color .25s ease; white-space: nowrap; }
.adm-tab:hover { color: var(--a1); }
.adm-tab[aria-pressed="true"] { background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; }
.adm-tab:focus-visible { outline: 2px solid var(--a1); outline-offset: 2px; }
.adm-count { margin: 0 0 12px; color: var(--muted); font-size: 13.5px; font-weight: 600; }
.adm-list { display: grid; gap: 12px; }
.adm-person { position: relative; display: flex; align-items: center; flex-wrap: wrap; gap: 14px; padding: 16px; border: 1px solid var(--line); border-radius: 18px; background: #fff; transition: transform .3s var(--ease), box-shadow .3s ease, border-color .25s ease, background .4s ease; animation: adm-in .45s var(--ease) both; }
.adm-person:hover { transform: translateY(-3px); border-color: #eba5ab; box-shadow: 0 24px 36px -30px rgba(179, 18, 31, .75); }
.adm-person.is-off { background: #fcf9f9; }
.adm-person.is-off .adm-avatar { background: linear-gradient(135deg, #c9b4b7, #a08b8e); box-shadow: none; }
.adm-person.is-editing { border-color: var(--a1); background: var(--soft); }
.adm-person.is-flash { animation: adm-flash 2.2s ease both; }
.adm-avatar { width: 52px; height: 52px; flex-shrink: 0; display: grid; place-items: center; border-radius: 16px; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; font-size: 18px; font-weight: 800; letter-spacing: .02em; box-shadow: 0 12px 18px -12px rgba(179, 18, 31, .8); }
.adm-info { flex: 1 1 220px; min-width: 0; overflow-wrap: anywhere; }
.adm-name { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; font-size: 16.5px; font-weight: 800; }
.adm-meta { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 6px; color: var(--muted); font-size: 13.5px; font-weight: 600; }
.adm-meta span { display: inline-flex; align-items: center; gap: 5px; }
.adm-meta a { color: inherit; text-decoration: none; }
.adm-meta a:hover { color: var(--a1); text-decoration: underline; }
.adm-row-actions { display: flex; gap: 8px; flex-shrink: 0; }
.adm-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 11px; border-radius: 999px; font-size: 12px; font-weight: 800; }
.adm-badge::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.adm-badge.on { background: #effaf3; color: var(--ok); }
.adm-badge.off { background: #f4f1f1; color: #8a7a7c; }
.adm-empty { padding: 44px 20px; text-align: center; border: 1.5px dashed var(--line); border-radius: 18px; color: var(--muted); }
.adm-empty strong { display: block; margin-bottom: 6px; color: var(--a3); font-size: 16px; }
.adm-empty .adm-btn { margin-top: 16px; }

/* Skeleton */
.adm-skel { display: flex; align-items: center; gap: 14px; padding: 16px; border: 1px solid var(--line); border-radius: 18px; }
.adm-skel i { display: block; border-radius: 10px; background: linear-gradient(90deg, #f6e8ea 25%, #fdf3f4 50%, #f6e8ea 75%); background-size: 200% 100%; animation: adm-shimmer 1.3s linear infinite; }
.adm-skel .a { width: 52px; height: 52px; border-radius: 16px; flex-shrink: 0; }
.adm-skel .b { flex: 1; display: grid; gap: 9px; }
.adm-skel .b i:first-child { height: 15px; width: 45%; }
.adm-skel .b i:last-child { height: 12px; width: 75%; }

/* Confirm dialog */
.adm-overlay { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 20px; background: rgba(59, 31, 35, 0.5); backdrop-filter: blur(3px); animation: adm-fade .2s ease both; }
.adm-dialog { width: 100%; max-width: 440px; padding: 28px; border-radius: 22px; background: #fff; border: 1px solid var(--line); box-shadow: 0 40px 70px -30px rgba(122, 11, 20, .7); animation: adm-in .3s var(--ease) both; }
.adm-dialog-icon { display: grid; place-items: center; width: 52px; height: 52px; margin-bottom: 16px; border-radius: 16px; background: var(--soft); color: var(--a1); }
.adm-dialog h3 { margin: 0 0 8px; color: var(--a3); font-size: 20px; letter-spacing: -.02em; }
.adm-dialog p { margin: 0; color: var(--muted); line-height: 1.55; }
.adm-dialog-actions { display: flex; gap: 10px; margin-top: 24px; }
.adm-dialog-actions .adm-btn { flex: 1; }

@keyframes adm-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
@keyframes adm-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes adm-spin { to { transform: rotate(360deg); } }
@keyframes adm-shimmer { to { background-position: -200% 0; } }
@keyframes adm-flash { 0%, 55% { background: #effaf3; border-color: #8fd1ab; } 100% { background: #fff; } }

@media (max-width: 1000px) {
  .adm-layout { grid-template-columns: 1fr; }
}
@media (max-width: 820px) {
  .adm-banner-art { display: none; }
}
@media (max-width: 720px) {
  .adm-wrap { padding: 18px 14px 64px; }
  .adm-banner { padding: 24px 20px; border-radius: 20px; }
  .adm-card { padding: 22px 16px; border-radius: 18px; }
  .adm-row-actions { width: 100%; }
  .adm-row-actions .adm-btn { flex: 1; }
  .adm-tabs { width: 100%; }
  .adm-tab { flex: 1; padding: 9px 8px; }
}
@media (max-width: 480px) {
  .adm-stats { grid-template-columns: 1fr; }
  .adm-dialog-actions { flex-direction: column-reverse; }
}
@media (prefers-reduced-motion: reduce) {
  .adm *, .adm *::before, .adm *::after { transition: none !important; animation: none !important; }
}
`;

/* ---------- helpers ---------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_RE = /^[a-zA-Z0-9._-]{3,30}$/;
const emptyForm = { full_name: "", email: "", mobile: "", username: "", password: "", confirm_password: "" };

const cleanMobile = (v) => v.replace(/[\s\-().]/g, "");
const cleanName = (v) => v.trim().replace(/\s+/g, " ");

function initials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

function passwordScore(pw) {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) s++;
  return s;
}
const SCORE_LABEL = ["", "Weak", "Fair", "Good", "Strong"];

function generatePassword(length = 12) {
  const sets = ["ABCDEFGHJKLMNPQRSTUVWXYZ", "abcdefghijkmnopqrstuvwxyz", "23456789", "!@#$%&*?"];
  const all = sets.join("");
  const rand = (max) => {
    if (window.crypto?.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  };
  const chars = sets.map((s) => s[rand(s.length)]);
  while (chars.length < length) chars.push(all[rand(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

function validate(form, staff, editingId) {
  const errors = {};
  const isEdit = editingId !== null;
  const others = isEdit ? staff.filter((p) => p.id !== editingId) : staff;
  const email = form.email.trim().toLowerCase();
  const mobile = cleanMobile(form.mobile.trim());
  const username = form.username.trim();

  if (cleanName(form.full_name).length < 2) errors.full_name = "Enter the full name (at least 2 characters).";

  if (!email) errors.email = "Email address is required.";
  else if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address, e.g. name@example.com.";
  else if (others.some((p) => String(p.email || "").toLowerCase() === email))
    errors.email = "A staff account with this email already exists.";

  if (!mobile) errors.mobile = "Mobile number is required.";
  else if (!/^\+?\d{7,15}$/.test(mobile)) errors.mobile = "Enter a valid mobile number (7–15 digits).";

  if (!username) errors.username = "Username is required.";
  else if (!USERNAME_RE.test(username))
    errors.username = "3–30 characters: letters, numbers, dot, dash or underscore. No spaces.";
  else if (others.some((p) => String(p.username || "").toLowerCase() === username.toLowerCase()))
    errors.username = "This username is already taken.";

  if (!isEdit && !form.password) errors.password = "Temporary password is required.";
  else if (form.password && form.password.length < 8) errors.password = "Password must be at least 8 characters.";

  if (form.password || !isEdit) {
    if (!form.confirm_password) errors.confirm_password = "Please re-enter the password.";
    else if (form.password !== form.confirm_password) errors.confirm_password = "Passwords do not match.";
  }
  return errors;
}

/* ---------- component ---------- */
export default function AdminDeliveryStaff() {
  const { can } = useAdminPermissions();
  const canCreateStaff = can("delivery_staff", "create");
  const canEditStaff = can("delivery_staff", "edit");
  const [staff, setStaff] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [listLoading, setListLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [pendingId, setPendingId] = useState(null);
  const [confirmPerson, setConfirmPerson] = useState(null);
  const [flashId, setFlashId] = useState(null);

  const mounted = useRef(true);
  const formCardRef = useRef(null);
  const cancelBtnRef = useRef(null);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  const load = useCallback(async ({ silent = false } = {}) => {
    if (silent) setRefreshing(true);
    setLoadError("");
    try {
      const data = await apiRequest("/delivery/admin/staff");
      if (mounted.current) setStaff(Array.isArray(data?.staff) ? data.staff : []);
    } catch (e) {
      if (mounted.current) setLoadError(e?.message || "Could not load delivery staff.");
    } finally {
      if (mounted.current) { setListLoading(false); setRefreshing(false); }
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!message) return undefined;
    const t = setTimeout(() => setMessage(""), 5000);
    return () => clearTimeout(t);
  }, [message]);

  useEffect(() => {
    if (flashId === null) return undefined;
    const t = setTimeout(() => setFlashId(null), 2400);
    return () => clearTimeout(t);
  }, [flashId]);

  useEffect(() => {
    if (!confirmPerson) return undefined;
    const onKey = (e) => { if (e.key === "Escape" && pendingId === null) setConfirmPerson(null); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cancelBtnRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [confirmPerson, pendingId]);

  const isEdit = editingId !== null;
  const editingPerson = isEdit ? staff.find((p) => p.id === editingId) : null;

  const errors = useMemo(() => validate(form, staff, editingId), [form, staff, editingId]);
  const showError = (key) => (touched[key] || submitted) && errors[key];

  // In edit mode, only allow saving when something actually changed
  const dirty = useMemo(() => {
    if (!isEdit) return true;
    if (!editingPerson) return true;
    return (
      cleanName(form.full_name) !== cleanName(editingPerson.full_name || "") ||
      form.email.trim().toLowerCase() !== String(editingPerson.email || "").toLowerCase() ||
      cleanMobile(form.mobile.trim()) !== cleanMobile(String(editingPerson.mobile || "")) ||
      form.username.trim() !== String(editingPerson.username || "") ||
      form.password !== ""
    );
  }, [form, isEdit, editingPerson]);

  const blur = (key) => setTouched((t) => ({ ...t, [key]: true }));
  const setField = (key, value) => setForm((old) => ({ ...old, [key]: value }));

  function fillGeneratedPassword() {
    const pw = generatePassword();
    setForm((old) => ({ ...old, password: pw, confirm_password: pw }));
    setShowPassword(true);
    setTouched((t) => ({ ...t, password: true, confirm_password: true }));
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
    setTouched({});
    setSubmitted(false);
    setShowPassword(false);
  }

  function startEdit(person) {
    setEditingId(person.id);
    setForm({
      full_name: person.full_name || "",
      email: person.email || "",
      mobile: person.mobile || "",
      username: person.username || "",
      password: "",
      confirm_password: ""
    });
    setTouched({});
    setSubmitted(false);
    setError("");
    setMessage("");
    setShowPassword(false);
    formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => document.getElementById("staff-full_name")?.focus({ preventScroll: true }), 350);
  }

  function cancelEdit() {
    resetForm();
    setError("");
    setMessage("");
  }

  async function save(e) {
    e.preventDefault();
    if (busy) return;
    setError("");
    setMessage("");
    setSubmitted(true);

    const firstBad = Object.keys(errors)[0];
    if (firstBad) {
      setError("Please fix the highlighted fields and try again.");
      document.getElementById(`staff-${firstBad}`)?.focus();
      return;
    }

    setBusy(true);
    try {
      const payload = {
        full_name: cleanName(form.full_name),
        email: form.email.trim().toLowerCase(),
        mobile: cleanMobile(form.mobile.trim()),
        username: form.username.trim()
      };
      if (form.password) payload.password = form.password;

      const wasEditing = isEdit;
      const targetId = editingId;
      await apiRequest(
        wasEditing ? `/delivery/admin/staff/${targetId}` : "/delivery/admin/staff",
        { method: wasEditing ? "PATCH" : "POST", body: JSON.stringify(payload) }
      );
      if (!mounted.current) return;
      resetForm();
      setMessage(
        wasEditing
          ? `Details updated for ${payload.full_name}.`
          : `Account created for ${payload.full_name}. Share the temporary password with them securely.`
      );
      if (wasEditing) setFlashId(targetId);
      await load({ silent: true });
    } catch (err) {
      if (mounted.current) setError(err?.message || "Could not save. Please try again.");
    } finally {
      if (mounted.current) setBusy(false);
    }
  }

  async function applyStatus(person) {
    if (pendingId !== null) return;
    setError(""); setMessage("");
    setPendingId(person.id);
    try {
      await apiRequest(`/delivery/admin/staff/${person.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ is_active: !person.is_active })
      });
      if (!mounted.current) return;
      setMessage(`${person.full_name} is now ${person.is_active ? "inactive" : "active"}.`);
      await load({ silent: true });
    } catch (err) {
      if (mounted.current) setError(err?.message || "Could not update the status. Please try again.");
    } finally {
      if (mounted.current) { setPendingId(null); setConfirmPerson(null); }
    }
  }

  function onToggleClick(person) {
    if (person.is_active) setConfirmPerson(person);
    else applyStatus(person);
  }

  const activeCount = staff.filter((p) => Boolean(p.is_active)).length;
  const needle = query.trim().toLowerCase();

  const visibleStaff = useMemo(() => {
    return staff
      .filter((p) => {
        if (filter === "active" && !p.is_active) return false;
        if (filter === "inactive" && p.is_active) return false;
        if (!needle) return true;
        return [p.full_name, p.email, p.mobile, p.username].join(" ").toLowerCase().includes(needle);
      })
      .sort((a, b) => String(a.full_name || "").localeCompare(String(b.full_name || ""), undefined, { sensitivity: "base" }));
  }, [staff, filter, needle]);

  const score = passwordScore(form.password);

  const field = (key, label, placeholder, { type = "text", help, optional = false } = {}) => {
    const isPassword = type === "password";
    const err = showError(key);
    const ok = (touched[key] || submitted) && !errors[key] && form[key];
    const describedBy = err ? `staff-${key}-err` : help ? `staff-${key}-help` : undefined;
    const input = (
      <input
        id={`staff-${key}`}
        type={isPassword && showPassword ? "text" : type}
        maxLength={key === "mobile" ? 20 : key === "username" ? 30 : key === "full_name" ? 80 : key === "email" ? 120 : 64}
        autoComplete={isPassword ? "new-password" : key === "email" ? "email" : "off"}
        autoCapitalize={key === "email" || key === "username" ? "none" : undefined}
        spellCheck={key === "email" || key === "username" ? false : undefined}
        inputMode={key === "mobile" ? "tel" : key === "email" ? "email" : undefined}
        placeholder={placeholder}
        value={form[key]}
        aria-invalid={err ? "true" : undefined}
        aria-required={!optional}
        aria-describedby={describedBy}
        onChange={(e) => setField(key, e.target.value)}
        onBlur={() => blur(key)}
      />
    );
    return (
      <div className={`fld ${err ? "bad" : ok ? "good" : ""}`}>
        <div className="fld-top">
          <label htmlFor={`staff-${key}`}>
            {label} {optional ? <small>(optional)</small> : <i aria-hidden="true">*</i>}
          </label>
          {key === "password" && (
            <button type="button" className="adm-link" onClick={fillGeneratedPassword}>
              <Wand2 size={14} /> Generate
            </button>
          )}
        </div>
        {isPassword ? (
          <div className="adm-pass">
            {input}
            <button type="button" onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        ) : input}
        {key === "password" && form.password && (
          <>
            <div className="adm-meter" data-s={score} aria-hidden="true"><i /><i /><i /><i /></div>
            <span className="adm-meter-label">Strength: {SCORE_LABEL[score] || "Too short"}</span>
          </>
        )}
        {err ? (
          <p className="fld-msg" id={`staff-${key}-err`} role="alert"><AlertCircle size={14} /> {err}</p>
        ) : help ? (
          <p className="fld-help" id={`staff-${key}-help`}>{help}</p>
        ) : null}
      </div>
    );
  };

  return (
    <div className="adm">
      <style>{css}</style>
      <Navbar admin />

      <main className="adm-wrap">
        <header className="adm-banner">
          <span className="adm-eyebrow">STORE MANAGEMENT</span>
          <h1>Delivery Staff</h1>
          <p>Create delivery accounts, update their details and control who can sign in.</p>
          <div className="adm-banner-art" aria-hidden="true"><Truck size={54} strokeWidth={1.6} /></div>
        </header>

        <div className="adm-stats">
          {[
            ["Total Staff", staff.length, Users],
            ["Active", activeCount, UserCheck],
            ["Inactive", staff.length - activeCount, UserX]
          ].map(([label, count, Icon]) => (
            <div className="adm-stat" key={label}>
              <div className="adm-stat-icon"><Icon size={26} /></div>
              <div><span>{label}</span><h2>{listLoading ? "–" : count}</h2></div>
            </div>
          ))}
        </div>

        {error && (
          <div role="alert" className="adm-alert error">
            <AlertCircle size={18} /><span>{error}</span>
            <button type="button" className="adm-alert-x" onClick={() => setError("")} aria-label="Dismiss"><X size={16} /></button>
          </div>
        )}
        {message && (
          <div role="status" className="adm-alert success">
            <CheckCircle2 size={18} /><span>{message}</span>
            <button type="button" className="adm-alert-x" onClick={() => setMessage("")} aria-label="Dismiss"><X size={16} /></button>
          </div>
        )}

        <div className="adm-layout">
          {(canCreateStaff || (isEdit && canEditStaff)) && <section className={`adm-card ${isEdit ? "is-editing" : ""}`} ref={formCardRef}>
            <div className="adm-card-head">
              <h2 className="adm-card-title">
                {isEdit ? <Pencil size={22} /> : <UserPlus size={22} />}
                {isEdit ? "Update staff" : "Create delivery account"}
              </h2>
            </div>

            {isEdit && (
              <div className="adm-editbar">
                <Pencil size={16} />
                <span>Editing {editingPerson?.full_name || "staff member"}</span>
              </div>
            )}

            <form className="adm-fields" onSubmit={save} noValidate>
              {field("full_name", "Full name", "Enter full name")}
              {field("email", "Email address", "name@example.com", { type: "email", help: "Must be unique. Used for account contact." })}
              {field("mobile", "Mobile", "Enter mobile number", { type: "tel" })}
              {field("username", "Username", "Choose a username", { help: "Used to sign in. Letters, numbers, . - _ only." })}
              {field("password", isEdit ? "New password" : "Temporary password",
                isEdit ? "Leave blank to keep current password" : "At least 8 characters",
                { type: "password", optional: isEdit })}
              {(!isEdit || form.password) &&
                field("confirm_password", "Confirm password", "Re-enter password", { type: "password" })}
              <span className="adm-hint">
                {isEdit
                  ? "Only fill in a password if you want to change it."
                  : "Staff can sign in with this temporary password right away."}
              </span>

              <div className="adm-actions">
                <button className="adm-btn adm-btn-primary adm-btn-block" disabled={busy || (isEdit && !dirty)}>
                  {busy ? (
                    <><RefreshCw size={17} className="adm-spin" /> Saving…</>
                  ) : isEdit ? (
                    <><Save size={17} /> Save changes</>
                  ) : (
                    <><UserPlus size={17} /> Create account</>
                  )}
                </button>
                {isEdit && (
                  <button type="button" className="adm-btn adm-btn-block" onClick={cancelEdit} disabled={busy}>
                    <X size={17} /> Cancel editing
                  </button>
                )}
              </div>
              {isEdit && !dirty && <span className="adm-hint">Make a change to enable saving.</span>}
            </form>
          </section>}

          <section className="adm-card">
            <div className="adm-card-head">
              <h2 className="adm-card-title">
                <Users size={22} /> Existing staff
                {!listLoading && <span className="adm-pill">{staff.length}</span>}
              </h2>
              <button type="button" className="adm-btn adm-btn-sm" onClick={() => load({ silent: true })}
                disabled={refreshing || listLoading} aria-label="Refresh staff list">
                <RefreshCw size={15} className={refreshing ? "adm-spin" : ""} /> Refresh
              </button>
            </div>

            <div className="adm-tools">
              <label className="adm-search">
                <Search size={18} />
                <input value={query} onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search name, email, mobile or username…" aria-label="Search staff" />
                {query && (
                  <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>
                )}
              </label>
              <div className="adm-tabs" role="group" aria-label="Filter by status">
                {[["all", "All"], ["active", "Active"], ["inactive", "Inactive"]].map(([val, label]) => (
                  <button key={val} type="button" className="adm-tab" aria-pressed={filter === val} onClick={() => setFilter(val)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {listLoading ? (
              <div className="adm-list" aria-busy="true" aria-label="Loading staff">
                {[0, 1, 2].map((n) => (
                  <div className="adm-skel" key={n}><i className="a" /><div className="b"><i /><i /></div></div>
                ))}
              </div>
            ) : loadError && staff.length === 0 ? (
              <div className="adm-empty" role="alert">
                <strong>Couldn't load staff</strong>
                {loadError}
                <div><button type="button" className="adm-btn adm-btn-primary" onClick={() => { setListLoading(true); load(); }}>
                  <RefreshCw size={16} /> Try again
                </button></div>
              </div>
            ) : visibleStaff.length === 0 ? (
              <div className="adm-empty">
                {staff.length === 0 ? (
                  <><strong>No delivery staff yet</strong>Create the first account using the form.</>
                ) : (
                  <>
                    <strong>No staff match</strong>Try a different search or filter.
                    <div><button type="button" className="adm-btn adm-btn-sm" onClick={() => { setQuery(""); setFilter("all"); }}>
                      Clear filters
                    </button></div>
                  </>
                )}
              </div>
            ) : (
              <>
                {loadError && (
                  <p className="fld-msg" role="alert" style={{ marginBottom: 12 }}>
                    <AlertCircle size={14} /> Could not refresh: {loadError}
                  </p>
                )}
                <p className="adm-count" aria-live="polite">Showing {visibleStaff.length} of {staff.length}</p>
                <div className="adm-list">
                  {visibleStaff.map((person) => {
                    const working = pendingId === person.id;
                    const classes = [
                      "adm-person",
                      person.is_active ? "" : "is-off",
                      editingId === person.id ? "is-editing" : "",
                      flashId === person.id ? "is-flash" : ""
                    ].join(" ");
                    return (
                      <article className={classes} key={person.id}>
                        <div className="adm-avatar" aria-hidden="true">{initials(person.full_name)}</div>
                        <div className="adm-info">
                          <div className="adm-name">
                            {person.full_name}
                            <span className={`adm-badge ${person.is_active ? "on" : "off"}`}>
                              {person.is_active ? "Active" : "Inactive"}
                            </span>
                          </div>
                          <div className="adm-meta">
                            <span><Mail size={14} />
                              {person.email ? <a href={`mailto:${person.email}`}>{person.email}</a> : "Email not available"}
                            </span>
                            <span><Phone size={14} />
                              {person.mobile ? <a href={`tel:${person.mobile}`}>{person.mobile}</a> : "—"}
                            </span>
                            <span><AtSign size={14} /> {person.username}</span>
                          </div>
                        </div>
                        <div className="adm-row-actions">
                          {canEditStaff && <button type="button" onClick={() => startEdit(person)} className="adm-btn"
                            disabled={busy || pendingId !== null}>
                            <Pencil size={16} /> {editingId === person.id ? "Editing" : "Edit"}
                          </button>}
                          {canEditStaff && <button type="button" onClick={() => onToggleClick(person)}
                            disabled={pendingId !== null || busy}
                            className={`adm-btn ${person.is_active ? "adm-btn-danger" : ""}`}>
                            {working ? <><RefreshCw size={15} className="adm-spin" /> Updating…</> : person.is_active ? "Deactivate" : "Activate"}
                          </button>}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      {confirmPerson && (
        <div className="adm-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget && pendingId === null) setConfirmPerson(null); }}>
          <div className="adm-dialog" role="alertdialog" aria-modal="true"
            aria-labelledby="adm-confirm-title" aria-describedby="adm-confirm-desc">
            <div className="adm-dialog-icon"><ShieldAlert size={26} /></div>
            <h3 id="adm-confirm-title">Deactivate {confirmPerson.full_name}?</h3>
            <p id="adm-confirm-desc">
              They will no longer be able to sign in or receive deliveries. You can activate the account again at any time.
            </p>
            <div className="adm-dialog-actions">
              <button type="button" ref={cancelBtnRef} className="adm-btn"
                disabled={pendingId !== null} onClick={() => setConfirmPerson(null)}>
                Cancel
              </button>
              <button type="button" className="adm-btn adm-btn-primary"
                disabled={pendingId !== null} onClick={() => applyStatus(confirmPerson)}>
                {pendingId !== null ? <><RefreshCw size={15} className="adm-spin" /> Deactivating…</> : "Yes, deactivate"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}