import React, { useEffect, useMemo, useState } from "react";
import {
  RefreshCw, Download, Package, CheckCircle2, Clock3, Truck,
  Search, Filter, Users, ClipboardList
} from "lucide-react";

import Navbar from "../components/Navbar";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");
const API_URL = `${API_BASE_URL}/orders/admin/delivery-staff-report`;
const IST_TIME_ZONE = "Asia/Kolkata";

function parseISTDate(value) {
  if (value == null || value === "") return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }

  const raw = String(value).trim();
  if (!raw) return null;

  // API timestamps normally arrive as ISO strings with Z. If a raw SQL
  // DATETIME arrives without an offset, interpret its wall-clock value as IST.
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(raw);
  const hasTimezone = /[T ]\d{2}:\d{2}.*(?:Z|[+-]\d{2}:?\d{2})$/i.test(raw);
  const normalized = dateOnly ? `${raw}T00:00:00` : raw.includes("T") ? raw : raw.replace(" ", "T");
  const date = new Date(hasTimezone ? normalized : `${normalized}+05:30`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatISTDateTime(value) {
  const date = parseISTDate(value);
  return date
    ? new Intl.DateTimeFormat("en-IN", {
        timeZone: IST_TIME_ZONE,
        dateStyle: "medium",
        timeStyle: "short"
      }).format(date)
    : "—";
}

function getISTDateKey(value) {
  const date = parseISTDate(value);
  if (!date) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: IST_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const part = type => parts.find(item => item.type === type)?.value || "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

const formatDate = formatISTDateTime;
const label = (value = "") => String(value).replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());
const initials = (name = "") =>
  String(name).trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || "").join("") || "?";

export default function AdminDeliveryStaffReport() {
  const [records, setRecords] = useState([]);
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [staffId, setStaffId] = useState("all");
  const [status, setStatus] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const load = async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch(API_URL, { credentials: "include" });
      const responseText = await response.text();
      let data;
      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error(
          `The report API returned a non-JSON response (HTTP ${response.status}). Check that the backend route is added and the API URL points to the backend.`
        );
      }
      if (!response.ok) throw new Error(data.message || `Unable to load report (HTTP ${response.status})`);
      setRecords(data.records || []); setStaff(data.staff || []);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => records.filter(x => {
    const date = getISTDateKey(x.assigned_at);
    const text = `${x.staff_name} ${x.reference} ${x.customer_name} ${x.delivery_type}`.toLowerCase();
    return (staffId === "all" || String(x.staff_id) === staffId)
      && (status === "all" || x.report_status === status)
      && (!from || (date && date >= from)) && (!to || (date && date <= to))
      && (!search || text.includes(search.toLowerCase()));
  }), [records, staffId, status, from, to, search]);

  const summary = useMemo(() => {
    const map = new Map();
    filtered.forEach(x => {
      const id = String(x.staff_id);
      if (!map.has(id)) map.set(id, { id, name: x.staff_name, assigned: 0, delivered: 0, pending: 0, replacements: 0 });
      const s = map.get(id); s.assigned++;
      if (x.report_status === "delivered") s.delivered++;
      if (x.report_status === "pending") s.pending++;
      if (x.delivery_type === "Replacement") s.replacements++;
    });
    return [...map.values()].sort((a,b) => a.name.localeCompare(b.name));
  }, [filtered]);

  const totals = {
    assigned: filtered.length,
    delivered: filtered.filter(x => x.report_status === "delivered").length,
    pending: filtered.filter(x => x.report_status === "pending").length,
    replacements: filtered.filter(x => x.delivery_type === "Replacement").length
  };

  const filtersActive = Boolean(search || staffId !== "all" || status !== "all" || from || to);
  const clearFilters = () => { setSearch(""); setStaffId("all"); setStatus("all"); setFrom(""); setTo(""); };

  const exportCsv = () => {
    const rows = [["Staff","Reference","Type","Customer","Assigned Date","Status"],
      ...filtered.map(x => [x.staff_name,x.reference,x.delivery_type,x.customer_name,formatDate(x.assigned_at),label(x.report_status)])];
    const csv = rows.map(row => row.map(v => `"${String(v ?? "").replaceAll('"','""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], {type:"text/csv;charset=utf-8"}));
    const a = document.createElement("a"); a.href=url; a.download="delivery-staff-report.csv"; a.click(); URL.revokeObjectURL(url);
  };

  const Stat = ({title,value,Icon}) => (
    <div className="dsr-stat">
      <div className="dsr-stat-icon"><Icon size={25}/></div>
      <div><span>{title}</span><b>{value}</b></div>
    </div>
  );

  return <div className="dsr-root">
    <Navbar admin />
    <style>{`
      .dsr-root{
        --a1:#e11d2e;--a2:#b3121f;--a3:#7a0b14;--soft:#fdecee;--line:#f3d3d6;--ink:#3b1f23;--muted:#7c5b5f;--ok:#14753f;
        --ease:cubic-bezier(0.22,1,0.36,1);--field-h:46px;
        min-height:100vh;color:var(--ink);font-size:15px;
        font-family:"DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
        background:radial-gradient(900px 420px at 100% -80px,rgba(225,29,46,.08),transparent 70%),
                   radial-gradient(700px 360px at -10% 40%,rgba(225,29,46,.045),transparent 70%),#fffafa;
      }
      .dsr-root *,.dsr-root *::before,.dsr-root *::after{box-sizing:border-box}
      .dsr-root button{font-family:inherit}
      .dsr-page{max-width:1340px;margin:0 auto;padding:30px 24px 80px}

      /* banner */
      .dsr-banner{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:20px;
        margin-bottom:24px;padding:34px 38px;border-radius:28px;color:#fff;
        background:linear-gradient(135deg,var(--a1) 0%,var(--a2) 55%,var(--a3) 100%);
        box-shadow:0 34px 60px -38px rgba(122,11,20,.85);animation:dsr-in .7s var(--ease) both}
      .dsr-banner::before{content:"";position:absolute;inset:0;pointer-events:none;
        background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);
        background-size:46px 46px;-webkit-mask-image:radial-gradient(ellipse at 90% 50%,#000 0%,transparent 70%);mask-image:radial-gradient(ellipse at 90% 50%,#000 0%,transparent 70%)}
      .dsr-banner::after{content:"";position:absolute;right:-90px;top:-110px;width:320px;height:320px;border-radius:50%;
        background:radial-gradient(circle,rgba(255,255,255,.18),transparent 68%);pointer-events:none}
      .dsr-banner>*{position:relative;z-index:1}
      .dsr-eyebrow{display:inline-block;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.42);font-size:12px;font-weight:800;letter-spacing:.16em}
      .dsr-banner h1{margin:14px 0 8px;color:#fff;font-size:clamp(28px,3.6vw,42px);line-height:1.08;letter-spacing:-.035em}
      .dsr-banner p{margin:0;max-width:620px;color:rgba(255,255,255,.88);font-size:16px;line-height:1.55}
      .dsr-actions{display:flex;flex-wrap:wrap;gap:12px}

      /* buttons */
      .dsr-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 20px;border-radius:12px;
        border:1.5px solid var(--line);background:#fff;color:var(--ink);font-size:14.5px;font-weight:700;line-height:1;white-space:nowrap;cursor:pointer;
        transition:transform .3s var(--ease),box-shadow .3s ease,background .25s ease,color .25s ease,border-color .25s ease}
      .dsr-btn:hover:not(:disabled){transform:translateY(-2px);border-color:var(--a1);color:var(--a1);box-shadow:0 12px 22px -14px rgba(179,18,31,.7)}
      .dsr-btn:active:not(:disabled){transform:scale(.97)}
      .dsr-btn:disabled{opacity:.55;cursor:not-allowed}
      .dsr-btn:focus-visible{outline:2px solid var(--a1);outline-offset:3px}
      .dsr-btn.light{border-color:transparent;color:var(--a2);box-shadow:0 16px 28px -16px rgba(0,0,0,.55)}
      .dsr-btn.light:hover:not(:disabled){border-color:transparent;color:var(--a2)}
      .dsr-btn.ghost{background:transparent;border-color:rgba(255,255,255,.7);color:#fff}
      .dsr-btn.ghost:hover:not(:disabled){background:#fff;color:var(--a2);border-color:#fff}
      .dsr-btn.red{border-color:transparent;background:linear-gradient(135deg,var(--a1),var(--a2));color:#fff;box-shadow:0 14px 24px -14px rgba(179,18,31,.9)}
      .dsr-btn.red:hover:not(:disabled){color:#fff;border-color:transparent;box-shadow:0 18px 28px -14px rgba(179,18,31,1)}
      .dsr-spin{animation:dsr-rot 1s linear infinite}

      /* stats */
      .dsr-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:24px}
      .dsr-stat{position:relative;overflow:hidden;display:flex;align-items:center;gap:16px;padding:22px 22px 22px 26px;background:#fff;
        border:1px solid var(--line);border-radius:20px;transition:transform .3s var(--ease),box-shadow .3s ease,border-color .25s ease;animation:dsr-in .7s var(--ease) both}
      .dsr-stat::before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(180deg,var(--a1),var(--a3))}
      .dsr-stat:nth-child(2){animation-delay:.06s}.dsr-stat:nth-child(3){animation-delay:.12s}.dsr-stat:nth-child(4){animation-delay:.18s}
      .dsr-stat:hover{transform:translateY(-4px);border-color:#eba5ab;box-shadow:0 26px 40px -30px rgba(179,18,31,.75)}
      .dsr-stat-icon{width:54px;height:54px;flex-shrink:0;display:grid;place-items:center;border-radius:16px;background:linear-gradient(135deg,var(--a1),var(--a2));color:#fff;box-shadow:0 14px 22px -12px rgba(179,18,31,.8)}
      .dsr-stat span{display:block;color:var(--muted);font-size:13.5px;font-weight:700}
      .dsr-stat b{display:block;margin-top:3px;color:var(--a3);font-size:32px;line-height:1.1;letter-spacing:-.03em}

      /* panels */
      .dsr-panel{margin-bottom:24px;padding:26px;background:#fff;border:1px solid var(--line);border-radius:22px;box-shadow:0 26px 44px -38px rgba(122,11,20,.55);animation:dsr-in .6s var(--ease) both}
      .dsr-panel-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;margin-bottom:20px;padding-bottom:18px;border-bottom:1px dashed var(--line)}
      .dsr-title{display:flex;align-items:center;gap:12px}
      .dsr-title svg{flex:none;width:42px;height:42px;padding:10px;border-radius:13px;background:var(--soft);color:var(--a1)}
      .dsr-title h2{margin:0;color:var(--a3);font-size:19px;letter-spacing:-.01em}
      .dsr-title small{display:block;margin-top:2px;color:var(--muted);font-size:13px}

      /* filters */
      .dsr-filters{display:grid;grid-template-columns:1.6fr 1.2fr 1fr 1fr 1fr;gap:16px;align-items:end}
      .dsr-field{min-width:0;display:flex;flex-direction:column;gap:8px;color:var(--ink);font-size:13.5px;font-weight:700}
      .dsr-field input,.dsr-field select{width:100%;min-width:0;height:var(--field-h);padding:0 14px;border:1.5px solid var(--line);border-radius:13px;background:#fffafa;
        color:var(--ink);font-family:inherit;font-size:14.5px;outline:0;transition:border-color .25s ease,box-shadow .3s ease,background .25s ease}
      .dsr-field select{appearance:none;-webkit-appearance:none;padding-right:40px;cursor:pointer;background-repeat:no-repeat;background-position:right 14px center;background-size:16px;
        background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23b3121f' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")}
      .dsr-field input::placeholder{color:#b48a8f}
      .dsr-field input:hover,.dsr-field select:hover{border-color:#eba5ab}
      .dsr-field input:focus,.dsr-field select:focus{border-color:var(--a1);background-color:#fff;box-shadow:0 0 0 4px rgba(225,29,46,.12)}
      .dsr-searchbox{position:relative}
      .dsr-searchbox svg{position:absolute;left:14px;bottom:14px;color:var(--a1);pointer-events:none}
      .dsr-searchbox input{padding-left:42px}
      .dsr-clear{margin-top:16px}

      /* tables */
      .dsr-table-wrap{overflow:auto;border:1px solid var(--line);border-radius:16px}
      .dsr-table{width:100%;min-width:720px;border-collapse:separate;border-spacing:0}
      .dsr-table th{position:sticky;top:0;text-align:left;padding:14px 16px;background:var(--soft);color:var(--a2);font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;border-bottom:1px solid var(--line);white-space:nowrap}
      .dsr-table td{padding:14px 16px;border-bottom:1px solid #f8e6e8;font-size:14px;white-space:nowrap;vertical-align:middle}
      .dsr-table tbody tr{transition:background .2s ease}
      .dsr-table tbody tr:hover{background:#fff8f8}
      .dsr-table tbody tr:last-child td{border-bottom:0}
      .dsr-table .num{text-align:center}
      .dsr-staff{display:flex;align-items:center;gap:12px;font-weight:700}
      .dsr-avatar{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:linear-gradient(135deg,var(--a1),var(--a2));color:#fff;font-size:13px;font-weight:800;box-shadow:0 10px 16px -10px rgba(179,18,31,.9)}
      .dsr-ref{font-weight:700;color:var(--a3)}
      .dsr-progress{display:flex;align-items:center;gap:10px;min-width:150px}
      .dsr-bar{flex:1;height:8px;border-radius:999px;background:#f8e6e8;overflow:hidden}
      .dsr-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--a1),var(--a2))}
      .dsr-progress em{min-width:38px;font-style:normal;font-size:12.5px;font-weight:800;color:var(--a2)}
      .dsr-chip{display:inline-block;padding:4px 12px;border-radius:999px;background:#fff6f6;border:1px solid #f7e1e3;color:var(--muted);font-size:12.5px;font-weight:700}
      .dsr-chip.rep{background:var(--soft);border-color:#f7c9ce;color:var(--a2)}
      .dsr-pill{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;font-size:12.5px;font-weight:800;background:#fff8e8;color:#8a5b00}
      .dsr-pill::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor}
      .dsr-pill.delivered{background:#effaf3;color:var(--ok)}
      .dsr-pill.cancelled{background:#f4f1f1;color:#8a7a7c}

      .dsr-empty{padding:48px 20px;text-align:center;background:#fffafa;border:1.5px dashed var(--line);border-radius:16px;color:var(--muted);font-size:15.5px}
      .dsr-error{margin:0 0 20px;padding:14px 18px;border-radius:14px;background:#fff0f1;border:1px solid #f7c9ce;color:var(--a2);font-size:14.5px;font-weight:600;line-height:1.5}
      .dsr-footer{display:flex;justify-content:flex-start;margin-top:8px}

      @keyframes dsr-in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
      @keyframes dsr-rot{to{transform:rotate(360deg)}}
      @media(max-width:1100px){.dsr-filters{grid-template-columns:repeat(3,minmax(0,1fr))}.dsr-searchbox{grid-column:1/-1}}
      @media(max-width:1000px){.dsr-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:720px){
        .dsr-page{padding:18px 14px 64px}.dsr-banner{padding:24px 20px;border-radius:20px}
        .dsr-actions,.dsr-actions .dsr-btn{width:100%}.dsr-panel{padding:20px 16px;border-radius:18px}
        .dsr-filters{grid-template-columns:1fr 1fr}
      }
      @media(max-width:480px){.dsr-stats{grid-template-columns:1fr}.dsr-filters{grid-template-columns:1fr}}
      @media(prefers-reduced-motion:reduce){.dsr-root *,.dsr-root *::before,.dsr-root *::after{transition:none!important;animation:none!important}}
    `}</style>

    <main className="dsr-page">
      <header className="dsr-banner">
        <div>
          <span className="dsr-eyebrow">DELIVERY MANAGEMENT</span>
          <h1>Delivery Staff Report</h1>
          <p>Track assigned orders, completed deliveries and replacement deliveries staff-wise.</p>
        </div>
        <div className="dsr-actions">
          <button type="button" className="dsr-btn ghost" onClick={load} disabled={loading}>
            <RefreshCw size={16} className={loading ? "dsr-spin" : ""}/> Refresh
          </button>
        </div>
      </header>

      {error && <div className="dsr-error">{error}</div>}

      <section className="dsr-stats">
        <Stat title="Total Assigned" value={totals.assigned} Icon={Package}/>
        <Stat title="Delivered" value={totals.delivered} Icon={CheckCircle2}/>
        <Stat title="Pending" value={totals.pending} Icon={Clock3}/>
        <Stat title="Replacement Deliveries" value={totals.replacements} Icon={Truck}/>
      </section>

      <section className="dsr-panel">
        <div className="dsr-panel-head">
          <div className="dsr-title"><Filter/><div><h2>Filters</h2><small>Narrow the report by staff, status or date.</small></div></div>
        </div>
        <div className="dsr-filters">
          <label className="dsr-field dsr-searchbox">Search
            <Search size={18}/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Staff, order or customer"/>
          </label>
          <label className="dsr-field">Delivery Staff
            <select value={staffId} onChange={e=>setStaffId(e.target.value)}>
              <option value="all">All staff</option>
              {staff.map(s=><option key={s.id} value={s.id}>{s.full_name}</option>)}
            </select>
          </label>
          <label className="dsr-field">Status
            <select value={status} onChange={e=>setStatus(e.target.value)}>
              <option value="all">All statuses</option>
              <option value="delivered">Delivered</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </label>
          <label className="dsr-field">From Date<input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></label>
          <label className="dsr-field">To Date<input type="date" value={to} onChange={e=>setTo(e.target.value)}/></label>
        </div>
        {filtersActive && (
          <button type="button" className="dsr-btn dsr-clear" onClick={clearFilters}>Clear filters</button>
        )}
      </section>

      <section className="dsr-panel">
        <div className="dsr-panel-head">
          <div className="dsr-title"><Users/><div><h2>Staff-wise Summary</h2><small>{summary.length} staff members</small></div></div>
        </div>
        {loading ? <div className="dsr-empty">Loading report…</div> : summary.length ? (
          <div className="dsr-table-wrap">
            <table className="dsr-table">
              <thead><tr>
                <th>Delivery Staff</th><th className="num">Total Assigned</th><th className="num">Delivered</th>
                <th className="num">Pending</th><th className="num">Replacements</th><th>Completion</th>
              </tr></thead>
              <tbody>{summary.map(s => {
                const pct = s.assigned ? Math.round((s.delivered / s.assigned) * 100) : 0;
                return <tr key={s.id}>
                  <td><div className="dsr-staff"><span className="dsr-avatar">{initials(s.name)}</span>{s.name}</div></td>
                  <td className="num">{s.assigned}</td>
                  <td className="num">{s.delivered}</td>
                  <td className="num">{s.pending}</td>
                  <td className="num">{s.replacements}</td>
                  <td><div className="dsr-progress"><div className="dsr-bar"><i style={{width:`${pct}%`}}/></div><em>{pct}%</em></div></td>
                </tr>;
              })}</tbody>
            </table>
          </div>
        ) : <div className="dsr-empty">No delivery records found for the selected filters.</div>}
      </section>

      <section className="dsr-panel">
        <div className="dsr-panel-head">
          <div className="dsr-title"><ClipboardList/><div><h2>Delivery Records</h2><small>{filtered.length} records</small></div></div>
          <button type="button" className="dsr-btn red" onClick={exportCsv} disabled={!filtered.length}>
            <Download size={16}/> Export CSV
          </button>
        </div>
        {loading ? <div className="dsr-empty">Loading records…</div> : filtered.length ? (
          <div className="dsr-table-wrap">
            <table className="dsr-table">
              <thead><tr>
                <th>Staff</th><th>Order / Reference</th><th>Type</th><th>Customer</th><th>Assigned Date</th><th>Status</th>
              </tr></thead>
              <tbody>{filtered.map(x => (
                <tr key={x.record_id}>
                  <td><div className="dsr-staff"><span className="dsr-avatar">{initials(x.staff_name)}</span>{x.staff_name}</div></td>
                  <td><span className="dsr-ref">{x.reference || "—"}</span></td>
                  <td><span className={`dsr-chip ${x.delivery_type === "Replacement" ? "rep" : ""}`}>{x.delivery_type}</span></td>
                  <td>{x.customer_name || "—"}</td>
                  <td>{formatDate(x.assigned_at)}</td>
                  <td><span className={`dsr-pill ${x.report_status}`}>{label(x.report_status)}</span></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <div className="dsr-empty">No delivery records found.</div>}
      </section>

    </main>
  </div>;
}