const db = require("../db");

// These routes already write explicit, more accurate audit events.
const SKIP_PATHS = [
  /^\/api\/admin\/audit-logs(?:\/|$)/,
  /^\/api\/admin\/admins?(?:\/|$)/,
  /^\/api\/customer(?:\/|$)/,
  /\/(?:login|logout)$/,
  /\/notifications(?:\/read-all|\/\d+\/read)$/
];

const SAFE_FIELDS = new Set([
  "name", "description", "price", "mrp", "stock_quantity", "category",
  "brand", "model", "sku", "warranty", "is_published", "order_status",
  "shipping_status", "payment_status", "delivery_staff_id", "collection_status",
  "refund_status", "refund_amount", "return_status", "replacement_status",
  "inspection_result", "replacement_tracking_number", "replacement_courier",
  "is_active", "full_name", "status", "courier", "tracking_number"
]);

function classify(path) {
  if (/\/refunds?(?:\/|$)/i.test(path)) return "refunds";
  if (/\/collections?(?:\/|$)/i.test(path)) return "cod_collections";
  if (/\/spec-templates?(?:\/|$)/i.test(path)) return "products";
  if (/\/products?(?:\/|$)/i.test(path)) return "products";
  if (/\/customer(?:\/|$)/i.test(path)) return "customers";
  if (/\/returns?(?:\/|$)/i.test(path)) return "returns";
  if (/\/replacements?(?:\/|$)/i.test(path)) return "replacements";
  if (/\/staff(?:\/|$)|\/delivery\/me(?:\/|$)/i.test(path)) return "delivery_staff";
  if (/\/delivery(?:\/|$)/i.test(path)) return "delivery";
  if (/\/orders?(?:\/|$)/i.test(path)) return "orders";
  if (/\/admin\/(?:login|logout)/i.test(path)) return "admin";
  return "system";
}

function entityType(path, module) {
  if (/\/refunds?(?:\/|$)/i.test(path)) return "refund";
  if (/\/collections?(?:\/|$)/i.test(path)) return "cod_collection";
  if (/\/spec-templates?(?:\/|$)/i.test(path)) return "product_spec_template";
  if (/\/products?(?:\/|$)/i.test(path)) return "product";
  if (/\/returns?(?:\/|$)/i.test(path)) return "return";
  if (/\/replacements?(?:\/|$)/i.test(path)) return "replacement";
  if (/\/staff(?:\/|$)|\/delivery\/me(?:\/|$)/i.test(path)) return "delivery_staff";
  if (/\/orders?(?:\/|$)/i.test(path)) return "order";
  return module === "system" ? "system" : module.replace(/s$/, "");
}

function actionName(method, path) {
  const p = path.toLowerCase();
  if (/\/publish(?:\/|$)/.test(p)) return "visibility_changed";
  if (/\/delivery-status/.test(p)) return "delivery_status_changed";
  if (/\/assign(?:-replacement)?(?:\/|$)/.test(p)) return "assigned";
  if (/\/inspection/.test(p)) return "inspected";
  if (/\/replacement-tracking/.test(p)) return "tracking_updated";
  if (/\/review/.test(p)) return "reviewed";
  if (/\/verify/.test(p)) return "verified";
  if (/\/reject/.test(p)) return "rejected";
  if (/\/refund/.test(p)) return method === "POST" ? "created" : "updated";
  if (/\/collection/.test(p)) return "collection_updated";
  if (/\/status/.test(p)) return "status_changed";
  if (method === "DELETE") return "deleted";
  if (method === "POST") return "created";
  if (method === "PATCH" || method === "PUT") return "updated";
  return "changed";
}

function actorFor(req) {
  if (req.admin?.id != null) return { type: "admin", id: String(req.admin.id), name: req.admin.username || "Admin" };
  if (req.deliveryStaff?.id != null) return { type: "delivery", id: String(req.deliveryStaff.id), name: req.deliveryStaff.full_name || req.deliveryStaff.username || "Delivery staff" };
  if (req.customerId != null) return { type: "customer", id: String(req.customerId), name: "Customer" };
  return { type: "system", id: null, name: "System" };
}

function safeValues(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const safe = {};
  for (const [key, value] of Object.entries(body)) {
    if (!SAFE_FIELDS.has(key)) continue;
    if (value == null || ["string", "number", "boolean"].includes(typeof value)) {
      safe[key] = typeof value === "string" ? value.slice(0, 300) : value;
    }
  }
  return Object.keys(safe).length ? safe : null;
}

function getEntityId(req, payload) {
  const body = req.body || {};
  const data = payload?.data && typeof payload.data === "object" ? payload.data : payload;
  const id = req.params?.id ?? data?.id ?? data?.orderId ?? data?.order_id ??
    data?.returnId ?? data?.return_id ?? data?.product?.id ?? data?.order?.id ??
    data?.staff?.id ?? body?.id ?? body?.orderId ?? body?.returnId;
  return id == null ? null : String(id).slice(0, 100);
}

function getLabel(payload, entity) {
  const data = payload?.data && typeof payload.data === "object" ? payload.data : payload;
  const label = data?.order?.order_number || data?.order_number || data?.product?.name ||
    data?.product_name || data?.staff?.full_name || data?.full_name || data?.name ||
    data?.reference || data?.collection_number;
  return label == null ? null : String(label).slice(0, 180);
}

module.exports = function auditLogger(req, res, next) {
  const method = String(req.method || "").toUpperCase();
  const path = String(req.originalUrl || req.path || "").split("?")[0];
  if (!["POST", "PUT", "PATCH", "DELETE"].includes(method) || SKIP_PATHS.some((rule) => rule.test(path))) return next();

  const originalJson = res.json.bind(res);
  let handled = false;
  res.json = function auditedJson(payload) {
    if (handled || res.statusCode < 200 || res.statusCode >= 300 || payload?.success === false || payload?.error) {
      return originalJson(payload);
    }
    handled = true;
    const module = classify(path);
    const entity = entityType(path, module);
    const entityId = getEntityId(req, payload);
    // Do not create misleading "unknown" entity rows that cannot be found from a detail page.
    if (!entityId) return originalJson(payload);

    const actor = actorFor(req);
    const action = actionName(method, path);
    const newValues = safeValues(req.body);
    const metadata = { method, path };
    const insert = db.query(
      `INSERT INTO audit_logs
       (module, entity_type, entity_id, entity_label, action, actor_type, actor_id,
        actor_name, description, old_values, new_values, metadata, ip_address, user_agent, request_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?, ?, ?)`,
      [module, entity, entityId, getLabel(payload, entity), action, actor.type, actor.id,
       actor.name, `${entity.replace(/_/g, " ")} ${action.replace(/_/g, " ")}`.slice(0, 1000),
       newValues ? JSON.stringify(newValues) : null, JSON.stringify(metadata),
       String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "").split(",")[0].slice(0, 45) || null,
       String(req.headers["user-agent"] || "").slice(0, 500) || null,
       String(req.headers["x-request-id"] || "").slice(0, 100) || null]
    );
    Promise.resolve(insert).catch((error) => console.error("Audit log insert failed:", error.message)).finally(() => originalJson(payload));
    return res;
  };
  next();
};