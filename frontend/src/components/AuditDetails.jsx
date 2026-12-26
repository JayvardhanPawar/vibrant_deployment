import { X } from "lucide-react";

// Never shown: private values and technical values
const SECRET = /password|token|secret|cookie|otp|hash|salt/i;
const TECHNICAL = /^(ip|ip_address|user_agent|request_id|session_id|headers|method|url|path|status_code|__v)$/i;

const LABELS = {
  id: "Record number", order_number: "Order number", customer_id: "Customer number",
  product_id: "Product number", product_name: "Product", total_amount: "Total amount",
  shipping_charge: "Delivery charge", stock: "Available stock", assigned_to: "Delivery person",
  created_at: "Created on", updated_at: "Last updated", is_active: "Active",
};

const words = (text) => String(text ?? "")
  .replace(/([a-z])([A-Z])/g, "$1 $2")
  .replace(/[_-]+/g, " ")
  .trim().toLowerCase();
const sentence = (text) => words(text).replace(/^./, (c) => c.toUpperCase());
const label = (key) => LABELS[key] || sentence(key).replace(/\bid\b/gi, "number");

// Turns JSON text into normal data
const parse = (value) => {
  if (typeof value !== "string") return value;
  const text = value.trim();
  if (!/^[[{]/.test(text)) return value;
  try { return JSON.parse(text); } catch { return value; }
};

const isEmpty = (v) => v == null || v === "" || (typeof v === "object" && !Object.keys(v).length);
const entriesOf = (obj) => Object.entries(obj).filter(([k]) => !SECRET.test(k) && !TECHNICAL.test(k));

const simple = (value, key = "") => {
  if (isEmpty(value)) return "Not set";
  if (typeof value === "boolean" || (/^is_/i.test(key) && /^[01]$/.test(String(value)))) {
    return Number(value) ? "Yes" : "No";
  }
  const isMoney = /amount|subtotal|price|charge|total/i.test(key) && !/count|items|quantity|qty|_id/i.test(key);
  if (isMoney && !Number.isNaN(Number(value))) {
    return `₹${Number(value).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  const text = String(value);
  if (/^\d{4}-\d{2}-\d{2}($|[T ])/.test(text) && !Number.isNaN(Date.parse(text))) {
    const time = text.length > 10 ? { timeStyle: "short" } : {};
    return new Date(text).toLocaleString("en-IN", { dateStyle: "medium", ...time });
  }
  // Status words like "out_for_delivery" become "Out for delivery"
  return /^[a-z]+([_-][a-z]+)*$/.test(text) ? sentence(text) : text;
};

// Shows any value (also lists and nested data) as normal readable lines
function Value({ value, name }) {
  const data = parse(value);
  if (isEmpty(data) || typeof data !== "object") return <b>{simple(data, name)}</b>;
  if (Array.isArray(data)) {
    return data.map((item, i) => (
      <div key={i} style={{ marginBottom: 6 }}>
        {typeof item === "object" && item && <small>Item {i + 1}</small>}
        <Value value={item} name={name} />
      </div>
    ));
  }
  return entriesOf(data).map(([k, v]) => (
    <div key={k} style={{ marginBottom: 4 }}>
      <small>{label(k)}</small>
      <Value value={v} name={k} />
    </div>
  ));
}

const toObject = (raw) => {
  const data = parse(raw);
  if (isEmpty(data)) return {};
  return Object.fromEntries(entriesOf(typeof data === "object" && !Array.isArray(data) ? data : { details: data }));
};

// Removes any JSON code written inside a description
export const plainText = (text) => String(text || "").replace(/[{[]\s*["{][\s\S]*[}\]]/, "").replace(/[\s:,-]+$/, "");

function Details({ title, help, data }) {
  return (
    <section className="al-section">
      <div className="al-section-title"><div><strong>{title}</strong><div className="al-section-help">{help}</div></div></div>
      <div className="al-snapshot">
        {Object.entries(data).map(([k, v]) => (
          <div className="al-snapshot-item" key={k}><small>{label(k)}</small><Value value={v} name={k} /></div>
        ))}
      </div>
    </section>
  );
}

export default function AuditDetails({ log, onClose }) {
  const before = toObject(log.old_values);
  const after = toObject(log.new_values);
  const extra = toObject(log.metadata);
  const hasBefore = Object.keys(before).length > 0;
  const hasAfter = Object.keys(after).length > 0;
  const viewed = /view|read|access|download/i.test(log.action || "");
  const changed = Object.keys({ ...before, ...after })
    .filter((k) => JSON.stringify(parse(before[k])) !== JSON.stringify(parse(after[k])));

  const who = log.actor_name || "System";
  const record = log.entity_label || `${sentence(log.entity_type || "record")}${log.entity_id != null ? ` #${log.entity_id}` : ""}`;
  const when = log.created_at
    ? new Date(log.created_at).toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" })
    : "Time not recorded";

  let body;
  if (viewed) {
    body = hasBefore || hasAfter
      ? <Details title="Information seen" help="These details were opened. Nothing was changed by viewing." data={{ ...before, ...after }} />
      : <p className="al-section-help">This record was only opened. The details seen were not saved.</p>;
  } else if (hasBefore && hasAfter) {
    body = (
      <section className="al-section">
        <div className="al-section-title"><strong>What changed?</strong></div>
        {changed.length ? (
          <div className="al-change-list">
            {changed.map((k) => (
              <div className="al-change" key={k}>
                <div className="al-change-name">{label(k)}</div>
                <div className="al-change-values">
                  <div className="al-change-value"><small>Before</small><Value value={before[k]} name={k} /></div>
                  <div className="al-change-value"><small>After</small><Value value={after[k]} name={k} /></div>
                </div>
              </div>
            ))}
          </div>
        ) : <p className="al-section-help">No difference was found.</p>}
      </section>
    );
  } else if (hasAfter) {
    body = <Details title="New details" help="Information saved in this activity." data={after} />;
  } else if (hasBefore) {
    body = <Details title="Earlier details" help="Information as it was before this activity." data={before} />;
  } else {
    body = <p className="al-section-help">No extra details were saved for this activity.</p>;
  }

  return (
    <div className="al-overlay" onClick={onClose}>
      <section className="al-drawer" role="dialog" aria-modal="true" aria-label="Activity details" onClick={(e) => e.stopPropagation()}>
        <div className="al-drawer-head">
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.5, opacity: 0.85 }}>ACTIVITY DETAILS</div>
            <h2 style={{ margin: "6px 0 0", fontSize: 20 }}>{sentence(log.action)}: {record}</h2>
          </div>
          <button type="button" className="al-btn" aria-label="Close" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="al-drawer-body">
          <p style={{ lineHeight: 1.6, fontSize: 16, marginTop: 0 }}>{plainText(log.description) || `Activity on ${record}.`}</p>
          <div className="al-facts">
            <div className="al-fact"><div className="al-muted">Who did it</div><strong>{who}</strong><div className="al-muted">{sentence(log.actor_type || "system")}</div></div>
            <div className="al-fact"><div className="al-muted">When</div><strong>{when}</strong></div>
            <div className="al-fact"><div className="al-muted">Where</div><strong>{sentence(log.module || "Not recorded")}</strong><div className="al-muted">{record}</div></div>
          </div>
          {body}
          {Object.keys(extra).length > 0 && <Details title="More information" help="Other details saved with this activity." data={extra} />}
        </div>
      </section>
    </div>
  );
}