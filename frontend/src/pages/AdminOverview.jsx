import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity, AlertTriangle, Banknote,
  CalendarDays, CheckCircle2, Package, RefreshCw, ShoppingBag,
  Truck, XCircle, Wallet, TrendingUp, Boxes, RotateCcw
} from "lucide-react";
import Navbar from "../components/Navbar";
import { apiRequest } from "../services/api";
import useAdminPermissions from "../hooks/useAdminPermissions";
import { istDate } from "../utils/reportCsv";

const styles = `
.vdo { min-height:100vh; color:#3b1f23; background:radial-gradient(900px 420px at 100% -80px,rgba(225,29,46,.07),transparent 70%),#fffafa; font-family:"DM Sans",system-ui,sans-serif; }
.vdo * { box-sizing:border-box; }
.vdo-wrap { max-width:1440px; margin:auto; padding:30px 5% 70px; }
.vdo-head { display:flex; justify-content:space-between; align-items:flex-start; gap:18px; margin-bottom:24px; flex-wrap:wrap; }
.vdo-head h1 { margin:0; font-size:clamp(26px,3vw,36px); color:#7a0b14; letter-spacing:-.04em; }
.vdo-head p { margin:7px 0 0; color:#85666a; }
.vdo-actions { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.vdo-btn,.vdo-select { min-height:42px; border:1px solid #f0d5d8; border-radius:11px; background:#fff; color:#542a30; padding:0 13px; font:600 13px inherit; }
.vdo-btn { display:inline-flex; align-items:center; gap:8px; cursor:pointer; }
.vdo-btn.primary { background:linear-gradient(135deg,#e11d2e,#b3121f); border-color:transparent; color:#fff; }
.vdo-btn:disabled { opacity:.6; cursor:wait; }
.vdo-alert { padding:13px 16px; border-radius:12px; margin-bottom:18px; background:#fff0f1; border:1px solid #f2c8cc; color:#9c1723; }
.vdo-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:15px; margin-bottom:20px; }
.vdo-card { background:#fff; border:1px solid #f0d9dc; border-radius:17px; padding:19px; box-shadow:0 15px 30px -28px rgba(122,11,20,.45); min-width:0; }
.vdo-kpi-top { display:flex; justify-content:space-between; align-items:center; gap:10px; color:#84676b; font-size:13px; font-weight:700; }
.vdo-icon { width:39px; height:39px; display:grid; place-items:center; border-radius:12px; background:#ffffff; color:#cf1d2c; }
.vdo-value { margin:13px 0 4px; font-size:clamp(24px,2.4vw,31px); font-weight:850; letter-spacing:-.04em; color:#7a0b14; }
.vdo-sub { color:#987d80; font-size:12px; }
.vdo-main { display:grid; grid-template-columns:minmax(0,1.55fr) minmax(280px,.9fr); gap:18px; margin-bottom:18px; }
.vdo-section-title { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:17px; }
.vdo-section-title h2 { margin:0; color:#63232b; font-size:17px; }
.vdo-section-title span { color:#987d80; font-size:12px; }
.vdo-bars { height:230px; display:flex; align-items:flex-end; gap:clamp(4px,1vw,12px); padding:12px 2px 0; border-bottom:1px solid #f1dfe1; }
.vdo-bar-col { flex:1; min-width:0; height:100%; display:flex; flex-direction:column; justify-content:flex-end; align-items:center; gap:7px; }
.vdo-bar-track { height:190px; width:100%; display:flex; align-items:flex-end; justify-content:center; }
.vdo-bar { width:min(30px,70%); min-height:3px; border-radius:7px 7px 2px 2px; background:linear-gradient(180deg,#f15a66,#bd1423); transition:height .25s ease; }
.vdo-bar-label { color:#987d80; font-size:10px; white-space:nowrap; }
.vdo-legend { display:flex; gap:15px; flex-wrap:wrap; color:#85666a; font-size:12px; margin-top:14px; }
.vdo-dot { display:inline-block; width:8px; height:8px; border-radius:50%; background:#d51f30; margin-right:6px; }
.vdo-status-list { display:flex; flex-direction:column; gap:14px; }
.vdo-status-row { display:grid; grid-template-columns:105px 1fr 35px; gap:10px; align-items:center; font-size:12px; color:#76565b; }
.vdo-track { height:9px; background:#fff0f1; border-radius:99px; overflow:hidden; }
.vdo-fill { height:100%; background:linear-gradient(90deg,#ed5260,#b3121f); border-radius:99px; }
.vdo-lower { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:18px; }
.vdo-metric { display:flex; justify-content:space-between; gap:12px; padding:12px 0; border-bottom:1px solid #f7e8e9; }
.vdo-metric:last-child { border-bottom:0; }
.vdo-metric strong { color:#7a0b14; }
.vdo-metric span { color:#86696d; font-size:13px; }
.vdo-links { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px; }
.vdo-link { display:flex; align-items:center; gap:8px; min-height:42px; padding:10px; border:1px solid #f1dcdf; border-radius:10px; color:#7b2730; font-size:12px; font-weight:700; background:#fffafa; }
.vdo-link:hover { border-color:#e11d2e; background:#fff2f3; }
.vdo-empty { color:#987d80; font-size:13px; padding:18px 0; }
.vdo-loading { display:flex; align-items:center; gap:10px; color:#896c70; padding:40px 0; }
@media(max-width:1050px){.vdo-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.vdo-lower{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.vdo-main{grid-template-columns:1fr}.vdo-lower{grid-template-columns:1fr}.vdo-wrap{padding:22px 16px 50px}.vdo-head{align-items:stretch}}
@media(max-width:430px){.vdo-grid{grid-template-columns:1fr 1fr;gap:9px}.vdo-card{padding:13px}.vdo-value{font-size:22px}.vdo-status-row{grid-template-columns:88px 1fr 25px}}
.vdo-head { position:relative; overflow:hidden; align-items:center; padding:28px 30px; border-radius:24px; color:#fff; background:linear-gradient(120deg,#ef2b3d,#b81425 55%,#6f0c16); box-shadow:0 18px 40px rgba(162,15,27,.2); }
.vdo-head::after { content:""; position:absolute; width:280px; height:280px; border-radius:50%; right:-70px; top:-150px; background:rgba(255,255,255,.09); }
.vdo-head > * { position:relative; z-index:1; }
.vdo .vdo-head h1 { color:#fff; }
.vdo .vdo-head p { color:#ffe1e4; }
.vdo-head .vdo-select { display:inline-flex; align-items:center; }
.vdo-head input { border:0; background:transparent; font:inherit; color:inherit; }
.vdo-head .vdo-btn.primary { background:#fff; color:#b3121f; }
.vdo-card { border-radius:20px; box-shadow:0 10px 30px rgba(90,16,26,.06); }
.vdo-grid .vdo-card { position:relative; overflow:hidden; border-top:4px solid var(--c); transition:transform .2s, box-shadow .2s; }
.vdo-grid .vdo-card:hover { transform:translateY(-4px); box-shadow:0 18px 34px rgba(90,16,26,.12); }
.vdo-grid .vdo-icon { color:var(--c); background:color-mix(in srgb,var(--c) 12%,#fff); width:44px; height:44px; border-radius:14px; }
.vdo-grid .vdo-value { color:#3b1f23; overflow-wrap:anywhere; }
.vdo-bar-col { position:relative; border-radius:8px; }
.vdo-bar-col:hover { background:#fff3f4; }
.vdo-bar-col:hover .vdo-bar { filter:brightness(1.15); }
.vdo-bar-label { height:13px; }
.vdo-donut-wrap { display:flex; flex-direction:column; align-items:center; gap:20px; }
.vdo-donut { width:170px; height:170px; border-radius:50%; display:grid; place-items:center; }
.vdo-donut div { width:118px; height:118px; border-radius:50%; background:#fff; display:flex; flex-direction:column; align-items:center; justify-content:center; }
.vdo-donut strong { font-size:28px; color:#3b1f23; }
.vdo-donut span { font-size:11px; color:#987d80; }
.vdo-status-list { width:100%; gap:11px; }
.vdo-status-row { display:flex; font-size:13px; text-transform:capitalize; }
.vdo-status-row i { width:10px; height:10px; border-radius:3px; flex:none; }
.vdo-status-row span { flex:1; }
.vdo-lower .vdo-card { display:flex; flex-direction:column; }
.vdo-lower .vdo-link { justify-content:center; margin-top:auto; }
.vdo-section-title h2 { display:flex; align-items:center; gap:9px; }
.vdo-section-title h2::before { content:""; width:4px; height:18px; border-radius:4px; background:#e11d2e; }
.vdo-link { transition:transform .15s, background .15s; text-decoration:none; }
.vdo-link:hover { transform:translateY(-2px); }
.vdo-rank { display:flex; align-items:center; gap:12px; padding:11px 0; }
.vdo-rank b { width:30px; height:30px; flex:none; display:grid; place-items:center; border-radius:10px; background:#ffffff; color:#b3121f; font-size:12px; }
.vdo-rank div { flex:1; min-width:0; font-size:13px; }
.vdo-rank .vdo-track { height:6px; margin-top:6px; }
.vdo-rank strong { font-size:13px; color:#7a0b14; white-space:nowrap; }
.vdo-btn:focus-visible,.vdo-link:focus-visible { outline:3px solid rgba(225,29,46,.4); outline-offset:2px; }
.vdo-spin { animation:vdo-spin .9s linear infinite; }
@keyframes vdo-spin { to { transform:rotate(360deg); } }
@media(max-width:760px){.vdo-head{padding:22px 18px}}
@media(prefers-reduced-motion:reduce){.vdo *{animation:none!important;transition:none!important}}
`;

const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const number = (value) => Number(value || 0).toLocaleString("en-IN");
const todayISO = () => istDate();
const startISO = () => new Date(Date.parse(istDate() + "T00:00:00Z") - 29 * 86400000).toISOString().slice(0,10);
const REFRESH_MS = 60 * 1000;
const statusColors = { delivered: "#16a05d", cancelled: "#d91f30", pending: "#e9a100", confirmed: "#2b6fd6", processing: "#7b4ddb", shipped: "#0e9aa7", out_for_delivery: "#f06a1d" };
const spare = ["#8a5a62", "#c2417a", "#5c7c2f", "#4b5bbd"];

function Metric({ icon: Icon, label, value, note, color }) {
  return <article className="vdo-card" style={{ "--c": color }}>
    <div className="vdo-kpi-top"><span>{label}</span><span className="vdo-icon"><Icon size={19}/></span></div>
    <div className="vdo-value">{value}</div>
    <div className="vdo-sub">{note}</div>
  </article>;
}

export default function AdminOverview() {
  const { can } = useAdminPermissions();
  const [from, setFrom] = useState(startISO);
  const [to, setTo] = useState(todayISO);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);
  const requestRef = useRef(null);

  const load = useCallback(async (quiet = false) => {
    if (!from || !to || from > to || to > todayISO() ||
        (Date.parse(to) - Date.parse(from)) / 86400000 + 1 > 366) {
      requestRef.current?.abort();
      setError("Select a valid date range of up to 366 days.");
      setLoading(false);
      setRefreshing(false);
      return;
    }
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    quiet ? setRefreshing(true) : setLoading(true);
    setError("");
    try {
      const result = await apiRequest(`/reports/summary?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`, { signal: controller.signal });
      if (controller.signal.aborted) return;
      if (!result.reconciliation) throw new Error("Install the Phase 5 backend reports files first.");
      setData(result);
      setUpdatedAt(new Date());
    } catch (err) {
      if (!controller.signal.aborted) setError(err.message || "Unable to load dashboard analytics.");
    } finally {
      if (!controller.signal.aborted) { setLoading(false); setRefreshing(false); }
    }
  }, [from, to]);

  useEffect(() => { load(); return () => requestRef.current?.abort(); }, [load]);

  // Auto-refresh every minute. Skips while the tab is hidden and catches up on return.
  useEffect(() => {
    const refresh = () => { if (!document.hidden) load(true); };
    const timer = setInterval(refresh, REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [load]);

  const sales = data?.sales || {};
  const products = data?.products || {};
  const cod = data?.cod_collections || {};
  const statuses = data?.order_statuses || [];
  const daily = data?.daily_sales || [];
  const reconciliation = data?.reconciliation || {};
  const applied = data?.filters;
  const delivery = data?.delivery || [];
  const topProducts = data?.top_products || [];

  const maxSales = useMemo(() => Math.max(1, ...daily.map(x => Number(x.order_value || 0))), [daily]);
  const pendingOrders = statuses.filter(x => !["delivered", "cancelled"].includes(String(x.status || "").toLowerCase())).reduce((n,x) => n + Number(x.total || 0), 0);


  const slices = statuses.map((item, i) => ({
    name: String(item.status || "Unknown"),
    total: Number(item.total || 0),
    color: statusColors[String(item.status || "").toLowerCase()] || spare[i % spare.length]
  }));
  const statusTotal = slices.reduce((n, x) => n + x.total, 0);
  let running = 0;
  const donut = statusTotal
    ? `conic-gradient(${slices.map(x => { const start = running; running += x.total / statusTotal * 100; return `${x.color} ${start}% ${running}%`; }).join(", ")})`
    : "#fff0f1";
  const labelStep = Math.max(1, Math.ceil(daily.length / 8));
  const maxUnits = Math.max(1, ...topProducts.map(p => Number(p.units_sold || 0)));

  return <div className="vdo">
    <style>{styles}</style>
    <Navbar admin />
    <main className="vdo-wrap">
      <header className="vdo-head">
        <div><h1>Business Overview</h1><p>Your store performance at a glance.</p>
          <p style={{fontSize:12}}>Auto-refreshes every minute{updatedAt ? ` · Last updated ${updatedAt.toLocaleTimeString("en-IN", {timeZone:"Asia/Kolkata"}) + " IST"}` : ""}</p></div>
        <div className="vdo-actions">
          <label className="vdo-select"><CalendarDays size={14} style={{verticalAlign:"middle",marginRight:7}}/><input aria-label="From date" type="date" value={from} max={to} onChange={e=>setFrom(e.target.value)} /></label>
          <label className="vdo-select"><span style={{marginRight:7}}>To</span><input aria-label="To date" type="date" value={to} min={from} max={todayISO()} onChange={e=>setTo(e.target.value)} /></label>
          <button className="vdo-btn primary" onClick={()=>load(true)} disabled={refreshing}><RefreshCw size={15} className={refreshing ? "vdo-spin" : ""}/>{refreshing ? "Refreshing" : "Refresh"}</button>
        </div>
      </header>

      {error && <div className="vdo-alert"><AlertTriangle size={16} style={{verticalAlign:"middle",marginRight:8}}/>{error}{data ? " Showing the last loaded date range." : ""} <button className="vdo-btn" onClick={()=>load()}>Retry</button></div>}
      {loading && !data ? <div className="vdo-loading"><RefreshCw size={18}/> Loading business analytics…</div> : data ? <>
        <section className="vdo-grid">
          <Metric icon={Wallet} label="Net recorded receipts" color="#16a05d" value={money(reconciliation.net_received)} note="Gross receipts minus completed refunds"/>
          <Metric icon={ShoppingBag} label="Total orders" color="#2b6fd6" value={number(sales.total_orders)} note={`${number(pendingOrders)} not yet delivered or cancelled`}/>
          <Metric icon={TrendingUp} label="Average order value" color="#7b4ddb" value={money(sales.average_order_value)} note="Excludes cancelled and replacement orders"/>
          <Metric icon={XCircle} label="Cancelled orders" color="#d91f30" value={number(sales.cancelled_orders)} note="Current cancelled status for orders in period"/>
        </section>

        <section className="vdo-main">
          <article className="vdo-card">
            <div className="vdo-section-title"><h2>Sales trend</h2><span>Order value by day</span></div>
            {daily.length ? <div className="vdo-bars">
              {daily.map((day,i)=><div className="vdo-bar-col" key={`${day.date}-${i}`} title={`${day.date}: ${money(day.order_value)} · ${day.total_orders} orders`}>
                <div className="vdo-bar-track"><div className="vdo-bar" style={{height:`${Number(day.order_value || 0) > 0 ? Math.max(2, Number(day.order_value || 0) / maxSales * 100) : 0}%`}}/></div>
                <span className="vdo-bar-label">{i % labelStep === 0 ? String(day.date || "").slice(5, 10) : ""}</span>
              </div>)}
            </div> : <div className="vdo-empty">No sales data for this date range.</div>}
            <div className="vdo-legend"><span><i className="vdo-dot"/>Order value</span><span>Net recorded receipts: <strong>{money(reconciliation.net_received)}</strong></span></div>
          </article>

          <article className="vdo-card">
            <div className="vdo-section-title"><h2>Order status</h2><span>{number(sales.total_orders)} orders</span></div>
            {slices.length ? <div className="vdo-donut-wrap">
              <div className="vdo-donut" style={{background:donut}} aria-hidden="true"><div><strong>{number(statusTotal)}</strong><span>orders</span></div></div>
              <div className="vdo-status-list">{slices.map((x,i)=><div className="vdo-status-row" key={`${x.name}-${i}`}>
                <i style={{background:x.color}}/><span>{x.name.replaceAll("_"," ")}</span><strong>{number(x.total)}</strong>
              </div>)}</div>
            </div> : <div className="vdo-empty">No order status data.</div>}
          </article>
        </section>

        <section className="vdo-lower">
          <article className="vdo-card">
            <div className="vdo-section-title"><h2>Inventory</h2><Package size={18}/></div>
            <div className="vdo-metric"><span>Total products</span><strong>{number(products.total)}</strong></div>
            <div className="vdo-metric"><span>Published</span><strong>{number(products.published)}</strong></div>
            <div className="vdo-metric"><span>Unpublished</span><strong>{number(products.unpublished)}</strong></div>
            <div className="vdo-metric"><span>Low stock</span><strong>{number(products.low_stock)}</strong></div>
            <div className="vdo-metric"><span>Out of stock</span><strong>{number(products.out_of_stock)}</strong></div>
            {can("products", "view") && <Link className="vdo-link" to="/admin/products">Manage products <Boxes size={15}/></Link>}
          </article>

          <article className="vdo-card">
            <div className="vdo-section-title"><h2>Payments & COD</h2><Banknote size={18}/></div>
            <div className="vdo-metric"><span>Gross recorded payments</span><strong>{money(reconciliation.gross_received)}</strong></div>
            <div className="vdo-metric"><span>Razorpay gross receipts</span><strong>{money(reconciliation.online_received)}</strong></div>
            <div className="vdo-metric"><span>COD gross receipts</span><strong>{money(reconciliation.cod_received)}</strong></div>
            <div className="vdo-metric"><span>Completed refunds</span><strong>{money(reconciliation.completed_refunds)}</strong></div>
            <div className="vdo-metric"><span>COD verified</span><strong>{money(cod.verified_amount)}</strong></div>
            <div className="vdo-metric"><span>COD pending</span><strong>{money(cod.pending_amount)}</strong></div>
            <div className="vdo-metric"><span>Awaiting verification</span><strong>{number(cod.pending_verifications)}</strong></div>
            <div className="vdo-metric"><span>Cancelled order refund due</span><strong>{money(reconciliation.cancelled_refund_due)}</strong></div>
            <div className="vdo-metric"><span>Orders needing reconciliation</span><strong>{number(reconciliation.issue_orders)}</strong></div>
            {can("payments_cod", "view") && <Link className="vdo-link" to="/admin/cod-collections">Review COD collections <Wallet size={15}/></Link>}
          </article>

          <article className="vdo-card">
            <div className="vdo-section-title"><h2>Delivery performance</h2><Truck size={18}/></div>
            {delivery.length ? delivery.slice(0,5).map(staff=><div className="vdo-metric" key={staff.staff_id}>
              <span>{staff.full_name || staff.username}</span>
              <strong>{number(staff.delivered_orders)} / {number(staff.assigned_orders)}</strong>
            </div>) : <div className="vdo-empty">No delivery staff activity in this period.</div>}
            {can("reports", "view") && <Link className="vdo-link" to="/admin/delivery-staff-report">View staff report <Activity size={15}/></Link>}
          </article>
        </section>

        <section className="vdo-main" style={{marginTop:18}}>
          <article className="vdo-card">
            <div className="vdo-section-title"><h2>Top ordered products</h2><span>Non-cancelled commercial orders</span></div>
            {topProducts.length ? topProducts.map((p,i)=><div className="vdo-rank" key={`${p.product_id}-${i}`}>
              <b>{i+1}</b>
              <div>{p.product_name}<div className="vdo-track"><div className="vdo-fill" style={{width:`${Number(p.units_sold || 0)/maxUnits*100}%`}}/></div></div>
              <strong>{number(p.units_sold)} units</strong>
            </div>) : <div className="vdo-empty">No product sales in this period.</div>}
          </article>
          <article className="vdo-card">
            <div className="vdo-section-title"><h2>Quick actions</h2><Activity size={18}/></div>
            <div className="vdo-links">
              {can("products", "create") && <Link className="vdo-link" to="/admin/products/add"><Package size={15}/> Add product</Link>}
              {can("orders", "view") && <Link className="vdo-link" to="/admin/orders"><ShoppingBag size={15}/> View orders</Link>}
              {can("returns_replacements", "view") && <Link className="vdo-link" to="/admin/returns"><RotateCcw size={15}/> Returns</Link>}
              {can("reports", "view") && <Link className="vdo-link" to="/admin/reports"><TrendingUp size={15}/> Full reports</Link>}
              {can("audit_logs", "view") && <Link className="vdo-link" to="/admin/audit-logs"><CheckCircle2 size={15}/> Audit logs</Link>}
            </div>
            <p className="vdo-sub" style={{marginTop:15}}>Orders placed {applied?.from} to {applied?.to} (IST). Current ledger data, not bank settlements. Data refreshes every minute.</p>
          </article>
        </section>
      </> : <div className="vdo-empty">Report data unavailable. Retry after checking the date range.</div>}
    </main>
  </div>;
}