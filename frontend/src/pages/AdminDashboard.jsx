import { useEffect, useMemo, useState } from "react";
import { apiRequest, API_URL } from "../services/api";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Plus, Trash2, LogOut, Package, ImagePlus, Pencil,
  Eye, EyeOff, X, Search, ChevronLeft, ChevronRight,
  AlertTriangle, ArrowLeft, FileJson, Upload, CheckCircle2, XCircle,
  Download
} from "lucide-react";
import Navbar from "../components/Navbar";
import useAdminPermissions from "../hooks/useAdminPermissions";

/* ---------- UI styles only (red & white theme, scoped to .adm) ---------- */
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
  --field-h: 48px;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background:
    radial-gradient(900px 420px at 100% -80px, rgba(225, 29, 46, 0.08), transparent 70%),
    radial-gradient(700px 360px at -10% 40%, rgba(225, 29, 46, 0.045), transparent 70%),
    #fffafa;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 15px;
}
.adm *, .adm *::before, .adm *::after { box-sizing: border-box; }
.adm button { font-family: inherit; }
.adm-wrap { max-width: 1280px; margin: 0 auto; padding: 30px 24px 80px; }

/* ---------- Banner ---------- */
.adm-banner {
  position: relative;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 24px;
  padding: 34px 38px;
  border-radius: 28px;
  color: #fff;
  background: radial-gradient(circle at 100% 0, rgba(255,255,255,0.18), transparent 320px), linear-gradient(135deg, var(--a1) 0%, var(--a2) 55%, var(--a3) 100%);
  box-shadow: 0 34px 60px -38px rgba(122, 11, 20, 0.85);
}
.adm-banner::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-image:
    linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 46px 46px;
  mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  pointer-events: none;
}
.adm-banner > * { position: relative; z-index: 1; }
.adm-eyebrow {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(255,255,255,0.16);
  border: 1px solid rgba(255,255,255,0.42);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .16em;
}
.adm-banner h1 { margin: 14px 0 8px; color: #fff; font-size: clamp(28px, 3.6vw, 42px); line-height: 1.08; letter-spacing: -.035em; }
.adm-banner p { margin: 0; color: rgba(255,255,255,0.88); font-size: 16px; line-height: 1.55; }

.adm-banner-actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
/* ---------- Buttons ---------- */
.adm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 20px;
  border-radius: 12px;
  border: 1.5px solid var(--line);
  background: #fff;
  color: var(--ink);
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: transform .3s var(--ease), box-shadow .3s ease, background .25s ease, color .25s ease, border-color .25s ease;
}
.adm-btn:hover:not(:disabled) { transform: translateY(-2px); border-color: var(--a1); color: var(--a1); box-shadow: 0 12px 22px -14px rgba(179, 18, 31, 0.7); }
.adm-btn:active:not(:disabled) { transform: scale(.97); }
.adm-btn:disabled { opacity: .55; cursor: not-allowed; }
.adm-btn:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }
.adm-btn-light { background: #fff; border-color: transparent; color: var(--a2); box-shadow: 0 16px 28px -16px rgba(0,0,0,.55); }
.adm-btn-light:hover:not(:disabled) { border-color: transparent; color: var(--a2); }
.adm-btn-ghost { background: transparent; border-color: rgba(255,255,255,.7); color: #fff; }
.adm-btn-ghost:hover:not(:disabled) { background: #fff; color: var(--a2); border-color: #fff; }
.adm-btn-primary { border-color: transparent; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; box-shadow: 0 14px 24px -14px rgba(179, 18, 31, .9); }
.adm-btn-primary:hover:not(:disabled) { background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; border-color: transparent; box-shadow: 0 18px 28px -14px rgba(179, 18, 31, 1); }
.adm-btn-danger { background: var(--soft); border-color: #f7c9ce; color: var(--a2); }
.adm-btn-danger:hover:not(:disabled) { background: var(--a1); border-color: var(--a1); color: #fff; }
.adm-btn-sm { min-height: 40px; padding: 0 14px; font-size: 13.5px; border-radius: 10px; }
.adm-btn-icon { width: var(--field-h); min-height: var(--field-h); padding: 0; flex: none; }
.adm-btn-block { width: 100%; min-height: 52px; font-size: 15.5px; }

/* ---------- Stats ---------- */
.adm-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin-bottom: 24px; }
.adm-stat {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px 22px 22px 26px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 20px;
  transition: transform .3s var(--ease), box-shadow .3s ease, border-color .25s ease;
  animation: adm-in .7s var(--ease) both;
}
.adm-stat::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: linear-gradient(180deg, var(--a1), var(--a3)); }
.adm-stat:nth-child(2) { animation-delay: .06s; } .adm-stat:nth-child(3) { animation-delay: .12s; } .adm-stat:nth-child(4) { animation-delay: .18s; }
.adm-stat:hover { transform: translateY(-4px); border-color: #eba5ab; box-shadow: 0 26px 40px -30px rgba(179, 18, 31, .75); }
.adm-stat-icon { width: 54px; height: 54px; flex-shrink: 0; display: grid; place-items: center; border-radius: 16px; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; box-shadow: 0 14px 22px -12px rgba(179, 18, 31, .8); }
.adm-stat span { display: block; color: var(--muted); font-size: 13.5px; font-weight: 700; }
.adm-stat h2 { margin: 3px 0 0; color: var(--a3); font-size: 32px; line-height: 1.1; letter-spacing: -.03em; }

/* ---------- Alerts ---------- */
.adm-alert { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; font-size: 14.5px; font-weight: 600; line-height: 1.45; }
.adm-alert.error { background: #fff0f1; border: 1px solid #f7c9ce; color: var(--a2); }
.adm-alert.success { background: #effaf3; border: 1px solid #bfe8cf; color: var(--ok); }

/* ---------- Form page layout ---------- */
.adm-pagehead { display: flex; align-items: center; gap: 14px; margin: 0 0 22px; }
.adm-pagehead svg { flex: none; padding: 10px; width: 46px; height: 46px; border-radius: 14px; background: var(--soft); color: var(--a1); }
.adm-pagehead h2 { margin: 0; color: var(--a3); font-size: 24px; letter-spacing: -.02em; }
.adm-pagehead p { margin: 2px 0 0; color: var(--muted); font-size: 14px; }

.adm-form {
  counter-reset: sec;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 24px;
  align-items: start;
}
.adm-main { min-width: 0; display: flex; flex-direction: column; gap: 20px; }
.adm-aside { min-width: 0; position: sticky; top: 132px; display: flex; flex-direction: column; gap: 20px; }

.adm-sec {
  padding: 26px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 22px;
  box-shadow: 0 26px 44px -38px rgba(122, 11, 20, .55);
  animation: adm-in .6s var(--ease) both;
}
.adm-sec-head { display: flex; align-items: flex-start; gap: 14px; margin: 0 0 22px; padding-bottom: 18px; border-bottom: 1px dashed var(--line); }
.adm-sec-head h3 {
  counter-increment: sec;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  color: var(--a3);
  font-size: 17.5px;
  line-height: 1.3;
  letter-spacing: -.01em;
}
.adm-sec-head h3::before {
  content: counter(sec);
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--a1), var(--a2));
  color: #fff;
  font-size: 14px;
  font-weight: 800;
  box-shadow: 0 10px 16px -10px rgba(179, 18, 31, .9);
}
.adm-sec-sub { margin: 4px 0 0; color: var(--muted); font-size: 13.5px; line-height: 1.5; }

.adm-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 22px; align-items: start; }
.adm-grid.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.fld { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.fld.full { grid-column: 1 / -1; }
.fld label { color: var(--ink); font-size: 13.5px; font-weight: 700; letter-spacing: .01em; }
.adm input:not([type="file"]), .adm select, .adm textarea {
  width: 100%;
  min-width: 0;
  height: var(--field-h);
  padding: 0 15px;
  border: 1.5px solid var(--line);
  border-radius: 13px;
  background: #fffafa;
  color: var(--ink);
  font-family: inherit;
  font-size: 15px;
  outline: 0;
  transition: border-color .25s ease, box-shadow .3s ease, background .25s ease;
}
.adm select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 42px;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23b3121f' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  background-size: 16px;
}
.adm input::placeholder, .adm textarea::placeholder { color: #b48a8f; }
.adm input:hover:not([type="file"]), .adm select:hover, .adm textarea:hover { border-color: #eba5ab; }
.adm input:focus:not([type="file"]), .adm select:focus, .adm textarea:focus { border-color: var(--a1); background-color: #fff; box-shadow: 0 0 0 4px rgba(225, 29, 46, .12); }
.adm textarea { height: auto; padding: 13px 15px; resize: vertical; line-height: 1.6; min-height: 130px; }
.adm small, .adm .adm-hint { color: var(--muted); font-size: 13px; line-height: 1.5; }
.adm-hint { display: flex; gap: 8px; align-items: flex-start; margin: 16px 0 0; padding: 11px 14px; border-radius: 12px; background: #fff6f6; border: 1px solid #f7e1e3; }

/* ---------- Specifications builder ---------- */
.adm-spec-section {
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: #fffafa;
}
.adm-spec-list { display: flex; flex-direction: column; gap: 14px; }
.adm-spec-head { display: flex; align-items: center; gap: 12px; padding-bottom: 14px; margin-bottom: 4px; border-bottom: 1px dashed var(--line); }
.adm-spec-head input { flex: 1; font-weight: 800; color: var(--a3); }
.adm-spec-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) var(--field-h); gap: 10px; align-items: center; margin-top: 10px; }
.adm-spec-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.adm-add-section { align-self: flex-start; }

/* ---------- Image upload ---------- */
.upload-box {
  min-height: 230px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 18px;
  border: 2px dashed #eba5ab;
  border-radius: 18px;
  background: #fff6f6;
  color: var(--a1);
  text-align: center;
  cursor: pointer;
  transition: background .25s ease, border-color .25s ease, transform .3s var(--ease);
}
.upload-box:hover { background: var(--soft); border-color: var(--a1); transform: translateY(-2px); }
.upload-box .up-icon { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 20px; background: #fff; box-shadow: 0 14px 24px -16px rgba(179, 18, 31, .8); }
.upload-box span { font-weight: 700; font-size: 15.5px; }
.upload-box img { max-width: 100%; max-height: 280px; object-fit: contain; border-radius: 12px; }
.adm-replace { margin-top: 12px; width: 100%; }

/* ---------- Save card ---------- */
.adm-save { padding: 22px; background: #fff; border: 1px solid var(--line); border-radius: 22px; box-shadow: 0 26px 44px -34px rgba(122, 11, 20, .65); }
.adm-save .adm-alert { margin-bottom: 14px; }
.adm-form-actions { display: flex; flex-direction: column; gap: 12px; }
.adm-save-note { margin: 14px 0 0; text-align: center; color: var(--muted); font-size: 13px; }

/* ---------- Product list: toolbar ---------- */
.adm-toolbar { display: grid; gap: 16px; margin-bottom: 20px; padding: 20px; background: #fff; border: 1px solid var(--line); border-radius: 22px; box-shadow: 0 22px 36px -32px rgba(122, 11, 20, .6); }
.adm-toolbar-row { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }
.adm-search { flex: 1 1 320px; display: flex; align-items: center; gap: 10px; height: var(--field-h); padding: 0 15px; border: 1.5px solid var(--line); border-radius: 13px; background: #fffafa; color: var(--a1); transition: border-color .25s ease, box-shadow .3s ease; }
.adm-search:focus-within { border-color: var(--a1); background: #fff; box-shadow: 0 0 0 4px rgba(225, 29, 46, .12); }
.adm .adm-search input { border: 0 !important; background: transparent !important; box-shadow: none !important; padding: 0; height: 100%; }
.adm-select { flex: 0 1 220px; }
.adm-chipbar { display: flex; flex-wrap: wrap; gap: 10px; padding-top: 16px; border-top: 1px dashed var(--line); }
.adm-chipbar button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  background: #fff;
  color: var(--muted);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background .25s ease, color .25s ease, border-color .25s ease, transform .3s var(--ease);
}
.adm-chipbar button em { padding: 1px 8px; border-radius: 999px; background: var(--soft); color: var(--a2); font-size: 12px; font-style: normal; font-weight: 800; }
.adm-chipbar button:hover { border-color: var(--a1); color: var(--a1); transform: translateY(-2px); }
.adm-chipbar button.active { background: linear-gradient(135deg, var(--a1), var(--a2)); border-color: transparent; color: #fff; box-shadow: 0 12px 20px -14px rgba(179, 18, 31, .9); }
.adm-chipbar button.active em { background: rgba(255,255,255,.25); color: #fff; }
.adm-result-line { margin: 0 0 14px; color: var(--muted); font-size: 14.5px; font-weight: 600; }
.adm-result-line strong { color: var(--ink); }

.adm-empty { padding: 56px 20px; text-align: center; background: #fff; border: 1.5px dashed var(--line); border-radius: 20px; color: var(--muted); font-size: 16px; }
.adm-empty .adm-btn { margin-top: 16px; }

/* ---------- Product cards ---------- */
.adm-products { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 22px; }
.adm-pcard {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 22px;
  transition: transform .3s var(--ease), box-shadow .3s ease, border-color .25s ease;
  animation: adm-in .6s var(--ease) both;
}
.adm-pcard:hover { transform: translateY(-5px); border-color: #eba5ab; box-shadow: 0 32px 46px -32px rgba(179, 18, 31, .75); }
.adm-pimg { position: relative; display: grid; place-items: center; height: 220px; padding: 22px; background: linear-gradient(180deg, #fff6f6, #fff); border-bottom: 1px solid #f7e1e3; overflow: hidden; }
.adm-pimg img { max-width: 100%; max-height: 100%; object-fit: contain; transition: transform .5s var(--ease); }
.adm-pcard:hover .adm-pimg img { transform: scale(1.06); }
.adm-badge { position: absolute; top: 12px; left: 12px; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 800; box-shadow: 0 8px 14px -10px rgba(0,0,0,.4); }
.adm-badge::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.adm-badge.on { background: #effaf3; color: var(--ok); }
.adm-badge.off { background: #f4f1f1; color: #8a7a7c; }
.adm-off { position: absolute; top: 12px; right: 12px; padding: 5px 11px; border-radius: 999px; background: var(--a1); color: #fff; font-size: 12.5px; font-weight: 800; box-shadow: 0 10px 16px -10px rgba(179, 18, 31, .9); }
.adm-pbody { display: flex; flex: 1; flex-direction: column; gap: 12px; padding: 18px 18px 16px; }
.adm-cat { color: var(--a1); font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
.adm-name { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 2.8em; margin-top: -6px; color: var(--ink); font-size: 16.5px; line-height: 1.4; letter-spacing: -.01em; }
.adm-chips { display: flex; flex-wrap: wrap; gap: 7px; }
.adm-chip { padding: 5px 11px; border-radius: 999px; background: #fff6f6; border: 1px solid #f7e1e3; color: var(--muted); font-size: 12.5px; font-weight: 600; }
.adm-chip.low { background: #fff8e8; border-color: #f3dfae; color: #8a5b00; }
.adm-chip.out { background: var(--soft); border-color: #f7c9ce; color: var(--a2); }
.adm-price { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; margin-top: auto; padding-top: 14px; border-top: 1px dashed var(--line); }
.adm-price strong { color: var(--a1); font-size: 25px; letter-spacing: -.03em; }
.adm-price s { color: #b48a8f; font-size: 14px; }
.adm-price small { flex-basis: 100%; }
.adm-actions { display: grid; grid-template-columns: 1fr 1.3fr 44px; gap: 9px; padding: 0 18px 18px; }
.adm-actions .adm-btn { width: 100%; padding: 0 10px; }
.adm-actions .adm-btn-danger { padding: 0; }

.adm-pager { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; margin-top: 26px; padding: 14px 18px; background: #fff; border: 1px solid var(--line); border-radius: 18px; color: var(--muted); font-size: 14.5px; font-weight: 600; }
.adm-pager-controls { display: flex; align-items: center; gap: 10px; }
.adm-pager-controls strong { min-width: 60px; color: var(--ink); text-align: center; }
.adm-pager-controls select { width: auto; height: 42px; padding: 0 36px 0 12px; }
.adm-pager-controls button { display: grid; place-items: center; width: 42px; height: 42px; border: 1.5px solid var(--line); border-radius: 11px; background: #fff; color: var(--a2); cursor: pointer; transition: background .25s ease, color .25s ease, border-color .25s ease; }
.adm-pager-controls button:hover:not(:disabled) { background: var(--a1); border-color: var(--a1); color: #fff; }
.adm-pager-controls button:disabled { opacity: .4; cursor: not-allowed; }

@keyframes adm-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

/* ---------- Responsive ---------- */
@media (max-width: 1100px) {
  .adm-form { grid-template-columns: 1fr; }
  .adm-aside { position: static; }
}
@media (max-width: 1000px) {
  .adm-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .adm-grid.three { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 720px) {
  .adm-wrap { padding: 18px 14px 64px; }
  .adm-banner { padding: 24px 20px; border-radius: 20px; }
  .adm-banner-actions, .adm-banner-actions .adm-btn { width: 100%; }
  .adm-sec { padding: 20px 16px; border-radius: 18px; }
  .adm-grid, .adm-grid.three { grid-template-columns: 1fr; }
  .adm-toolbar { padding: 16px; }
  .adm-select { flex: 1 1 100%; }
  .adm-products { grid-template-columns: 1fr; }
  .adm-pager { justify-content: center; }
  .adm-spec-row { grid-template-columns: minmax(0, 1fr) var(--field-h); }
  .adm-spec-row input:nth-child(2) { grid-column: 1; }
  .adm-spec-row .adm-btn-icon { grid-column: 2; grid-row: 1 / span 2; align-self: stretch; height: auto; }
  .adm-spec-head { align-items: stretch; }
}
/* ---------- Layout fixes ---------- */
.adm-btn svg { flex: none; }
.adm .fld label, .adm .fld input, .adm .fld select, .adm .fld textarea { margin: 0; }
.adm-aside .adm-sec-head h3 { counter-increment: none; }
.adm-aside .adm-sec-head h3::before { content: none; }
.adm-products { grid-template-columns: repeat(auto-fill, minmax(min(290px, 100%), 1fr)); }
.adm-stat > div:last-child { min-width: 0; }
@media (min-width: 1101px) {
  .adm-aside { max-height: calc(100vh - 150px); overflow-y: auto; }
}
@media (max-width: 720px) {
  .adm input:not([type="file"]), .adm select, .adm textarea { font-size: 16px; }
  .adm-banner-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .adm-banner-actions .adm-btn { padding: 0 10px; }
  .adm-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .adm-stat { flex-direction: column; align-items: flex-start; gap: 10px; padding: 14px 14px 14px 18px; }
  .adm-stat-icon { width: 40px; height: 40px; border-radius: 12px; }
  .adm-stat-icon svg { width: 20px; height: 20px; }
  .adm-stat h2 { font-size: 26px; }
  .adm-chipbar { flex-wrap: nowrap; overflow-x: auto; padding-bottom: 4px; }
  .adm-chipbar button { flex: none; }
  .adm-spec-section { padding: 12px; }
  .adm-spec-head { flex-direction: column; }
  .adm-spec-head input { flex: none; }
  .adm-add-section, .adm-spec-actions .adm-btn { width: 100%; }
}
@media (max-width: 380px) {
  .adm-actions { grid-template-columns: 1fr 1fr; }
  .adm-actions .adm-btn-danger { grid-column: 1 / -1; }
  .adm-banner-actions .adm-btn { font-size: 13px; gap: 6px; }
}
/* ---------- Highlight checkboxes ---------- */
.adm-check { display: flex; align-items: center; gap: 14px; padding: 16px; border: 1.5px solid var(--line); border-radius: 14px; background: #fffafa; cursor: pointer; }
.adm-check:hover { border-color: var(--a1); }
.adm .adm-check input { width: 22px; min-width: 22px; height: 22px; padding: 0; accent-color: var(--a1); cursor: pointer; }
.adm-check strong, .adm-check small { display: block; }
@media (prefers-reduced-motion: reduce) {
  .adm *, .adm *::before, .adm *::after { transition: none !important; animation: none !important; }
}

/* ---------- JSON bulk product importer ---------- */
.adm-import-tabs { display:flex; gap:10px; flex-wrap:wrap; margin:0 0 20px; }
.adm-import-tab { display:inline-flex; align-items:center; gap:9px; min-height:44px; padding:0 18px; border:1.5px solid var(--line); border-radius:12px; background:#fff; color:var(--muted); font:inherit; font-weight:750; cursor:pointer; }
.adm-import-tab.active { border-color:var(--a1); background:var(--soft); color:var(--a2); }
.adm-json-layout { display:grid; grid-template-columns:minmax(0,1.2fr) minmax(280px,.8fr); gap:20px; align-items:start; }
.adm-json-editor { min-height:420px; width:100%; font-family:ui-monospace,SFMono-Regular,Menlo,monospace !important; font-size:12.5px !important; line-height:1.65 !important; white-space:pre; tab-size:2; }
.adm-file-drop { display:flex; align-items:center; gap:14px; padding:18px; border:1.5px dashed #eba5ab; border-radius:14px; background:#fff6f6; color:var(--a2); cursor:pointer; }
.adm-file-drop strong,.adm-file-drop small { display:block; }
.adm-file-drop small { color:var(--muted); margin-top:3px; }
.adm-import-summary { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; margin:16px 0; }
.adm-import-stat { padding:14px; border:1px solid var(--line); border-radius:13px; background:#fff; }
.adm-import-stat strong { display:block; color:var(--a3); font-size:24px; }
.adm-import-stat small { color:var(--muted); font-size:12px; }
.adm-import-list { display:flex; flex-direction:column; gap:9px; max-height:420px; overflow:auto; }
.adm-import-row { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:12px 14px; border:1px solid var(--line); border-radius:12px; background:#fff; }
.adm-import-row strong { display:block; color:var(--ink); font-size:13px; }
.adm-import-row small { display:block; margin-top:3px; color:var(--muted); font-size:11px; }
.adm-import-row .ok { color:var(--ok); }
.adm-import-row .bad { color:var(--a2); }
.adm-import-help { margin:0; padding-left:18px; color:var(--muted); font-size:13px; line-height:1.8; }
.adm-import-actions { display:flex; gap:10px; flex-wrap:wrap; margin-top:16px; }
@media(max-width:900px) { .adm-json-layout { grid-template-columns:1fr; } }
@media(max-width:720px) { .adm-import-summary { grid-template-columns:repeat(3,minmax(0,1fr)); } .adm-import-stat { padding:10px; } .adm-import-stat strong { font-size:20px; } .adm-json-editor { min-height:320px; } }

`;

const initialForm = {
  name: "",
  category: "",
  brand: "",
  brand_custom: "",
  model: "",
  technology: "",
  printer_type: "",
  paper_format: "",
  function_type: "",
  sku: "",
  hsn_code: "",
  gst_rate: "",
  price_includes_gst: "1",
  mrp: "",
  price: "",
  delivery_charge: "0",
  payment_availability: "both",
  refund_enabled: "1",
  replacement_enabled: "0",
  refund_days: "7",
  replacement_days: "7",
  stock_quantity: "0",
  warranty: "",
  description: "",
  specifications: "[]",
  is_new_arrival: "0",
  is_best_offer: "0"
};

const KNOWN_BRANDS = ["CWC","Canon", "HP", "Epson", "Brother", "Ricoh", "Xerox", "Pantum"];

function getSpecValue(product, label) {
  const sections = product.specifications?.sections || [];
  for (const section of sections) {
    const field = (section.fields || []).find(
      (item) => String(item.label || "").toLowerCase() === label.toLowerCase()
    );
    if (field?.value != null) return String(field.value);
  }
  return "";
}

function readSpecificationSections(specifications) {
  let data = specifications;
  if (typeof data === "string") {
    try { data = JSON.parse(data); } catch { data = []; }
  }
  const sections = Array.isArray(data) ? data : data?.sections || [];
  if (!Array.isArray(sections) || sections.length === 0) {
    return [{ title: "General", fields: [{ label: "", type: "text", value: "" }] }];
  }
  return sections.map((section) => ({
    title: section.title || "General",
    fields: Array.isArray(section.fields) && section.fields.length
      ? section.fields.map((field) => ({
          label: field.label || "",
          type: field.type || "text",
          value: field.value == null ? "" : String(field.value),
        }))
      : [{ label: "", type: "text", value: "" }],
  }));
}


const PRODUCT_JSON_TEMPLATE = {
  products: [
    {
      name: "HP LaserJet Enterprise MFP",
      category: "Printers",
      brand: "HP",
      model: "M430f",
      sku: "HP-M430F-001",
      homepage: { is_new_arrival: 1, is_best_offer: 0 },
      classification: {
        technology: "Laser",
        printer_type: "Mono",
        paper_format: "A4",
        function_type: "Multifunction"
      },
      pricing: { mrp: 45000, price: 39999, delivery_charge: 0, payment_availability: "both" },
      return_policy: {
        refund_enabled: 1,
        refund_days: 7,
        replacement_enabled: 1,
        replacement_days: 7
      },
      inventory: { stock_quantity: 15, warranty: "1 Year Onsite Warranty" },
      description: "Professional monochrome multifunction printer.",
      specifications: [
        {
          title: "General",
          fields: [
            { label: "Technology", type: "text", value: "Laser" },
            { label: "Print Speed", type: "text", value: "40 ppm" }
          ]
        },
        {
          title: "Connectivity",
          fields: [
            { label: "USB", type: "text", value: "Yes" },
            { label: "Ethernet", type: "text", value: "Yes" }
          ]
        }
      ],
      images: []
    }
  ]
};

const importResultCss = `
.irm-back { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 18px; background: rgba(59, 12, 18, .55); backdrop-filter: blur(4px); animation: irm-fade .2s ease both; }
.irm-box { width: min(460px, 100%); max-height: calc(100vh - 36px); overflow-y: auto; padding: 30px 26px 24px; border-radius: 24px; background: #fff; text-align: center; box-shadow: 0 40px 70px -30px rgba(0,0,0,.6); animation: irm-pop .35s cubic-bezier(.22,1,.36,1) both; }
.irm-icon { display: grid; place-items: center; width: 76px; height: 76px; margin: 0 auto 16px; border-radius: 50%; }
.irm-icon.ok { background: #effaf3; color: #14753f; }
.irm-icon.warn { background: #fff8e8; color: #8a5b00; }
.irm-icon.bad { background: #ffffff; color: #b3121f; }
.irm-box h3 { margin: 0 0 6px; color: #3b1f23; font-size: 22px; }
.irm-box p { margin: 0; color: #7c5b5f; line-height: 1.5; }
.irm-fails { max-height: 180px; overflow-y: auto; margin: 18px 0 0; padding: 0; list-style: none; text-align: left; }
.irm-fails li { margin-top: 8px; padding: 10px 12px; border: 1px solid #f7c9ce; border-radius: 12px; background: #fff6f6; font-size: 13px; color: #b3121f; overflow-wrap: anywhere; }
.irm-fails strong { display: block; color: #3b1f23; }
.irm-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
.irm-actions .adm-btn { flex: 1 1 160px; }
@keyframes irm-fade { from { opacity: 0; } }
@keyframes irm-pop { from { opacity: 0; transform: translateY(20px) scale(.95); } }
`;

function ImportResultModal({ result, onClose, onViewProducts }) {
  useEffect(() => {
    if (!result) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [result, onClose]);

  if (!result) return null;

  const { imported, failed } = result;
  const plural = (n) => `${n} product${n === 1 ? "" : "s"}`;
  const type = !failed.length ? "ok" : imported ? "warn" : "bad";
  const Icon = { ok: CheckCircle2, warn: AlertTriangle, bad: XCircle }[type];
  const title = { ok: "Import successful!", warn: "Partly imported", bad: "Import failed" }[type];

  return (
    <div className="irm-back">
      <style>{importResultCss}</style>
      <div className="irm-box" role="dialog" aria-modal="true" aria-labelledby="irm-title">
        <div className={`irm-icon ${type}`}><Icon size={40} /></div>
        <h3 id="irm-title">{title}</h3>
        <p>
          {plural(imported)} added{failed.length > 0 && `, ${failed.length} failed`}.
        </p>

        {failed.length > 0 && (
          <ul className="irm-fails">
            {failed.map((item, i) => (
              <li key={i}><strong>{item.name}</strong>{item.message}</li>
            ))}
          </ul>
        )}

        <div className="irm-actions">
          <button type="button" className="adm-btn" onClick={onClose} autoFocus>
            {failed.length ? "Close" : "Import more"}
          </button>
          {imported > 0 && (
            <button type="button" className="adm-btn adm-btn-primary" onClick={onViewProducts}>
              View products
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function normaliseImportProduct(product) {
  const homepage = product.homepage || {};
  const classification = product.classification || {};
  const pricing = product.pricing || {};
  const policy = product.return_policy || {};
  const inventory = product.inventory || {};
  return {
    name: String(product.name || "").trim(),
    category: String(product.category || "").trim(),
    brand: String(product.brand || "").trim(),
    model: String(product.model || "").trim(),
    sku: String(product.sku || "").trim(),
    hsn_code: String(pricing.hsn_code ?? product.hsn_code ?? "").trim(),
    gst_rate: pricing.gst_rate ?? product.gst_rate ?? "",
    price_includes_gst: String(pricing.price_includes_gst ?? product.price_includes_gst ?? 1),
    is_new_arrival: String(homepage.is_new_arrival ?? product.is_new_arrival ?? 0),
    is_best_offer: String(homepage.is_best_offer ?? product.is_best_offer ?? 0),
    technology: String(classification.technology || product.technology || ""),
    printer_type: String(classification.printer_type || product.printer_type || ""),
    paper_format: String(classification.paper_format || product.paper_format || ""),
    function_type: String(classification.function_type || product.function_type || ""),
    mrp: pricing.mrp ?? product.mrp ?? "",
    price: pricing.price ?? product.price ?? "",
    delivery_charge: pricing.delivery_charge ?? product.delivery_charge ?? 0,
    payment_availability: String(pricing.payment_availability ?? product.payment_availability ?? "both"),
    refund_enabled: String(policy.refund_enabled ?? product.refund_enabled ?? 1),
    refund_days: String(policy.refund_days ?? product.refund_days ?? 7),
    replacement_enabled: String(policy.replacement_enabled ?? product.replacement_enabled ?? 0),
    replacement_days: String(policy.replacement_days ?? product.replacement_days ?? 7),
    stock_quantity: inventory.stock_quantity ?? product.stock_quantity ?? 0,
    warranty: String(inventory.warranty ?? product.warranty ?? ""),
    description: String(product.description || ""),
    specifications: Array.isArray(product.specifications)
      ? product.specifications
      : (product.specifications?.sections || []),
    images: Array.isArray(product.images)
      ? product.images.map((item) => String(item || "").trim()).filter(Boolean)
      : (product.image ? [String(product.image).trim()] : [])
  };
}

export default function AdminDashboard() {
  const { can } = useAdminPermissions();
  const canCreateProduct = can("products", "create");
  const canEditProduct = can("products", "edit");
  const canDeleteProduct = can("products", "delete");
  const navigate = useNavigate();
  const location = useLocation();
  const isAddPage = location.pathname === "/admin/products/add";
  const isProductsPage = location.pathname === "/admin/products";
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [specSections, setSpecSections] = useState([{ title: "General", fields: [{ label: "", type: "text", value: "" }] }]);
  const [editingId, setEditingId] = useState(null);
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [existingGallery, setExistingGallery] = useState([]);
  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(true);
  const [busyProductId, setBusyProductId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [importResult, setImportResult] = useState(null);

  // JSON bulk-import state
  const [addMode, setAddMode] = useState("manual");
  const [jsonText, setJsonText] = useState(JSON.stringify(PRODUCT_JSON_TEMPLATE, null, 2));
  const [jsonProducts, setJsonProducts] = useState([]);
  const [jsonImages, setJsonImages] = useState([]);
  const [jsonErrors, setJsonErrors] = useState([]);
  const [jsonStatus, setJsonStatus] = useState([]);
  const [jsonBusy, setJsonBusy] = useState(false);


  async function loadProducts() {
    try {
      setListLoading(true);
      const data = await apiRequest("/admin/products");
      setProducts(data.products || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setListLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);





  useEffect(() => {
    return () => previews.forEach((url) => {
      if (url.startsWith("blob:")) URL.revokeObjectURL(url);
    });
  }, [previews]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  }


  function updateSpecSection(sectionIndex, changes) {
    setSpecSections((current) => current.map((section, index) =>
      index === sectionIndex ? { ...section, ...changes } : section
    ));
  }

  function updateSpecField(sectionIndex, fieldIndex, key, value) {
    setSpecSections((current) => current.map((section, index) => {
      if (index !== sectionIndex) return section;
      return {
        ...section,
        fields: section.fields.map((field, rowIndex) =>
          rowIndex === fieldIndex ? { ...field, [key]: value } : field
        ),
      };
    }));
  }

  function addSpecSection() {
    setSpecSections((current) => [
      ...current,
      { title: `Section ${current.length + 1}`, fields: [{ label: "", type: "text", value: "" }] },
    ]);
  }

  function removeSpecSection(sectionIndex) {
    setSpecSections((current) => current.filter((_, index) => index !== sectionIndex));
  }

  function addSpecField(sectionIndex) {
    setSpecSections((current) => current.map((section, index) =>
      index === sectionIndex
        ? { ...section, fields: [...section.fields, { label: "", type: "text", value: "" }] }
        : section
    ));
  }

  function removeSpecField(sectionIndex, fieldIndex) {
    setSpecSections((current) => current.map((section, index) => {
      if (index !== sectionIndex) return section;
      const fields = section.fields.filter((_, rowIndex) => rowIndex !== fieldIndex);
      return { ...section, fields: fields.length ? fields : [{ label: "", type: "text", value: "" }] };
    }));
  }

  function handleImages(e) {
    const files = Array.from(e.target.files || []);
    if (files.length + existingGallery.length > 4) {
      setError(`This product can have only 4 images. ${Math.max(0, 4 - existingGallery.length)} slot(s) remain.`);

      e.target.value = "";
      return;
    }
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    for (const file of files) {
      if (!allowed.includes(file.type)) {
        setError("Only JPG, PNG and WebP images are allowed.");
        e.target.value = "";
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setError("Each image must be smaller than 2 MB.");
        e.target.value = "";
        return;
      }
    }
    setImages(files);
    setPreviews(files.map((file) => URL.createObjectURL(file)));
    setError("");
  }

  function resetForm() {
    setEditingId(null);
    setForm(initialForm);
    setSpecSections([{ title: "General", fields: [{ label: "", type: "text", value: "" }] }]);
    setImages([]);
    setPreviews([]);
    setExistingGallery([]);
    setAddMode("manual");
    const imageInput = document.getElementById("product-images");
    if (imageInput) imageInput.value = "";
  }

  function editProduct(product) {
    navigate("/admin/products/add");
    setEditingId(product.id);
    setForm({
      name: product.name || "",
      category: product.category || "",
      brand: KNOWN_BRANDS.includes(product.brand) ? product.brand : (product.brand ? "Other" : ""),
      brand_custom: product.brand && !KNOWN_BRANDS.includes(product.brand) ? product.brand : "",
      model: product.model || "",
      technology: getSpecValue(product, "Technology") || "",
      printer_type: getSpecValue(product, "Printer Type") || "",
      paper_format: getSpecValue(product, "Paper Format") || "",
      function_type: getSpecValue(product, "Function") || "",
      sku: product.sku || "",
      hsn_code: product.hsn_code || "",
      gst_rate: product.gst_rate ?? "",
      price_includes_gst: String(product.price_includes_gst ?? 1),
      mrp: product.mrp ?? "",
      price: product.price ?? "",
      delivery_charge: product.delivery_charge ?? "0",
      payment_availability: product.payment_availability || "both",
      refund_enabled: String(product.refund_enabled ?? 1),
      replacement_enabled: String(product.replacement_enabled ?? 0),
      refund_days: String(product.refund_days ?? 7),
      replacement_days: String(product.replacement_days ?? 7),
      stock_quantity: product.stock_quantity ?? "0",
      warranty: product.warranty || "",
      description: product.description || "",
      specifications: JSON.stringify(
        product.specifications?.sections || [],
        null,
        2
      ),
      is_new_arrival: Number(product.is_new_arrival) ? "1" : "0",
      is_best_offer: Number(product.is_best_offer) ? "1" : "0"
    });
    setSpecSections(readSpecificationSections(product.specifications));
    setImages([]);
    setPreviews([]);
    setExistingGallery([]);
    apiRequest(`/admin/products/${product.id}/images`)
      .then((data) => setExistingGallery(data.images || []))
      .catch(() => setExistingGallery([]));
    setError("");
    setSuccess("");
    document.getElementById("product-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const price = Number(form.price);
    const mrp = form.mrp === "" ? null : Number(form.mrp);
    const delivery = Number(form.delivery_charge);
    const gstRate = form.gst_rate === "" ? null : Number(form.gst_rate);
    const stock = Number(form.stock_quantity);

    // Manual creation requires 1-4 images. Editing may add images later,
    // and JSON bulk import has its own image-optional flow.
    if (!editingId && images.length < 1) {
      setError("Please upload at least one product image.");
      return;
    }
    if (images.length + (editingId ? existingGallery.length : 0) > 4) {
      setError("A product can have a maximum of 4 images.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setError("Enter a valid selling price.");
      return;
    }
    if (mrp !== null && (!Number.isFinite(mrp) || mrp < 0)) {
      setError("Enter a valid MRP.");
      return;
    }
    if (mrp !== null && mrp < price) {
      setError("MRP should be equal to or greater than the selling price.");
      return;
    }
    if (!Number.isFinite(delivery) || delivery < 0) {
      setError("Enter a valid delivery charge.");
      return;
    }
    if (gstRate !== null && (!Number.isFinite(gstRate) || gstRate < 0 || gstRate > 28)) {
      setError("GST rate must be between 0 and 40.");
      return;
    }
    if (!Number.isInteger(stock) || stock < 0) {
      setError("Stock quantity must be a non-negative whole number.");
      return;
    }

    const parsedSpecifications = specSections
      .map((section) => ({
        title: String(section.title || "").trim(),
        fields: (section.fields || [])
          .map((field) => ({
            label: String(field.label || "").trim(),
            type: "text",
            value: String(field.value || "").trim(),
          }))
          .filter((field) => field.label && field.value),
      }))
      .filter((section) => section.title && section.fields.length);

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const selectedBrand = form.brand === "Other" ? form.brand_custom.trim() : form.brand;
      if (form.brand === "Other" && !selectedBrand) {
        setError("Please enter the brand name.");
        return;
      }

      const classificationFields = [
        ["Technology", form.technology],
        ["Printer Type", form.printer_type],
        ["Paper Format", form.paper_format],
        ["Function", form.function_type],
      ].filter(([, value]) => value);

      const cleanedSpecifications = parsedSpecifications
        .map((section) => ({
          ...section,
          fields: (section.fields || []).filter(
            (field) => !["technology", "printer type", "paper format", "function"].includes(
              String(field.label || "").toLowerCase()
            )
          ),
        }))
        .filter((section) => section.fields.length);

      if (classificationFields.length) {
        cleanedSpecifications.unshift({
          title: "Product Classification",
          fields: classificationFields.map(([label, value]) => ({
            label,
            type: "text",
            value,
          })),
        });
      }

      // Prevent accidentally overwriting product specifications with an empty array.
      if (!cleanedSpecifications.length) {
        setError("Please add at least one technical specification before saving.");
        return;
      }

      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key !== "brand_custom" && key !== "technology" &&
            key !== "printer_type" && key !== "paper_format" &&
            key !== "function_type") formData.append(key, value);
      });
      formData.set("brand", selectedBrand);
      formData.set("delivery_charge", String(delivery));
      formData.set("specifications", JSON.stringify(cleanedSpecifications));
      if (editingId) {
        await apiRequest(`/products/${editingId}`, {
          method: "PUT",
          body: formData
        });
        if (images.length) {
          const imageFormData = new FormData();
          images.forEach((file) => imageFormData.append("images", file));
          await apiRequest(`/products/${editingId}/images`, {
            method: "POST",
            body: imageFormData
          });
        }
      } else {
        images.forEach((file) => formData.append("images", file));
        await apiRequest("/products", {
          method: "POST",
          body: formData
        });
      }

      setSuccess(editingId ? "Product updated successfully!" : "Product added successfully!");
      resetForm();
      await loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function togglePublish(product) {
    // API/database drivers may return this flag as 0/1 or "0"/"1".
    const currentlyPublished = Number(product.is_published) === 1;
    const nextStatus = currentlyPublished ? 0 : 1;
    const action = nextStatus ? "publish" : "unpublish";

    if (!window.confirm(`Are you sure you want to ${action} "${product.name}"?`)) {
      return;
    }

    try {
      setBusyProductId(product.id);
      setError("");
      setSuccess("");

      await apiRequest(`/products/${product.id}/publish`, {
        method: "PATCH",
        body: JSON.stringify({ is_published: nextStatus })
      });

      setSuccess(nextStatus
        ? "Product published successfully."
        : "Product unpublished successfully.");
      await loadProducts();
    } catch (err) {
      const missingFields = Array.isArray(err?.data?.missingFields)
        ? err.data.missingFields
        : [];

      // The server returns the exact fields that block publication.
      const detail = missingFields.length
        ? `${err.message}\nMissing or incomplete: ${missingFields.join(", ")}. Open Edit for this product, complete these fields, save, and try again.`
        : err.message || "Unable to update product visibility.";

      setError(detail);
      console.error(`Unable to ${action} product ${product.id}:`, {
        status: err?.status,
        response: err?.data
      });
    } finally {
      setBusyProductId(null);
    }
  }

  async function deleteProduct(product) {
    if (!window.confirm(`Permanently delete "${product.name}"? This cannot be undone.`)) {
      return;
    }

    try {
      setBusyProductId(product.id);
      await apiRequest(`/products/${product.id}`, { method: "DELETE" });
      if (String(editingId) === String(product.id)) resetForm();
      setSuccess("Product deleted successfully.");
      await loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyProductId(null);
    }
  }

  async function logout() {
    try {
      await apiRequest("/admin/logout", { method: "POST" });
    } finally {
      localStorage.removeItem("admin_session_active");
      localStorage.removeItem("admin_token");
      navigate("/admin/login");
    }
  }


  function parseProductJson() {
    setJsonErrors([]);
    setJsonStatus([]);
    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (err) {
      setJsonProducts([]);
      setJsonErrors([`Invalid JSON: ${err.message}`]);
      return;
    }

    const rows = Array.isArray(parsed) ? parsed : parsed.products;
    if (!Array.isArray(rows) || rows.length === 0) {
      setJsonProducts([]);
      setJsonErrors(['JSON must contain a non-empty "products" array, or be an array of products.']);
      return;
    }

    const knownSkus = new Set(products.map((p) => String(p.sku || "").trim().toLowerCase()).filter(Boolean));
    const batchSkus = new Set();
    const errors = [];
    const prepared = rows.map((raw, index) => {
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
        errors.push(`Product ${index + 1}: each product must be a JSON object.`);
        return null;
      }
      const p = normaliseImportProduct(raw);
      const rowErrors = [];
      if (p.images.length > 4) rowErrors.push("maximum 4 images are allowed");
      if (!p.name) rowErrors.push("name is required");
      if (!p.category) rowErrors.push("category is required");
      if (!p.brand) rowErrors.push("brand is required");
      if (!Number.isFinite(Number(p.price)) || Number(p.price) <= 0) rowErrors.push("valid pricing.price is required");
      if (p.mrp !== "" && (!Number.isFinite(Number(p.mrp)) || Number(p.mrp) < Number(p.price))) rowErrors.push("MRP must be >= selling price");
      if (!Number.isInteger(Number(p.stock_quantity)) || Number(p.stock_quantity) < 0) rowErrors.push("inventory.stock_quantity must be a non-negative integer");
      if (!Array.isArray(p.specifications) || !p.specifications.some((s) =>
        s && String(s.title || "").trim() &&
        Array.isArray(s.fields) && s.fields.some((f) => String(f.label || "").trim() && String(f.value ?? "").trim())
      )) rowErrors.push("at least one specification section with a label and value is required");
      if (p.sku) {
        const sku = p.sku.toLowerCase();
        if (knownSkus.has(sku)) rowErrors.push(`SKU "${p.sku}" already exists`);
        if (batchSkus.has(sku)) rowErrors.push(`SKU "${p.sku}" is duplicated in this JSON`);
        batchSkus.add(sku);
      }
      if (rowErrors.length) errors.push(`Product ${index + 1} (${p.name || "unnamed"}): ${rowErrors.join("; ")}`);
      return { ...p, _index: index, _errors: rowErrors };
    });

    setJsonProducts(prepared.filter(Boolean));
    setJsonErrors(errors);
    if (!errors.length) {
      setJsonStatus(prepared.map((p) => ({
        name: p.name, sku: p.sku, status: "Ready", message: `₹${Number(p.price).toLocaleString("en-IN")} · ${p.category}`
      })));
    } else {
      setJsonStatus(prepared.filter(Boolean).map((p) => ({
        name: p.name || `Product ${p._index + 1}`,
        sku: p.sku,
        status: p._errors.length ? "Needs correction" : "Ready",
        message: p._errors.join("; ") || `₹${Number(p.price).toLocaleString("en-IN")}`
      })));
    }
  }

  function downloadJsonTemplate() {
    const blob = new Blob([JSON.stringify(PRODUCT_JSON_TEMPLATE, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "vib-ecom-products-template.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function handleJsonFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setJsonText(String(reader.result || ""));
      setJsonProducts([]);
      setJsonErrors([]);
      setJsonStatus([]);
    };
    reader.onerror = () => setJsonErrors(["Could not read the selected JSON file."]);
    reader.readAsText(file);
    event.target.value = "";
  }

  function handleJsonImages(event) {
    setJsonImages(Array.from(event.target.files || []));
  }

  async function importJsonProducts() {
    if (!jsonProducts.length || jsonErrors.length) {
      setJsonErrors((current) => current.length ? current : ["Validate the JSON before importing."]);
      return;
    }
    const imageMap = new Map(jsonImages.map((file) => [file.name.toLowerCase(), file]));
    const missingImages = jsonProducts.flatMap((p) =>
      p.images.filter((filename) => !imageMap.has(filename.toLowerCase()))
        .map((filename) => `${p.name}: image file "${filename}" was not selected.`)
    );
    if (missingImages.length) {
      setJsonErrors(missingImages);
      return;
    }

    setJsonBusy(true);
    setImportResult(null);
    setJsonStatus([]);
    setJsonErrors([]);
    const results = [];
    for (const p of jsonProducts) {
      try {
        const formData = new FormData();
        const values = {
          name: p.name,
          category: p.category,
          brand: p.brand,
          model: p.model,
          sku: p.sku,
          hsn_code: p.hsn_code || "",
          gst_rate: p.gst_rate === "" || p.gst_rate == null ? "" : String(p.gst_rate),
          price_includes_gst: p.price_includes_gst || "1",
          mrp: p.mrp === "" ? "" : String(p.mrp),
          price: String(p.price),
          delivery_charge: String(p.delivery_charge),
          payment_availability: p.payment_availability || "both",
          refund_enabled: p.refund_enabled,
          replacement_enabled: p.replacement_enabled,
          refund_days: p.refund_days,
          replacement_days: p.replacement_days,
          stock_quantity: String(p.stock_quantity),
          warranty: p.warranty,
          description: p.description,
          is_new_arrival: p.is_new_arrival === "true" ? "1" : p.is_new_arrival,
          is_best_offer: p.is_best_offer === "true" ? "1" : p.is_best_offer
        };
        Object.entries(values).forEach(([key, value]) => formData.append(key, value));

        const classification = [
          ["Technology", p.technology],
          ["Printer Type", p.printer_type],
          ["Paper Format", p.paper_format],
          ["Function", p.function_type]
        ].filter(([, value]) => value);

        const sections = p.specifications.map((section) => ({
          title: String(section.title || "").trim(),
          fields: (section.fields || [])
            .map((field) => ({
              label: String(field.label || "").trim(),
              type: "text",
              value: String(field.value ?? "").trim()
            }))
            .filter((field) => field.label && field.value)
        })).filter((section) => section.title && section.fields.length);

        if (classification.length) {
          sections.unshift({
            title: "Product Classification",
            fields: classification.map(([label, value]) => ({ label, type: "text", value }))
          });
        }
        formData.set("specifications", JSON.stringify(sections));
        // Bulk JSON import is allowed to create drafts without images.
        formData.set("import_mode", "json_bulk");
        p.images.forEach((filename) => {
          const file = imageMap.get(filename.toLowerCase());
          if (file) formData.append("images", file);
        });

        await apiRequest("/products", { method: "POST", body: formData });
        results.push({ name: p.name, sku: p.sku, status: "Imported", message: "Product saved successfully." });
      } catch (err) {
        results.push({ name: p.name, sku: p.sku, status: "Failed", message: err.message || "Import failed." });
      }
      setJsonStatus([...results, ...jsonProducts.slice(results.length).map((pending) => ({
        name: pending.name, sku: pending.sku, status: "Pending", message: "Waiting to import"
      }))]);
    }

    const imported = results.filter((r) => r.status === "Imported").length;
    const failed = results.length - imported;
    setJsonStatus(results);
    setSuccess(`JSON import completed: ${imported} imported, ${failed} failed.`);
    // Keep only failed rows queued, so importing again does not create duplicates
    setJsonProducts(jsonProducts.filter((_, i) => results[i].status === "Failed"));
    setImportResult({ imported, failed: results.filter((r) => r.status === "Failed") });
    await loadProducts();
    setJsonBusy(false);
  }

  function formatPrice(value) {
    return Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2
    });
  }

  const publishedCount = products.filter((p) => Number(p.is_published) === 1).length;

  /* ---------- UI-only: search / filter / sort / pagination for the product list ---------- */
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  const stockOf = (p) => Number(p.stock_quantity ?? 0);
  const lowCount = products.filter((p) => stockOf(p) > 0 && stockOf(p) <= 5).length;
  const outCount = products.filter((p) => stockOf(p) <= 0).length;

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category).filter(Boolean))].sort(),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (needle) {
        const text = [p.name, p.brand, p.model, p.sku, p.category].join(" ").toLowerCase();
        if (!text.includes(needle)) return false;
      }
      if (categoryFilter && p.category !== categoryFilter) return false;
      if (statusFilter === "published" && Number(p.is_published) !== 1) return false;
      if (statusFilter === "unpublished" && Number(p.is_published) === 1) return false;
      if (statusFilter === "low" && !(stockOf(p) > 0 && stockOf(p) <= 5)) return false;
      if (statusFilter === "out" && stockOf(p) > 0) return false;
      return true;
    });

    const sorters = {
      name: (a, b) => String(a.name || "").localeCompare(String(b.name || "")),
      price_asc: (a, b) => Number(a.price || 0) - Number(b.price || 0),
      price_desc: (a, b) => Number(b.price || 0) - Number(a.price || 0),
      stock_asc: (a, b) => stockOf(a) - stockOf(b)
    };
    return sorters[sortBy] ? [...list].sort(sorters[sortBy]) : list;
  }, [products, query, statusFilter, categoryFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * pageSize;
  const visibleProducts = filteredProducts.slice(pageStart, pageStart + pageSize);
  const filtersActive = Boolean(query.trim() || categoryFilter || statusFilter !== "all");

  function clearFilters() {
    setQuery("");
    setCategoryFilter("");
    setStatusFilter("all");
    setSortBy("default");
    setPage(1);
  }

  return (
    <div className="adm">
      <style>{css}</style>
      <Navbar admin />

      <main className="adm-wrap">
        <header className="adm-banner">
          <div>
            <span className="adm-eyebrow">STORE MANAGEMENT</span>
            <h1>{isAddPage ? (editingId ? "Edit Product" : "Add Product") : "All Products"}</h1>
            <p>{isAddPage ? "Add or update product information." : "Manage your product catalogue, stock and storefront visibility."}</p>
          </div>
          <div className="adm-banner-actions">
            {isAddPage ? (
              <button type="button" className="adm-btn adm-btn-light" onClick={() => navigate("/admin/products")}>
                <ArrowLeft size={17} /> All products
              </button>
            ) : canCreateProduct ? (
              <button type="button" className="adm-btn adm-btn-light" onClick={() => navigate("/admin/products/add")}>
                <Plus size={17} /> Add product
              </button>
            ) : null}
            <button className="adm-btn adm-btn-ghost" onClick={logout}>
              <LogOut size={17} /> Logout
            </button>
          </div>
        </header>

        <div className="adm-stats">
          <div className="adm-stat">
            <div className="adm-stat-icon"><Package size={26} /></div>
            <div><span>Total Products</span><h2>{products.length}</h2></div>
          </div>
          <div className="adm-stat">
            <div className="adm-stat-icon"><Eye size={26} /></div>
            <div><span>Published</span><h2>{publishedCount}</h2></div>
          </div>
          <div className="adm-stat">
            <div className="adm-stat-icon"><EyeOff size={26} /></div>
            <div><span>Unpublished</span><h2>{products.length - publishedCount}</h2></div>
          </div>
          <div className="adm-stat">
            <div className="adm-stat-icon"><AlertTriangle size={26} /></div>
            <div><span>Low / out of stock</span><h2>{lowCount + outCount}</h2></div>
          </div>
        </div>

        {/* Messages for the products list page (the form shows its own in the save card) */}
        {!isAddPage && error && <p className="adm-alert error">{error}</p>}
        {!isAddPage && success && <p className="adm-alert success">{success}</p>}

        {isAddPage && !(editingId ? canEditProduct : canCreateProduct) && (
          <div className="adm-alert error">You do not have permission to {editingId ? "edit" : "create"} products.</div>
        )}

        {isAddPage && (editingId ? canEditProduct : canCreateProduct) && (
          <section id="product-form">
            <div className="adm-pagehead">
              {editingId ? <Pencil size={22} /> : <Plus size={22} />}
              <div>
                <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>
                <p>Fill in the product details. Images are optional while saving a Draft; add at least one before publishing.</p>
              </div>
            </div>

            <div className="adm-import-tabs">
              <button type="button" className={`adm-import-tab ${addMode === "manual" ? "active" : ""}`} onClick={() => setAddMode("manual")}>
                <Plus size={17} /> Manual Product Entry
              </button>
              <button type="button" className={`adm-import-tab ${addMode === "json" ? "active" : ""}`} onClick={() => setAddMode("json")}>
                <FileJson size={17} /> JSON Bulk Import
              </button>
            </div>

            {addMode === "manual" ? (
            <form className="adm-form" onSubmit={handleSubmit}>
              <div className="adm-main">
                <div className="adm-sec">
                  <div className="adm-sec-head">
                    <div>
                      <h3>Basic Information</h3>
                      <p className="adm-sec-sub">Name, category, brand and identifiers.</p>
                    </div>
                  </div>
                  <div className="adm-grid">
                    <div className="fld full">
                      <label>Product Name *</label>
                      <input name="name" value={form.name} onChange={handleChange}
                        placeholder="e.g. Colour A3 Multifunction Laser Printer" required />
                    </div>

                    <div className="fld">
                      <label>Category *</label>
                      <select name="category" value={form.category} onChange={handleChange} required>
                        <option value="">Select category</option>
                        <option value="Printers">Printers</option>
                        <option value="Toner Cartridges">Toner Cartridges</option>
                        <option value="Ink Cartridges">Ink Cartridges</option>
                        <option value="Drum Units">Drum Units</option>
                        <option value="Printer Parts">Printer Parts</option>
                        <option value="Printer Accessories">Printer Accessories</option>
                        <option value="Labels & Ribbons">Labels &amp; Ribbons</option>
                      </select>
                    </div>

                    <div className="fld">
                      <label>Brand *</label>
                      <select name="brand" value={form.brand} onChange={handleChange} required>
                        <option value="">Select brand</option>
                        {KNOWN_BRANDS.map((brand) => (
                          <option key={brand} value={brand}>{brand}</option>
                        ))}
                        <option value="Other">Other / Custom brand</option>
                      </select>
                    </div>

                    {form.brand === "Other" && (
                      <div className="fld full">
                        <label>Custom Brand Name *</label>
                        <input name="brand_custom" value={form.brand_custom}
                          onChange={handleChange} placeholder="Enter brand name" required />
                      </div>
                    )}

                    <div className="fld">
                      <label>Model Number</label>
                      <input name="model" value={form.model} onChange={handleChange}
                        placeholder="Enter model number" />
                    </div>

                    <div className="fld">
                      <label>SKU / Product Code</label>
                      <input name="sku" value={form.sku} onChange={handleChange}
                        placeholder="Enter product SKU" />
                    </div>
                  </div>
                </div>

                <div className="adm-sec">
                  <div className="adm-sec-head">
                    <div>
                      <h3>Home Page Highlights</h3>
                      <p className="adm-sec-sub">Tick where this product should be featured. It stays in its normal category too.</p>
                    </div>
                  </div>
                  <div className="adm-grid">
                    {[
                      ["is_new_arrival", "New Arrival", "Shows under New arrivals"],
                      ["is_best_offer", "Best Offer", "Shows under Best offers"],
                    ].map(([name, label, hint]) => (
                      <label className="adm-check" key={name}>
                        <input
                          type="checkbox"
                          checked={form[name] === "1"}
                          onChange={(event) =>
                            setForm((current) => ({ ...current, [name]: event.target.checked ? "1" : "0" }))
                          }
                        />
                        <span>
                          <strong>{label}</strong>
                          <small>{hint}</small>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="adm-sec">
                  <div className="adm-sec-head">
                    <div>
                      <h3>Product Filters &amp; Classification</h3>
                      <p className="adm-sec-sub">These selections power the filters shown on the customer product listing page.</p>
                    </div>
                  </div>
                  <div className="adm-grid">
                    <div className="fld">
                      <label>Printing Technology</label>
                      <select name="technology" value={form.technology} onChange={handleChange}>
                        <option value="">Select technology</option>
                        <option value="Laser">Laser</option>
                        <option value="Inkjet">Inkjet</option>
                        <option value="Barcode">Barcode</option>
                      </select>
                    </div>

                    <div className="fld">
                      <label>Printer Type</label>
                      <select name="printer_type" value={form.printer_type} onChange={handleChange}>
                        <option value="">Select printer type</option>
                        <option value="Colour">Colour</option>
                        <option value="Mono">Mono / Monochrome</option>
                      </select>
                    </div>

                    <div className="fld">
                      <label>Paper / Media Format</label>
                      <select name="paper_format" value={form.paper_format} onChange={handleChange}>
                        <option value="">Select format</option>
                        <option value="A3">A3</option>
                        <option value="A4">A4</option>
                        <option value="A3 / A4">A3 / A4</option>
                      </select>
                    </div>

                    <div className="fld">
                      <label>Function</label>
                      <select name="function_type" value={form.function_type} onChange={handleChange}>
                        <option value="">Select function</option>
                        <option value="Single Function">Single Function</option>
                        <option value="Multifunction">Multifunction</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="adm-sec">
                  <div className="adm-sec-head">
                    <div>
                      <h3>Pricing Information</h3>
                      <p className="adm-sec-sub">MRP, selling price and delivery charge.</p>
                    </div>
                  </div>
                  <div className="adm-grid three">
                    <div className="fld">
                      <label>MRP (₹)</label>
                      <input type="number" name="mrp" min="0" step="0.01"
                        value={form.mrp} onChange={handleChange} placeholder="Maximum retail price" />
                    </div>

                    <div className="fld">
                      <label>Selling Price (₹) *</label>
                      <input type="number" name="price" min="0.01" step="0.01"
                        value={form.price} onChange={handleChange} placeholder="Selling price" required />
                    </div>

                    <div className="fld">
                      <label>Delivery Charge / Unit (₹)</label>
                      <input type="number" name="delivery_charge" min="0" step="0.01"
                        value={form.delivery_charge} onChange={handleChange} required />
                    </div>
                    <div className="fld">
                      <label>HSN Code</label>
                      <input name="hsn_code" value={form.hsn_code} onChange={handleChange}
                        placeholder="Enter accountant-verified HSN" />
                    </div>
                    <div className="fld">
                      <label>GST Rate (%)</label>
                      <input type="number" name="gst_rate" min="0" max="40" step="0.01"
                        value={form.gst_rate} onChange={handleChange} placeholder="Accountant-verified rate" />
                    </div>
                    <div className="fld">
                      <label>Product Price Includes GST?</label>
                      <select name="price_includes_gst" value={form.price_includes_gst} onChange={handleChange}>
                        <option value="1">Yes — inclusive</option>
                        <option value="0">No — exclusive</option>
                      </select>
                    </div>
                  </div>
                  <p className="adm-hint">
                    Enter HSN and GST rate only after accounting verification. Product selling prices are GST-inclusive by default.
                    Delivery charge is multiplied by the ordered quantity; its tax treatment is configured separately.
                  </p>
                </div>

                <div className="adm-sec">
                  <div className="adm-sec-head">
                    <div>
                      <h3>Payment Availability</h3>
                      <p className="adm-sec-sub">Choose which payment methods customers can use for this product.</p>
                    </div>
                  </div>
                  <div className="adm-grid">
                    <div className="fld">
                      <label>Allowed Payment Method</label>
                      <select name="payment_availability" value={form.payment_availability} onChange={handleChange}>
                        <option value="both">Both COD and Online Payment</option>
                        <option value="cod">Cash on Delivery Only</option>
                        <option value="online">Online Payment Only</option>
                      </select>
                      <small>Default: Both payment methods.</small>
                    </div>
                  </div>
                </div>

                <div className="adm-sec">
                  <div className="adm-sec-head">
                    <div>
                      <h3>Return &amp; Replacement Policy</h3>
                      <p className="adm-sec-sub">Configure refund and replacement windows.</p>
                    </div>
                  </div>
                  <div className="adm-grid">
                    <div className="fld">
                      <label>Refund Available</label>
                      <select name="refund_enabled" value={form.refund_enabled} onChange={handleChange}>
                        <option value="1">Yes</option>
                        <option value="0">No</option>
                      </select>
                    </div>
                    <div className="fld">
                      <label>Refund Period (Days)</label>
                      <input type="number" name="refund_days" min="0" max="365" step="1"
                        value={form.refund_days} onChange={handleChange} />
                    </div>
                    <div className="fld">
                      <label>Replacement Available</label>
                      <select name="replacement_enabled" value={form.replacement_enabled} onChange={handleChange}>
                        <option value="1">Yes</option>
                        <option value="0">No</option>
                      </select>
                    </div>
                    <div className="fld">
                      <label>Replacement Period (Days)</label>
                      <input type="number" name="replacement_days" min="0" max="365" step="1"
                        value={form.replacement_days} onChange={handleChange} />
                    </div>
                  </div>
                  <p className="adm-hint">
                    Set each option independently. A period of 0 days disables that option's time window.
                  </p>
                </div>

                <div className="adm-sec">
                  <div className="adm-sec-head">
                    <div>
                      <h3>Inventory Information</h3>
                      <p className="adm-sec-sub">Stock on hand and warranty details.</p>
                    </div>
                  </div>
                  <div className="adm-grid">
                    <div className="fld">
                      <label>Available Stock Quantity *</label>
                      <input type="number" name="stock_quantity" min="0" step="1"
                        value={form.stock_quantity} onChange={handleChange} required />
                    </div>

                    <div className="fld">
                      <label>Warranty</label>
                      <input name="warranty" value={form.warranty} onChange={handleChange}
                        placeholder="e.g. 1 Year Onsite Warranty" />
                    </div>
                  </div>
                </div>

                <div className="adm-sec">
                  <div className="adm-sec-head">
                    <div>
                      <h3>Product Details</h3>
                      <p className="adm-sec-sub">Description and technical specifications. Empty rows are ignored when saving.</p>
                    </div>
                  </div>
                  <div className="adm-grid">
                    <div className="fld full">
                      <label>Description</label>
                      <textarea name="description" value={form.description} onChange={handleChange}
                        placeholder="Enter complete product description" rows="5" />
                    </div>

                    <div className="fld full">
                      <label>Technical Specifications</label>
                      <small>Create groups such as General, Print, Connectivity or Paper Handling.</small>

                      <div className="adm-spec-list">
                        {specSections.map((section, sectionIndex) => (
                          <div className="adm-spec-section" key={`spec-section-${sectionIndex}`}>
                            <div className="adm-spec-head">
                              <input
                                value={section.title}
                                onChange={(event) => updateSpecSection(sectionIndex, { title: event.target.value })}
                                placeholder="Section name (e.g. General)"
                                aria-label={`Section ${sectionIndex + 1} name`}
                              />
                              <button
                                type="button"
                                className="adm-btn adm-btn-danger"
                                onClick={() => removeSpecSection(sectionIndex)}
                                disabled={specSections.length === 1}
                                title="Remove section"
                              >
                                <Trash2 size={15} /> Remove
                              </button>
                            </div>

                            {section.fields.map((field, fieldIndex) => (
                              <div className="adm-spec-row" key={`spec-${sectionIndex}-${fieldIndex}`}>
                                <input
                                  value={field.label}
                                  onChange={(event) => updateSpecField(sectionIndex, fieldIndex, "label", event.target.value)}
                                  placeholder="Specification (e.g. Print Speed)"
                                  aria-label="Specification name"
                                />
                                <input
                                  value={field.value}
                                  onChange={(event) => updateSpecField(sectionIndex, fieldIndex, "value", event.target.value)}
                                  placeholder="Value (e.g. 50 ppm)"
                                  aria-label="Specification value"
                                />
                                <button
                                  type="button"
                                  className="adm-btn adm-btn-danger adm-btn-icon"
                                  onClick={() => removeSpecField(sectionIndex, fieldIndex)}
                                  title="Remove specification"
                                  aria-label="Remove specification"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            ))}

                            <div className="adm-spec-actions">
                              <button
                                type="button"
                                className="adm-btn adm-btn-sm"
                                onClick={() => addSpecField(sectionIndex)}
                              >
                                <Plus size={15} /> Add specification
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button type="button" className="adm-btn adm-btn-primary adm-add-section" onClick={addSpecSection}>
                        <Plus size={16} /> Add section
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="adm-aside">
                <div className="adm-sec">
                  <div className="adm-sec-head">
                    <div>
                      <h3>Product Images</h3>
                      <p className="adm-sec-sub">Manual creation: 1 to 4 images · JPG, PNG or WebP · max 2 MB each</p>
                    </div>
                  </div>
                  <label htmlFor="product-images" className="adm-file-drop">
                    <ImagePlus size={28} />
                    <span>
                      <strong>{editingId ? "Add gallery images" : "Select product images"}</strong>
                      <small>{images.length ? `${images.length} image(s) selected` : (editingId ? "Add images now or later · at least 1 required to publish" : "Required: select 1 to 4 images")}</small>
                    </span>
                  </label>
                  <input
                    id="product-images"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handleImages}
                    hidden
                  />
                  {editingId && existingGallery.length > 0 && (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 10, marginTop: 12 }}>
                      {existingGallery.map((item) => (
                        <div key={item.id} style={{ border: "1px solid #ddd", borderRadius: 10, padding: 6 }}>
                          <img
                            src={`${API_URL}/admin/products/${editingId}/images/${item.id}`}
                            alt={`Existing product image ${item.display_order}`}
                            style={{ width: "100%", height: 110, objectFit: "contain" }}
                          />
                          <small>{item.display_order === 1 ? "Existing main image" : `Existing image ${item.display_order}`}</small>
                        </div>
                      ))}
                    </div>
                  )}
                  {previews.length > 0 && (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 10, marginTop: 12 }}>
                      {previews.map((src, index) => (
                        <div key={`${src}-${index}`} style={{ border: "1px solid #ddd", borderRadius: 10, padding: 6 }}>
                          <img src={src} alt={`Selected product ${index + 1}`} style={{ width: "100%", height: 110, objectFit: "contain" }} />
                          <small>{index === 0 ? "Main image" : `Image ${index + 1}`}</small>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="adm-hint">
                    Save without images if needed. Add at least one image before publishing.
                    {editingId ? " New images are added to the existing gallery; existing images are retained." : ""}
                  </p>
                </div>

                <div className="adm-save">
                  {error && <p className="adm-alert error">{error}</p>}
                  {success && <p className="adm-alert success">{success}</p>}

                  <div className="adm-form-actions">
                    <button className="adm-btn adm-btn-primary adm-btn-block" disabled={loading}>
                      {loading ? "Saving..." : editingId ? "Update Product" : "Save Product"}
                    </button>

                    {editingId && (
                      <button type="button" className="adm-btn adm-btn-block" onClick={resetForm}>
                        <X size={17} /> Cancel Editing
                      </button>
                    )}
                  </div>
                  <p className="adm-save-note">Fields marked * are required.</p>
                </div>
              </aside>
            </form>
            ) : (
              <div className="adm-json-layout">
                <div className="adm-main">
                  <div className="adm-sec">
                    <div className="adm-sec-head">
                      <div>
                        <h3>JSON Product Data</h3>
                        <p className="adm-sec-sub">Paste a product array or upload a JSON file. Every product supports all manual-entry sections and nested technical specification groups.</p>
                      </div>
                    </div>
                    <div className="adm-import-actions" style={{ marginTop: 0, marginBottom: 14 }}>
                      <label className="adm-btn adm-btn-sm">
                        <Upload size={15} /> Upload JSON
                        <input type="file" accept=".json,application/json" onChange={handleJsonFile} hidden />
                      </label>
                      <button type="button" className="adm-btn adm-btn-sm" onClick={downloadJsonTemplate}>
                        <Download size={15} /> Download template
                      </button>
                    </div>
                    <textarea
                      className="adm-json-editor"
                      value={jsonText}
                      onChange={(event) => { setJsonText(event.target.value); setJsonProducts([]); setJsonErrors([]); setJsonStatus([]); }}
                      spellCheck="false"
                      aria-label="Product JSON data"
                    />
                    <div className="adm-import-actions">
                      <button type="button" className="adm-btn adm-btn-primary" onClick={parseProductJson}>
                        <CheckCircle2 size={16} /> Validate &amp; Preview
                      </button>
                      <button type="button" className="adm-btn" onClick={() => { setJsonText(JSON.stringify(PRODUCT_JSON_TEMPLATE, null, 2)); setJsonProducts([]); setJsonErrors([]); setJsonStatus([]); }}>
                        Reset example
                      </button>
                    </div>
                  </div>

                  <div className="adm-sec">
                    <div className="adm-sec-head">
                      <div>
                        <h3>Product Images</h3>
                        <p className="adm-sec-sub">Images are optional. If JSON contains an "images" array, select matching filenames here. Up to 4 images per product.</p>
                      </div>
                    </div>
                    <label className="adm-file-drop">
                      <ImagePlus size={28} />
                      <span><strong>Select product images</strong><small>{jsonImages.length ? `${jsonImages.length} image file(s) selected` : "Choose multiple JPG, PNG or WebP files (optional)"}</small></span>
                      <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={handleJsonImages} hidden />
                    </label>
                    {jsonImages.length > 0 && <p className="adm-hint">{jsonImages.map((f) => f.name).join(" · ")}</p>}
                  </div>
                </div>

                <aside className="adm-aside">
                  <div className="adm-sec">
                    <div className="adm-sec-head">
                      <div>
                        <h3>Import Guide</h3>
                        <p className="adm-sec-sub">How the importer works.</p>
                      </div>
                    </div>
                    <ul className="adm-import-help">
                      <li>Wrap multiple products inside a top-level <code>products</code> array.</li>
                      <li>Use the same category and brand names as the manual form.</li>
                      <li>Include at least one specification section with a label and value.</li>
                      <li>Set <code>image</code> to the exact filename selected above.</li>
                      <li>Existing and repeated SKUs are blocked during validation.</li>
                      <li>Products are submitted one at a time through the existing product API.</li>
                    </ul>
                  </div>
                  <div className="adm-save">
                    <div className="adm-import-summary">
                      <div className="adm-import-stat"><strong>{jsonProducts.length}</strong><small>Parsed</small></div>
                      <div className="adm-import-stat"><strong>{jsonErrors.length}</strong><small>Errors</small></div>
                      <div className="adm-import-stat"><strong>{jsonImages.length}</strong><small>Images</small></div>
                    </div>
                    {jsonErrors.length > 0 && (
                      <div className="adm-alert error">
                        <strong>Fix these issues before importing:</strong>
                        <ul>{jsonErrors.map((message, i) => <li key={i}>{message}</li>)}</ul>
                      </div>
                    )}
                    {jsonStatus.length > 0 && (
                      <div className="adm-import-list">
                        {jsonStatus.map((item, i) => (
                          <div className="adm-import-row" key={`${item.sku}-${i}`}>
                            <div><strong>{item.name}</strong><small>{item.sku || "No SKU"} · {item.message}</small></div>
                            <small className={item.status === "Imported" || item.status === "Ready" ? "ok" : item.status === "Failed" || item.status === "Needs correction" ? "bad" : ""}>{item.status}</small>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="adm-form-actions">
                      <button type="button" className="adm-btn adm-btn-primary adm-btn-block" onClick={importJsonProducts} disabled={jsonBusy || !jsonProducts.length || jsonErrors.length > 0}>
                        {jsonBusy ? `Importing ${jsonStatus.filter((r) => r.status !== "Pending").length} of ${jsonProducts.length}...` : <><FileJson size={17} /> Import {jsonProducts.length} product(s)</>}
                      </button>
                    </div>
                    <p className="adm-save-note">Import uses your existing product creation API. Failed rows are reported separately.</p>
                  </div>
                </aside>
              </div>
            )}
          </section>
        )}

        <ImportResultModal
          result={importResult}
          onClose={() => setImportResult(null)}
          onViewProducts={() => { setImportResult(null); navigate("/admin/products"); }}
        />

        {isProductsPage && (
          <section>
            <div className="adm-toolbar">
              <div className="adm-toolbar-row">
                <label className="adm-search">
                  <Search size={18} />
                  <input
                    value={query}
                    onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                    placeholder="Search by name, brand, model or SKU…"
                  />
                </label>

                <select className="adm-select" value={categoryFilter}
                  onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}>
                  <option value="">All categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>

                <select className="adm-select" value={sortBy}
                  onChange={(e) => { setSortBy(e.target.value); setPage(1); }}>
                  <option value="default">Sort: Default</option>
                  <option value="name">Name A–Z</option>
                  <option value="price_asc">Price: low to high</option>
                  <option value="price_desc">Price: high to low</option>
                  <option value="stock_asc">Stock: lowest first</option>
                </select>
              </div>

              <div className="adm-chipbar" role="group" aria-label="Filter by status">
                {[
                  ["all", "All", products.length],
                  ["published", "Published", publishedCount],
                  ["unpublished", "Unpublished", products.length - publishedCount],
                  ["low", "Low stock", lowCount],
                  ["out", "Out of stock", outCount]
                ].map(([value, text, count]) => (
                  <button
                    key={value}
                    type="button"
                    className={statusFilter === value ? "active" : ""}
                    onClick={() => { setStatusFilter(value); setPage(1); }}
                  >
                    {text} <em>{count}</em>
                  </button>
                ))}
              </div>
            </div>

            {listLoading ? (
              <div className="adm-empty">Loading products...</div>
            ) : products.length === 0 ? (
              <div className="adm-empty">
                No products added yet.
                <div>
                  {canCreateProduct && <button type="button" className="adm-btn adm-btn-primary" onClick={() => navigate("/admin/products/add")}>
                    <Plus size={17} /> Add your first product
                  </button>}
                </div>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="adm-empty">
                No products match your filters.
                <div>
                  <button type="button" className="adm-btn" onClick={clearFilters}>Clear filters</button>
                </div>
              </div>
            ) : (
              <>
                <p className="adm-result-line">
                  Showing <strong>{pageStart + 1}–{Math.min(pageStart + pageSize, filteredProducts.length)}</strong> of{" "}
                  <strong>{filteredProducts.length}</strong> products{filtersActive ? " (filtered)" : ""}
                </p>

                <div className="adm-products">
                  {visibleProducts.map((product) => {
                    const isPublished = Number(product.is_published) === 1;
                    const stock = stockOf(product);
                    const discount =
                      product.mrp != null && Number(product.mrp) > Number(product.price)
                        ? Math.round((1 - Number(product.price) / Number(product.mrp)) * 100)
                        : 0;

                    return (
                      <article className="adm-pcard" key={product.id}>
                        <div className="adm-pimg">
                          <img
                            src={`${API_URL}/admin/products/${product.id}/image`}
                            alt={product.name}
                          />
                          <span className={`adm-badge ${isPublished ? "on" : "off"}`}>
                            {isPublished ? "Published" : "Unpublished"}
                          </span>
                          {discount > 0 && <span className="adm-off">{discount}% off</span>}
                        </div>

                        <div className="adm-pbody">
                          {product.category && <span className="adm-cat">{product.category}</span>}
                          <strong className="adm-name">{product.name}</strong>

                          <div className="adm-chips">
                            {Number(product.is_new_arrival) === 1 && <span className="adm-chip low">New Arrival</span>}
                            {Number(product.is_best_offer) === 1 && <span className="adm-chip out">Best Offer</span>}
                            {product.brand && <span className="adm-chip">{product.brand}</span>}
                            {product.model && <span className="adm-chip">Model: {product.model}</span>}
                            {product.sku && <span className="adm-chip">SKU: {product.sku}</span>}
                            {product.hsn_code && <span className="adm-chip">HSN: {product.hsn_code}</span>}
                            {product.gst_rate !== null && product.gst_rate !== undefined && <span className="adm-chip">GST: {product.gst_rate}%</span>}
                            <span className={`adm-chip ${stock <= 0 ? "out" : stock <= 5 ? "low" : ""}`}>
                              {stock <= 0 ? "Out of stock" : `Stock: ${stock}`}
                            </span>
                            {product.warranty && <span className="adm-chip">Warranty: {product.warranty}</span>}
                          </div>

                          <div className="adm-price">
                            <strong>₹{formatPrice(product.price)}</strong>
                            {product.mrp != null && <s>MRP ₹{formatPrice(product.mrp)}</s>}
                            <small>Delivery ₹{formatPrice(product.delivery_charge)} / unit</small>
                          </div>
                        </div>

                        <div className="adm-actions">
                          {canEditProduct && <button type="button" className="adm-btn adm-btn-sm"
                            onClick={() => editProduct(product)} disabled={busyProductId === product.id}>
                            <Pencil size={15} /> Edit
                          </button>}

                          {canEditProduct && <button type="button" className="adm-btn adm-btn-sm"
                            onClick={() => togglePublish(product)} disabled={busyProductId === product.id}>
                            {isPublished
                              ? <><EyeOff size={15} /> Unpublish</>
                              : <><Eye size={15} /> Publish</>}
                          </button>}

                          {canDeleteProduct && <button type="button" className="adm-btn adm-btn-sm adm-btn-danger"
                            onClick={() => deleteProduct(product)} disabled={busyProductId === product.id}
                            title="Delete product" aria-label="Delete product">
                            <Trash2 size={16} />
                          </button>}
                        </div>
                      </article>
                    );
                  })}
                </div>

                <div className="adm-pager">
                  <span>Page {currentPage} of {totalPages}</span>
                  <div className="adm-pager-controls">
                    <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }} aria-label="Products per page">
                      <option value={12}>12 / page</option>
                      <option value={24}>24 / page</option>
                      <option value={48}>48 / page</option>
                    </select>
                    <button type="button" disabled={currentPage <= 1} onClick={() => setPage(currentPage - 1)} aria-label="Previous page">
                      <ChevronLeft size={18} />
                    </button>
                    <strong>{currentPage} / {totalPages}</strong>
                    <button type="button" disabled={currentPage >= totalPages} onClick={() => setPage(currentPage + 1)} aria-label="Next page">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </>
            )}
          </section>
        )}
      </main>
    </div>
  );
}