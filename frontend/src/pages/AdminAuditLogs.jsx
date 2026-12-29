import { useCallback, useEffect, useRef, useState } from "react";
import { Search, RefreshCw, History, ChevronLeft, ChevronRight, X, Eye, AlertCircle, SlidersHorizontal } from "lucide-react";
import Navbar from "../components/Navbar";
import { apiRequest } from "../services/api";

const pageSizes = [25, 50, 75, 100];
const emptyFilters = { module: "", action: "", actor_type: "", entity_type: "", entity_id: "", from: "", to: "", search: "" };
const filterNames = { module: "Module", action: "Action", actor_type: "Actor", entity_type: "Record type", entity_id: "Record ID", from: "From", to: "To", search: "Search" };
const pretty = (value) => { if (value == null || value === "") return "—"; try { return typeof value === "string" ? JSON.stringify(JSON.parse(value), null, 2) : JSON.stringify(value, null, 2); } catch { return String(value); } };
const dateText = (value) => value ? new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—";
const dayText = (value) => value ? new Date(value).toLocaleDateString("en-IN", { dateStyle: "medium" }) : "—";
const timeText = (value) => value ? new Date(value).toLocaleTimeString("en-IN", { timeStyle: "short" }) : "";
const titleCase = (value = "") => String(value ?? "").replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());
const initials = (name) => String(name || "System").trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();

const parseAuditValue = (value) => {
  if (value == null || value === "") return null;
  if (typeof value === "object") return value;
  try { return JSON.parse(value); } catch { return value; }
};
const fieldLabel = (key) => ({
  id: "Record ID", order_number: "Order number", customer_id: "Customer ID", subtotal: "Subtotal",
  shipping_charge: "Shipping charge", total_amount: "Total amount", shipping_status: "Shipping status",
  quote_response: "Quote response", order_status: "Order status", payment_method: "Payment method",
  payment_status: "Payment status", cancellation_reason: "Cancellation reason", product_name: "Product",
  product_id: "Product ID", quantity: "Quantity", stock: "Available stock", price: "Price",
  assigned_to: "Assigned delivery staff", delivery_status: "Delivery status", refund_status: "Refund status",
  return_status: "Return status", payment_availability: "Payment availability",
  created_at: "Created on", updated_at: "Last updated"
}[key] || titleCase(key));
const readableValue = (value, key = "") => {
  if (value == null || value === "") return "Not set";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return value.length ? `${value.length} item(s)` : "None";
  if (typeof value === "object") return "Detailed information";
  if (key === "payment_availability") {
    return ({
      cod: "COD Only",
      online: "Online Payment Only",
      both: "COD & Online Payment"
    })[String(value).toLowerCase()] || titleCase(String(value));
  }
  if (/amount|subtotal|shipping_charge|price|total/i.test(key) && !Number.isNaN(Number(value))) {
    return `₹${Number(value).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return titleCase(String(value));
};
const auditEntries = (value) => {
  const parsed = parseAuditValue(value);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return [];
  return Object.entries(parsed).filter(([key]) => !/password|token|secret|cookie|otp|hash/i.test(key));
};
const isViewEvent = (log) => /view|read|access|download/i.test(String(log?.action || ""));

const tone = (action = "") => {
  const a = String(action).toLowerCase();
  if (/delete|remove|cancel|reject|fail|block/.test(a)) return "red";
  if (/create|add|approve|complete|deliver/.test(a)) return "green";
  if (/update|edit|change|assign/.test(a)) return "blue";
  if (/login|logout|auth|password/.test(a)) return "violet";
  return "amber";
};

const css = `
.al { max-width:1440px; margin:0 auto; padding:28px 24px 56px; color:#3b1f23; }
.al *, .al-overlay * { box-sizing:border-box; }
.al-hero { position:relative; overflow:hidden; background:linear-gradient(120deg,#ef2b3d 0%,#b81425 55%,#6f0c16 100%); color:#fff; border-radius:24px; padding:28px 30px; margin-bottom:20px; box-shadow:0 18px 40px #a20f1b33; display:flex; justify-content:space-between; align-items:center; gap:20px; flex-wrap:wrap; }
.al-hero::before, .al-hero::after { content:""; position:absolute; border-radius:50%; background:#ffffff14; }
.al-hero::before { width:260px; height:260px; right:-60px; top:-130px; }
.al-hero::after { width:160px; height:160px; right:180px; bottom:-110px; }
.al-title { display:flex; align-items:center; gap:16px; position:relative; z-index:1; }
.al-logo { width:56px; height:56px; border-radius:16px; background:#ffffff24; border:1px solid #ffffff40; display:grid; place-items:center; flex:none; }
.al-title h1 { margin:4px 0; font-size:30px; letter-spacing:-.5px; }
.al-stats { display:flex; gap:12px; position:relative; z-index:1; flex-wrap:wrap; }
.al-stat { background:#ffffff1f; border:1px solid #ffffff33; border-radius:14px; padding:11px 18px; min-width:112px; }
.al-stat b { display:block; font-size:22px; }
.al-stat span { font-size:11px; opacity:.85; text-transform:uppercase; letter-spacing:1px; }
.al-tabs { display:flex; gap:8px; padding:6px; width:max-content; max-width:100%; background:#fff; border:1px solid #f0e0e3; border-radius:14px; margin:0 0 16px; }
.al-tab { border:0; border-radius:10px; padding:11px 20px; background:transparent; color:#80666a; font:inherit; font-weight:800; cursor:pointer; }
.al-tab.active { color:#fff; background:linear-gradient(120deg,#e8243a,#a81221); box-shadow:0 5px 14px #c5152922; }
.al-tab:focus-visible { outline:3px solid #e11d2e66; outline-offset:2px; }
.al-card { background:#fff; border:1px solid #f0e0e3; border-radius:20px; box-shadow:0 8px 28px #5a101a0d; margin-bottom:18px; }
.al-filters { padding:20px; }
.al-head { display:flex; align-items:center; gap:8px; font-weight:800; margin-bottom:14px; }
.al-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:14px; align-items:end; }
.al-grid label { display:block; font-size:11px; font-weight:800; letter-spacing:.6px; text-transform:uppercase; color:#8a686d; margin-bottom:6px; }
.al-input { width:100%; min-width:0; height:44px; border:1px solid #eadadd; border-radius:12px; padding:0 12px; background:#fffbfb; color:#3b1f23; font:inherit; font-size:14px; transition:border-color .15s, box-shadow .15s; }
.al-input:focus { outline:none; border-color:#e11d2e; background:#fff; box-shadow:0 0 0 4px #e11d2e1a; }
.al-btn { height:44px; display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid #eadadd; border-radius:12px; padding:0 15px; background:#fff; color:#5d3a40; font:inherit; font-size:14px; font-weight:700; cursor:pointer; transition:transform .15s, box-shadow .15s, background .15s; }
.al-btn:hover:not(:disabled) { transform:translateY(-1px); background:#fff5f6; box-shadow:0 6px 14px #5a101a14; }
.al-btn:disabled { opacity:.45; cursor:not-allowed; }
.al-btn.primary, .al-btn.primary:hover:not(:disabled) { flex:1; border:0; color:#fff; background:linear-gradient(120deg,#e8243a,#a81221); box-shadow:0 8px 18px #c5152933; }
.al button:focus-visible, .al-overlay button:focus-visible { outline:3px solid #e11d2e66; outline-offset:2px; }
.al-chips { display:flex; flex-wrap:wrap; gap:8px; margin-top:14px; font-size:12px; color:#80666a; align-items:center; }
.al-chip { display:inline-flex; align-items:center; gap:6px; border:1px solid #f6cdd1; background:#fff0f1; color:#a71927; border-radius:30px; padding:5px 10px; font-weight:700; cursor:pointer; }
.al-toolbar { display:flex; justify-content:space-between; align-items:center; gap:12px; padding:18px 20px; border-bottom:1px solid #f3e6e8; }
.al-muted { color:#8a686d; font-size:12px; margin-top:3px; }
.al-table { width:100%; border-collapse:collapse; min-width:900px; }
.al-table th { background:#fff8f8; text-align:left; color:#8a686d; font-size:11px; letter-spacing:.8px; text-transform:uppercase; padding:12px 16px; }
.al-table td { padding:15px 16px; border-top:1px solid #f5ebec; vertical-align:middle; font-size:13px; }
.al-row { cursor:pointer; transition:background .15s; }
.al-row:hover { background:#fff7f8; }
.al-person { display:flex; align-items:center; gap:10px; }
.al-avatar { width:36px; height:36px; flex:none; border-radius:50%; display:grid; place-items:center; font-size:12px; font-weight:800; color:#a71927; background:linear-gradient(135deg,#ffe3e6,#ffc9ce); }
.al-badge { display:inline-flex; align-items:center; gap:6px; padding:5px 11px; border-radius:30px; font-size:11px; font-weight:800; white-space:nowrap; }
.al-badge::before { content:""; width:6px; height:6px; border-radius:50%; background:currentColor; }
.al-badge.red { background:#ffffff; color:#b01828; }
.al-badge.green { background:#e7f7ee; color:#157347; }
.al-badge.blue { background:#e9f1ff; color:#1d5bbf; }
.al-badge.violet { background:#f1ecff; color:#6236c9; }
.al-badge.amber { background:#fff4df; color:#99620a; }
.al-empty { padding:56px 20px; text-align:center; color:#8a686d; }
.al-empty h3 { margin:12px 0 6px; color:#512d32; }
.al-skel { height:44px; margin:12px 16px; border-radius:12px; background:linear-gradient(90deg,#fbf1f2 25%,#f4e3e5 50%,#fbf1f2 75%); background-size:200% 100%; animation:al-shine 1.2s linear infinite; }
.al-spin { animation:al-rotate .9s linear infinite; }
.al-error { display:flex; align-items:center; gap:10px; margin:16px; padding:13px 15px; background:#fff0f1; border:1px solid #f6cdd1; color:#9b1724; border-radius:12px; }
.al-pages { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding:14px 20px; border-top:1px solid #f3e6e8; color:#80666a; font-size:13px; }
.al-size { display:flex; align-items:center; gap:8px; }
.al-size select { width:auto; height:40px; }
.al-overlay { position:fixed; inset:0; z-index:100; background:#2410137a; backdrop-filter:blur(4px); display:flex; justify-content:flex-end; color:#3b1f23; }
.al-drawer { width:min(620px,100%); height:100%; overflow:auto; background:#fff; box-shadow:-20px 0 60px #0004; animation:al-slide .25s ease-out; }
.al-drawer-head { position:sticky; top:0; display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:22px 24px; color:#fff; background:linear-gradient(120deg,#df1e30,#8e101b); }
.al-drawer-body { padding:22px 24px 36px; }
.al-facts { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:12px; margin:18px 0; }
.al-fact { background:#fff8f8; border:1px solid #f3e3e5; border-radius:14px; padding:13px; }
.al-pre { white-space:pre-wrap; overflow-wrap:anywhere; background:#2b1519; color:#ffe9ec; border-radius:14px; padding:15px; font-size:12px; line-height:1.6; margin:8px 0 0; }
.al-section { margin-top:22px; }
.al-section-title { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:10px; }
.al-section-title strong { font-size:16px; }
.al-section-help { color:#8a686d; font-size:12px; margin-top:3px; }
.al-change-list { display:grid; gap:10px; }
.al-change { border:1px solid #f0e0e3; border-radius:14px; padding:13px 14px; background:#fff; }
.al-change-name { font-weight:800; margin-bottom:9px; }
.al-change-values { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.al-change-value { min-width:0; padding:10px; border-radius:10px; background:#fff8f8; }
.al-change-value small { display:block; color:#8a686d; margin-bottom:4px; }
.al-change-value b { display:block; overflow-wrap:anywhere; font-size:13px; }
.al-snapshot { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:9px; }
.al-snapshot-item { min-width:0; padding:11px 12px; background:#fff8f8; border:1px solid #f3e3e5; border-radius:12px; }
.al-snapshot-item small { display:block; color:#8a686d; margin-bottom:4px; }
.al-snapshot-item b { display:block; overflow-wrap:anywhere; font-size:13px; }
.al-tech { margin-top:20px; border:1px solid #eee1e3; border-radius:14px; padding:13px 15px; }
.al-tech summary { cursor:pointer; font-weight:800; }
.al-tech-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:10px; margin-top:13px; }
.al-tech-item small { display:block; color:#8a686d; margin-bottom:3px; }
.al-tech-item b { display:block; overflow-wrap:anywhere; font-size:12px; }
.al-raw { margin-top:12px; }
.al-raw summary { cursor:pointer; color:#80666a; font-size:12px; font-weight:700; }
@media (max-width:480px) { .al-change-values { grid-template-columns:1fr; } .al-drawer-head { padding:18px; } .al-drawer-body { padding:18px 16px 30px; } }

@keyframes al-shine { to { background-position:-200% 0; } }
@keyframes al-rotate { to { transform:rotate(360deg); } }
@keyframes al-slide { from { transform:translateX(40px); opacity:0; } }
@media (max-width:720px) {
  .al { padding:16px 12px 40px; }
  .al-hero { padding:22px 18px; }
  .al-table { min-width:0; }
  .al-table thead { display:none; }
  .al-table, .al-table tbody, .al-table tr, .al-table td { display:block; width:100%; }
  .al-table tr { border-top:1px solid #f0e0e3; padding:10px 0; }
  .al-table tr:focus-visible { outline:3px solid #e11d2e66; outline-offset:2px; }
  .al-table td { border:0; padding:6px 16px; }
}
@media (prefers-reduced-motion:reduce) { .al *, .al-overlay * { animation:none !important; transition:none !important; } }
`;

export default function AdminAuditLogs() {
  const [draft, setDraft] = useState(emptyFilters);
  const [filters, setFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);
  const [result, setResult] = useState({ logs: [], total: 0, pages: 1, modules: [], actions: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [eventTab, setEventTab] = useState("activity");
  const requestSequence = useRef(0);

  const load = useCallback(async () => {
    const requestId = ++requestSequence.current;
    setLoading(true); setError("");
    try {
      const params = new URLSearchParams({ page: String(page), limit: String(limit), event_type: eventTab });
      Object.entries(filters).forEach(([key, value]) => { if (value) params.set(key, value); });
      const data = await apiRequest(`/admin/audit-logs?${params.toString()}`, { cache: "no-store" });
      if (requestId !== requestSequence.current) return;
      const pagination = data?.pagination || {};
      setResult({
        logs: Array.isArray(data?.logs) ? data.logs : [],
        total: Number(data?.total ?? pagination.total ?? 0),
        pages: Math.max(1, Number(data?.pages ?? pagination.totalPages ?? 1) || 1),
        modules: Array.isArray(data?.modules) ? data.modules : [],
        actions: Array.isArray(data?.actions) ? data.actions : []
      });
    } catch (e) {
      if (requestId === requestSequence.current) setError(e.message || "Could not load audit logs.");
    } finally {
      if (requestId === requestSequence.current) setLoading(false);
    }
  }, [filters, page, limit, eventTab]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const apply = (e) => {
    e.preventDefault();
    if (draft.from && draft.to && draft.from > draft.to) {
      setError("The From date must be earlier than or equal to the To date.");
      return;
    }
    setPage(1);
    setFilters({ ...draft });
  };
  const reset = () => { setDraft({ ...emptyFilters }); setFilters({ ...emptyFilters }); setPage(1); setSelected(null); };
  const setField = (key, value) => setDraft(current => ({ ...current, [key]: value }));
  const removeFilter = (key) => { setField(key, ""); setFilters(current => ({ ...current, [key]: "" })); setPage(1); };

  const active = Object.entries(filters).filter(([, value]) => value);
  const totalPages = Math.max(1, result.pages);

  return <>
    <style>{css}</style>
    <Navbar admin />
    <main className="al">
      <section className="al-hero">
        <div className="al-title">
          <div className="al-logo"><History size={28}/></div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, opacity: .85 }}>ADMINISTRATION</div>
            <h1>Audit Logs</h1>
            <div style={{ opacity: .9 }}>A central record of activity across your store.</div>
          </div>
        </div>
        <div className="al-stats">
          <div className="al-stat"><b>{result.total.toLocaleString("en-IN")}</b><span>Records</span></div>
          <div className="al-stat"><b>{result.modules.length}</b><span>Modules</span></div>
          <div className="al-stat"><b>{result.actions.length}</b><span>Action types</span></div>
        </div>
      </section>

      <div className="al-tabs" role="tablist" aria-label="Audit log type">
        <button type="button" role="tab" aria-selected={eventTab === "activity"} className={`al-tab ${eventTab === "activity" ? "active" : ""}`} onClick={() => { setEventTab("activity"); setPage(1); setSelected(null); }}>Activity Logs</button>
        <button type="button" role="tab" aria-selected={eventTab === "access"} className={`al-tab ${eventTab === "access" ? "active" : ""}`} onClick={() => { setEventTab("access"); setPage(1); setSelected(null); }}>Access Logs</button>
      </div>

      <section className="al-card al-filters">
        <div className="al-head"><SlidersHorizontal size={17} color="#d91f30"/> Filters</div>
        <form onSubmit={apply} className="al-grid">
          <div><label htmlFor="al-module">Module</label><select id="al-module" className="al-input" value={draft.module} onChange={e=>setField("module",e.target.value)}><option value="">All modules</option>{result.modules.map(v=><option key={v} value={v}>{titleCase(v)}</option>)}</select></div>
          <div><label htmlFor="al-action">Action</label><select id="al-action" className="al-input" value={draft.action} onChange={e=>setField("action",e.target.value)}><option value="">All actions</option>{result.actions.map(v=><option key={v} value={v}>{titleCase(v)}</option>)}</select></div>
          <div><label htmlFor="al-actor">Actor type</label><select id="al-actor" className="al-input" value={draft.actor_type} onChange={e=>setField("actor_type",e.target.value)}><option value="">Everyone</option><option value="admin">Admin</option><option value="customer">Customer</option><option value="delivery">Delivery staff</option><option value="system">System</option></select></div>
          <div><label htmlFor="al-entity-type">Record type</label><input id="al-entity-type" className="al-input" placeholder="e.g. order, product, refund" value={draft.entity_type} onChange={e=>setField("entity_type",e.target.value)} /></div>
          <div><label htmlFor="al-entity-id">Record ID</label><input id="al-entity-id" className="al-input" inputMode="numeric" placeholder="Enter record ID" value={draft.entity_id} onChange={e=>setField("entity_id",e.target.value)} /></div>
          <div><label htmlFor="al-from">From</label><input id="al-from" className="al-input" type="date" value={draft.from} max={draft.to || undefined} onChange={e=>setField("from",e.target.value)}/></div>
          <div><label htmlFor="al-to">To</label><input id="al-to" className="al-input" type="date" value={draft.to} min={draft.from || undefined} onChange={e=>setField("to",e.target.value)}/></div>
          <div><label htmlFor="al-search">Search</label><input id="al-search" className="al-input" placeholder="Record, actor, description..." value={draft.search} onChange={e=>setField("search",e.target.value)}/></div>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="submit" className="al-btn primary"><Search size={16}/> Filter</button>
            <button type="button" className="al-btn" onClick={reset} title="Clear filters" aria-label="Clear filters"><X size={17}/></button>
          </div>
        </form>
        <div className="al-chips">
          {active.length
            ? active.map(([key, value]) => <button type="button" key={key} className="al-chip" onClick={()=>removeFilter(key)} title="Remove filter">{filterNames[key]}: {["module","action","actor_type"].includes(key) ? titleCase(value) : value}<X size={13}/></button>)
            : <span>Filter choices are based on all recorded audit activity.</span>}
        </div>
      </section>

      <section className="al-card" style={{ overflow: "hidden" }}>
        <div className="al-toolbar">
          <div><strong style={{ fontSize: 16 }}>{eventTab === "access" ? "Access logs" : "Activity logs"}</strong><div className="al-muted">{result.total.toLocaleString("en-IN")} records found</div></div>
          <button type="button" className="al-btn" onClick={load} disabled={loading}><RefreshCw size={15} className={loading ? "al-spin" : ""}/> Refresh</button>
        </div>
        {error && <div className="al-error" role="alert"><AlertCircle size={18}/>{error}</div>}
        {loading ? <div aria-label="Loading audit logs" style={{ padding: "6px 0" }}>{[1,2,3,4,5].map(n => <div key={n} className="al-skel"/>)}</div>
          : !result.logs.length ? <div className="al-empty"><History size={36}/><h3>No audit records found</h3><div>No records match the current filters.</div></div>
          : <div style={{ overflowX: "auto" }}>
            <table className="al-table">
              <thead><tr><th>Date & time</th><th>Performed by</th><th>Action</th><th>Module / record</th><th>Description</th><th></th></tr></thead>
              <tbody>{result.logs.map(log => <tr key={log.id} className="al-row" tabIndex={0} onClick={()=>setSelected(log)} onKeyDown={e=>{ if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSelected(log); } }}>
                <td style={{ whiteSpace: "nowrap" }}><strong>{dayText(log.created_at)}</strong><div className="al-muted">{timeText(log.created_at)}</div></td>
                <td><div className="al-person"><div className="al-avatar">{initials(log.actor_name)}</div><div><strong>{log.actor_name || "System"}</strong><div className="al-muted">{titleCase(log.actor_type || "system")}</div></div></div></td>
                <td><span className={`al-badge ${tone(log.action)}`}>{titleCase(log.action)}</span></td>
                <td><strong>{titleCase(log.module)}</strong><div className="al-muted">{log.entity_type} · #{log.entity_id}{log.entity_label ? ` · ${log.entity_label}` : ""}</div></td>
                <td style={{ maxWidth: 360, lineHeight: 1.5 }}>{log.description || "—"}</td>
                <td><button type="button" className="al-btn" style={{ height: 36 }} onClick={(e)=>{ e.stopPropagation(); setSelected(log); }}><Eye size={15}/> View</button></td>
              </tr>)}</tbody>
            </table>
          </div>}
        <div className="al-pages">
          <div className="al-size">
            <label htmlFor="al-limit">Logs per page</label>
            <select id="al-limit" className="al-input" value={limit} onChange={e=>{ setLimit(Number(e.target.value)); setPage(1); }}>{pageSizes.map(n=><option key={n} value={n}>{n}</option>)}</select>
          </div>
          <span>Page <strong>{page}</strong> of <strong>{totalPages}</strong></span>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" className="al-btn" aria-label="Previous page" disabled={page<=1||loading} onClick={()=>setPage(p=>p-1)}><ChevronLeft size={17}/></button>
            <button type="button" className="al-btn" aria-label="Next page" disabled={page>=result.pages||loading} onClick={()=>setPage(p=>p+1)}><ChevronRight size={17}/></button>
          </div>
        </div>
      </section>
    </main>

    {selected && <div className="al-overlay" onClick={()=>setSelected(null)}>
      <section className="al-drawer" role="dialog" aria-modal="true" aria-label={`Audit entry ${selected.id}`} onClick={e=>e.stopPropagation()}>
        <div className="al-drawer-head">
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.5, opacity: .85 }}>AUDIT ENTRY #{selected.id}</div>
            <h2 style={{ margin: "6px 0 0", fontSize: 20 }}>{titleCase(selected.module)} / {selected.entity_type} #{selected.entity_id}</h2>
          </div>
          <button type="button" className="al-btn" aria-label="Close" onClick={()=>setSelected(null)}><X size={18}/></button>
        </div>
        <div className="al-drawer-body">
          <span className={`al-badge ${tone(selected.action)}`}>{titleCase(selected.action)}</span>
          <p style={{ lineHeight: 1.6, fontSize: 16, margin: "12px 0 18px" }}>{selected.description || `This activity was recorded for ${selected.entity_type || "this record"}.`}</p>

          <div className="al-facts">
            <div className="al-fact"><div className="al-muted">Performed by</div><strong>{selected.actor_name || "System"}</strong><div className="al-muted">{titleCase(selected.actor_type || "system")}</div></div>
            <div className="al-fact"><div className="al-muted">Date and time</div><strong>{dateText(selected.created_at)}</strong></div>
            <div className="al-fact"><div className="al-muted">Record</div><strong>{selected.entity_label || `${titleCase(selected.entity_type)} #${selected.entity_id}`}</strong><div className="al-muted">{titleCase(selected.module)} · ID {selected.entity_id ?? "—"}</div></div>
          </div>

          {(() => {
            const oldEntries = auditEntries(selected.old_values);
            const newEntries = auditEntries(selected.new_values);
            const oldObject = Object.fromEntries(oldEntries);
            const newObject = Object.fromEntries(newEntries);
            const keys = [...new Set([...Object.keys(oldObject), ...Object.keys(newObject)])];
            const changedKeys = keys.filter(key => JSON.stringify(oldObject[key]) !== JSON.stringify(newObject[key]));
            const viewEvent = isViewEvent(selected);
            const snapshot = viewEvent ? oldEntries : [];
            return <>
              {viewEvent ? <section className="al-section">
                <div className="al-section-title"><div><strong>Information viewed</strong><div className="al-section-help">A readable snapshot of the record at the time it was opened.</div></div></div>
                {snapshot.length ? <div className="al-snapshot">{snapshot.map(([key,value]) => <div className="al-snapshot-item" key={key}><small>{fieldLabel(key)}</small><b>{readableValue(value,key)}</b></div>)}</div> : <p className="al-section-help">No record snapshot was saved for this activity.</p>}
              </section> : <section className="al-section">
                <div className="al-section-title"><div><strong>What changed?</strong><div className="al-section-help">Only fields with a recorded difference are shown here.</div></div></div>
                {changedKeys.length ? <div className="al-change-list">{changedKeys.map(key => <div className="al-change" key={key}>
                  <div className="al-change-name">{fieldLabel(key)}</div>
                  <div className="al-change-values"><div className="al-change-value"><small>Before</small><b>{readableValue(oldObject[key],key)}</b></div><div className="al-change-value"><small>After</small><b>{readableValue(newObject[key],key)}</b></div></div>
                </div>)}</div> : <p className="al-section-help">No before-and-after values were recorded for this event. This can happen for activities such as login, viewing, or notifications.</p>}
              </section>}
              {selected.metadata && <details className="al-raw"><summary>Additional event information</summary><pre className="al-pre">{pretty(selected.metadata)}</pre></details>}
            </>;
          })()}

          <details className="al-tech">
            <summary>Technical details (for support / troubleshooting)</summary>
            <div className="al-tech-grid">
              <div className="al-tech-item"><small>Actor ID</small><b>{selected.actor_id ?? "—"}</b></div>
              <div className="al-tech-item"><small>IP address</small><b>{selected.ip_address || "Not captured"}</b></div>
              <div className="al-tech-item"><small>Request ID</small><b>{selected.request_id || "Not captured"}</b></div>
              <div className="al-tech-item"><small>Browser / device</small><b>{selected.user_agent || "Not captured"}</b></div>
            </div>
            {selected.old_values && <details className="al-raw"><summary>View original saved data</summary><pre className="al-pre">{pretty(selected.old_values)}</pre></details>}
            {selected.new_values && <details className="al-raw"><summary>View original new data</summary><pre className="al-pre">{pretty(selected.new_values)}</pre></details>}
          </details>
        </div>
      </section>
    </div>}
  </>;
}