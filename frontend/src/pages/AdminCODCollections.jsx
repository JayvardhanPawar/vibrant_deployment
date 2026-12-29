import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";
import Navbar from "../components/Navbar";
import useAdminPermissions from "../hooks/useAdminPermissions";
import { downloadCsv } from "../utils/reportCsv";

const money = value =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;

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

const dateTime = formatISTDateTime;

const statusLabel = value => (value === "submitted" ? "Pending" : value || "—");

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
.cod-tabs{display:flex;gap:3px;flex-wrap:wrap;background:var(--soft);padding:4px;border-radius:11px}
.cod-tabs button{border:0;background:transparent;border-radius:8px;padding:8px 13px;font:inherit;font-weight:700;color:var(--muted);cursor:pointer}
.cod-tabs button.active{background:var(--red);color:#fff}
.cod-search{width:320px;max-width:100%;padding:10px 13px;border:1px solid var(--line);border-radius:10px;font:inherit;background:#fff}
.cod-search:focus,.cod-review textarea:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}

.cod-dates{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap;padding:12px;border-bottom:1px solid var(--line)}
.cod-field{display:flex;flex-direction:column;gap:5px;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.cod-field input,.cod-field select{height:40px;min-width:160px;padding:0 11px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font:14px "DM Sans",system-ui,sans-serif}
.cod-field input:focus,.cod-field select:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}
.cod-quick{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto}
.cod-quick button{height:40px;border:1px solid var(--line);background:#fff;border-radius:10px;padding:0 13px;font:inherit;font-size:13px;font-weight:700;color:var(--muted);cursor:pointer}
.cod-quick button.active{background:var(--red);border-color:var(--red);color:#fff}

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
 .cod-controls,.cod-search,.cod-field,.cod-field input{width:100%}
 .cod-quick{margin-left:0}
 .cod-columns{display:none}
 .cod-row{grid-template-columns:minmax(0,1fr) auto auto 14px;gap:9px;padding:0 13px}
 .cod-hide-sm{display:none}
 .cod-details{padding:12px}
 .cod-actions,.cod-actions .cod-btn{width:100%}
}
`;

function DetailGroup({ title, rows }) {
  return (
    <div className="cod-group">
      <h3>{title}</h3>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value || "—"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function AdminCODCollections() {
  const { can } = useAdminPermissions();
  const canEditCollections = can("payments_cod", "edit");
  const [collections, setCollections] = useState([]);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [dateBasis, setDateBasis] = useState("created_at");
  const [to, setTo] = useState("");
  const [notes, setNotes] = useState({});
  const [noteError, setNoteError] = useState(null);
  const [busy, setBusy] = useState(null);
  const [expanded, setExpanded] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiRequest("/delivery/admin/collections?status=all");
      setCollections(data.collections || []);
      setError("");
    } catch (e) {
      setError(e.message || "Unable to load COD collections");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Filter by the selected submission or verification/rejection event date (IST).
  const dated = useMemo(
    () =>
      collections.filter(item => {
        if (dateBasis === "verified_at" && item.collection_status !== "verified") return false;
        if (dateBasis === "rejected_at" && item.collection_status !== "rejected") return false;
        if (!from && !to) return true;
        const day = getISTDateKey(item[dateBasis]);
        return day !== "" && (!from || day >= from) && (!to || day <= to);
      }),
    [collections, from, to, dateBasis]
  );

  const counts = useMemo(
    () => ({
      submitted: dated.filter(x => x.collection_status === "submitted"),
      verified: dated.filter(x => x.collection_status === "verified"),
      rejected: dated.filter(x => x.collection_status === "rejected")
    }),
    [dated]
  );

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (status === "all" ? dated : counts[status] || []).filter(item =>
      [
        item.order_number,
        item.customer_name,
        item.customer_email,
        item.customer_mobile,
        item.delivery_staff_name,
        item.delivery_staff_username,
        item.transaction_reference
      ].some(value => String(value || "").toLowerCase().includes(q))
    );
  }, [dated, counts, status, search]);

  const total = list => list.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  function exportCollections() {
    const csvAmount = value => value == null || value === "" || !Number.isFinite(Number(value)) ? "" : Number(value);
    downloadCsv(`vib-cod-${dateBasis}-${from || "all"}-to-${to || "all"}.csv`, [
      ["COD collection attempts (IST)", "Date basis", dateBasis, "From", from || "All", "To", to || "All", "Status", status],
      ["Verified collections are not additional revenue; rejected attempts are not receipts."], [],
      ["Order", "Collection ID", "Staff", "Method", "Order total", "Collection amount", "Collection status", "Order payment status", "Transaction reference", "Submitted (IST)", "Verified (IST)", "Rejected (IST)"],
      ...visible.map(x => [x.order_number, String(x.id), x.delivery_staff_name, x.collection_method, csvAmount(x.total_amount), csvAmount(x.amount), x.collection_status, x.payment_status,
        x.transaction_reference, dateTime(x.created_at), dateTime(x.verified_at), dateTime(x.rejected_at)])
    ]);
  }

  async function review(item, action) {
    const note = String(notes[item.id] || "").trim();

    if (action === "reject" && !note) {
      setNoteError(item.id);
      return;
    }

    const prompt =
      action === "verify"
        ? `Confirm you have checked the actual cash receipt or bank/UPI credit for ${item.order_number} of ${money(item.amount)}. Verification marks the order payment as Paid. Do not verify based only on a screenshot.`
        : `Reject COD collection for ${item.order_number}? The order payment will remain Pending.`;

    if (!window.confirm(prompt)) return;

    setBusy(item.id);
    setNoteError(null);
    setError("");
    setMessage("");

    try {
      const result = await apiRequest(
        `/delivery/admin/collections/${item.id}/${action}`,
        {
          method: "PATCH",
          body: JSON.stringify({ verification_note: note })
        }
      );
      setMessage(result.message || `Collection ${action === "verify" ? "verified" : "rejected"} successfully.`);
      setNotes(old => ({ ...old, [item.id]: "" }));
      await load();
    } catch (e) {
      setError(e.message || "Unable to review collection");
    } finally {
      setBusy(null);
    }
  }

  const filters = [
    ["all", "All", "Collection attempts", dated],
    ["submitted", "Pending", "Awaiting verification", counts.submitted],
    ["verified", "Verified", "Verified", counts.verified],
    ["rejected", "Rejected", "Rejected", counts.rejected]
  ];

  const today = getISTDateKey(new Date());
  const daysAgo = n => getISTDateKey(new Date(Date.now() - n * 24 * 60 * 60 * 1000));
  const ranges = [
    ["All time", "", ""],
    ["Today", today, today],
    ["Last 7 days", daysAgo(6), today],
    ["Last 30 days", daysAgo(29), today]
  ];

  return (
    <div className="cod">
      <style>{css}</style>
      <Navbar admin />
      <main className="cod-wrap">
        <header className="cod-head">
          <div>
            <span className="cod-eyebrow">PAYMENT CONTROL</span>
            <h1>COD Collection Verification</h1>
            <p>Confirm actual receipt before verification. Pending and rejected attempts are not revenue.</p>
          </div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <button type="button" className="cod-refresh" onClick={exportCollections} disabled={loading || !!error}>Export CSV</button>
            <button type="button" className="cod-refresh" onClick={load} disabled={loading}>{loading ? "Refreshing…" : "↻ Refresh"}</button>
          </div>
        </header>

        <section className="cod-stats" aria-label="COD collection summary">
          {filters.map(([value, , title, list]) => (
            <button
              key={value}
              type="button"
              className={`cod-stat ${value} ${status === value ? "active" : ""}`}
              aria-pressed={status === value}
              onClick={() => setStatus(value)}
            >
              <span>{title}</span>
              <strong>{money(total(list))}</strong>
              <small>{list.length} {list.length === 1 ? "record" : "records"}</small>
            </button>
          ))}
        </section>

        {error && <p className="cod-alert" role="alert">{error}</p>}
        {message && <p className="cod-success" role="status">{message}</p>}

        <section className="cod-panel">
          <div className="cod-controls">
            <div className="cod-tabs" role="tablist" aria-label="Collection status">
              {filters.map(([value, label, , list]) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={status === value}
                  className={status === value ? "active" : ""}
                  onClick={() => setStatus(value)}
                >
                  {label} ({list.length})
                </button>
              ))}
            </div>
            <input
              type="search"
              className="cod-search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search order, customer, staff or UPI reference…"
              aria-label="Search COD collections"
            />
          </div>

          <div className="cod-dates">
            <label className="cod-field">
              Date basis (IST)
              <select value={dateBasis} onChange={e => {setDateBasis(e.target.value);setStatus("all");}}>
                <option value="created_at">Submitted date</option>
                <option value="verified_at">Verified date</option>
                <option value="rejected_at">Rejected date</option>
              </select>
            </label>
            <label className="cod-field">
              From date
              <input type="date" value={from} max={to || undefined} onChange={event => setFrom(event.target.value)} />
            </label>
            <label className="cod-field">
              To date
              <input type="date" value={to} min={from || undefined} onChange={event => setTo(event.target.value)} />
            </label>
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
            </div>
          </div>

          {loading && !collections.length ? (
            <p className="cod-empty">Loading COD collections…</p>
          ) : !visible.length ? (
            <p className="cod-empty">
              {search ? "No collections match your search." : "No COD collection records in this view."}
            </p>
          ) : (
            <>
              <div className="cod-row cod-columns" aria-hidden="true">
                <span>Order</span>
                <span className="cod-hide-sm">Customer</span>
                <span className="cod-hide-md">Submitted</span>
                <span className="cod-hide-md">Method</span>
                <span>Status</span>
                <span className="cod-amount">Amount</span>
                <span />
              </div>

              {visible.map(item => {
                const isExpanded = expanded === item.id;
                return (
                  <article key={item.id} className={`cod-item ${isExpanded ? "open" : ""}`}>
                    <button
                      type="button"
                      className="cod-row cod-summary"
                      aria-expanded={isExpanded}
                      onClick={() => setExpanded(isExpanded ? null : item.id)}
                    >
                      <span className="cod-cell cod-order">
                        {item.order_number || `Order #${item.order_id}`}
                      </span>
                      <span className="cod-cell cod-hide-sm">{item.customer_name || "—"}</span>
                      <span className="cod-cell cod-muted cod-hide-md">{dateTime(item.created_at)}</span>
                      <span className="cod-cell cod-method cod-hide-md">{item.collection_method || "—"}</span>
                      <span className="cod-status">
                        <span className={`cod-badge ${item.collection_status}`}>
                          {statusLabel(item.collection_status)}
                        </span>
                      </span>
                      <span className="cod-amount">{money(item.amount)}</span>
                      <span className="cod-chevron" aria-hidden="true" />
                    </button>

                    {isExpanded && (
                      <div className="cod-details">
                        <div className="cod-groups">
                          <DetailGroup
                            title="Customer"
                            rows={[
                              ["Name", item.customer_name],
                              ["Email", item.customer_email],
                              ["Mobile", item.customer_mobile]
                            ]}
                          />
                          <DetailGroup
                            title="Collection"
                            rows={[
                              ["Amount", money(item.amount)],
                              ["Method", item.collection_method?.toUpperCase()],
                              ["UPI reference", item.transaction_reference],
                              ["Delivery staff", item.delivery_staff_name || item.delivery_staff_username],
                              ["Submitted", dateTime(item.created_at)],
                              ...(item.collection_status === "verified"
                                ? [["Verified at", dateTime(item.verified_at)]]
                                : []),
                              ...(item.collection_status === "rejected"
                                ? [["Rejected at", dateTime(item.rejected_at)]]
                                : [])
                            ]}
                          />
                          <DetailGroup
                            title="Order"
                            rows={[
                              ["Order total", money(item.total_amount)],
                              ["Payment status", item.payment_status],
                              ["Order status", item.order_status],
                              ["Delivery status", item.shipping_status]
                            ]}
                          />
                        </div>

                        {item.collection_note && (
                          <div className="cod-note"><b>Delivery staff note</b>{item.collection_note}</div>
                        )}
                        {item.verification_note && (
                          <div className="cod-note"><b>Admin review note</b>{item.verification_note}</div>
                        )}

                        {item.collection_status === "submitted" && (
                          <div className="cod-review">
                            <textarea
                              aria-label={`Admin note for ${item.order_number}`}
                              placeholder="Optional note for verification; required reason for rejection"
                              value={notes[item.id] || ""}
                              onChange={event => {
                                setNotes(old => ({ ...old, [item.id]: event.target.value }));
                                setNoteError(null);
                              }}
                            />
                            {noteError === item.id && (
                              <p className="cod-field-error" role="alert">
                                Please enter a reason before rejecting this collection.
                              </p>
                            )}
                          </div>
                        )}

                        <div className="cod-footer">
                          {item.collection_status === "submitted" && canEditCollections && (
                            <div className="cod-actions">
                              <button
                                type="button"
                                className="cod-btn cod-verify"
                                disabled={busy !== null}
                                onClick={() => review(item, "verify")}
                              >
                                {busy === item.id ? "Processing…" : "Verify collection"}
                              </button>
                              <button
                                type="button"
                                className="cod-btn cod-reject"
                                disabled={busy !== null}
                                onClick={() => review(item, "reject")}
                              >
                                Reject collection
                              </button>
                            </div>
                          )}
                          <Link className="cod-link" to={`/admin/orders/${item.order_id}`}>
                            View order details →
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