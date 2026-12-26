const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const db = require("../db");

/**
 * Vib Ecom central audit middleware.
 *
 * Captures successful and failed API mutations, selected business-document reads,
 * before/after snapshots for supported entities, and inventory deltas caused by
 * order creation/cancellation/return inspection.
 *
 * This middleware intentionally does NOT store passwords, hashes, JWTs, cookies,
 * OTPs, full addresses, phone/email values, UPI payloads, bank details, payment
 * provider credentials, image blobs, or full invoice/challan snapshots.
 */

const EXPLICIT_AUDIT_SUCCESS_PATHS = [
  // These already write their own detailed audit events in their route handlers.
  /^\/api\/customer(?:\/|$)/i,
  /^\/api\/admin\/admins?(?:\/|$)/i
];

const NEVER_AUDIT_PATHS = [
  // Reading the audit log must not create another audit-log row.
  /^\/api\/admin\/audit-logs(?:\/|$)/i,
  // Static assets and health checks are not business operations.
  /^\/api\/(?:test-db|health)(?:\/|$)/i
];

const AUDITED_GET_PATHS = [
  // Document and payment flows that either create a record or expose a controlled document.
  /^\/api\/orders\/admin\/\d+\/challan$/i,
  /^\/api\/orders\/\d+\/invoice$/i,
  /^\/api\/delivery\/orders\/\d+\/upi-qr$/i,
  // Important access to order/refund details and operational reports.
  /^\/api\/orders\/admin\/\d+$/i,
  /^\/api\/orders\/\d+$/i,
  /^\/api\/delivery\/admin\/orders\/\d+\/refund$/i,
  /^\/api\/orders\/admin\/delivery-staff-report$/i
];

const SAFE_FIELDS = new Set([
  "id", "order_id", "order_item_id", "product_id", "customer_id", "payment_id",
  "return_id", "delivery_staff_id", "replacement_order_id", "replacement_for_order_id",
  "name", "description", "category", "brand", "model", "sku", "hsn_code",
  "gst_rate", "price_includes_gst", "price", "mrp", "stock_quantity", "warranty",
  "delivery_charge", "is_published", "refund_enabled", "replacement_enabled",
  "refund_days", "replacement_days", "is_new_arrival", "is_best_offer", "payment_availability", "display_order",
  "order_number", "order_status", "shipping_status", "payment_method", "payment_status",
  "subtotal", "shipping_charge", "total_amount", "quote_response", "quote_version",
  "quote_status", "response", "cancellation_reason", "cancellation_requested_at",
  "cancellation_reviewed_at", "quantity", "unit_price", "line_total", "delivery_total",
  "delivery_charge_per_unit", "collection_status", "delivery_status", "return_status",
  "request_type", "reason", "admin_note", "inspection_result", "inspection_note",
  "pickup_note", "handover_note", "replacement_status", "replacement_courier",
  "replacement_tracking_number", "refund_status", "refund_amount", "refund_method",
  "verification_note", "username", "role", "is_active", "can_view", "can_create",
  "can_edit", "can_delete", "module_key", "amount", "collection_method", "request_status",
  "merchant_name", "invoice_number", "document_status", "challan_number", "taxable_value",
  "tax_total", "cgst", "sgst", "igst", "grand_total", "amount_due", "draft_reasons",
  "refund_payment_method", "is_default", "status", "courier", "tracking_number", "type",
  "event_type", "title", "is_read", "read_at", "created_at", "updated_at", "issued_at",
  "generated_at", "submitted_at", "verified_at", "rejected_at", "completed_at", "shipped_at",
  "delivered_at", "assigned_by", "inspected_by", "verified_by", "rejected_by",
  "packing_started_at", "quote_expires_at", "replacement_delivery_staff_id"
]);

const SENSITIVE_KEY = /password|hash|token|secret|authorization|cookie|otp|upi|payload|account|ifsc|address|phone|mobile|email|gstin|transaction_reference|provider_payment_id|provider_order_id|image_data|image_type|snapshot|signature|card|cvv|refund_destination/i;

// All identifiers below are fixed source-code constants, never user input.
const SNAPSHOT_TARGETS = {
  product: { table: "products", key: "id" },
  order: { table: "orders", key: "id" },
  delivery_staff: { table: "delivery_staff", key: "id" },
  return: { table: "product_returns", key: "id" },
  replacement: { table: "product_returns", key: "id" },
  refund: { table: "refunds", key: "id" },
  cod_collection: { table: "cod_collections", key: "id" },
  cod_qr_request: { table: "cod_upi_qr_requests", key: "id" },
  tax_invoice: { table: "tax_invoices", key: "order_id" },
  delivery_challan: { table: "delivery_challans", key: "order_id" },
  product_spec_template: { table: "product_spec_templates", key: "id" },
  customer: { table: "customers", key: "id" },
  customer_address: { table: "customer_addresses", key: "id" },
  product_image: { table: "product_images", key: "product_id" },
  notification: { table: "admin_notifications", key: "id" },
  order_quote: { table: "order_shipping_quotes", key: "order_id" },
  payment: { table: "payments", key: "order_id" },
  cancellation_request: { table: "order_cancellation_requests", key: "id" },
  admin: { table: "admins", key: "id" }
};

function cleanPath(req) {
  return String(req.originalUrl || req.path || "").split("?")[0];
}
function firstValue(...values) {
  return values.find(value => value !== undefined && value !== null && value !== "") ?? null;
}
function safeSnapshot(value, maxLength = 10000) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const output = {};
  for (const [key, item] of Object.entries(value)) {
    if (!SAFE_FIELDS.has(key) || SENSITIVE_KEY.test(key)) continue;
    if (item === null || ["string", "number", "boolean"].includes(typeof item)) {
      output[key] = typeof item === "string" ? item.slice(0, 500) : item;
    } else if (Array.isArray(item)) {
      output[`${key}_count`] = item.length;
    } else if (typeof item === "object") {
      const nested = safeSnapshot(item, 2500);
      if (nested) output[key] = nested;
    }
  }
  if (!Object.keys(output).length) return null;
  const json = JSON.stringify(output);
  return json.length > maxLength ? { truncated: true, fields: Object.keys(output) } : output;
}
function payloadData(payload) {
  if (!payload || typeof payload !== "object") return {};
  if (payload.data && typeof payload.data === "object") return payload.data;
  return payload;
}
function classify(path) {
  const p = path.toLowerCase();
  if (/\/challan/.test(p)) return "delivery_challans";
  if (/\/invoice/.test(p)) return "invoices";
  if (/\/upi-qr|\/collections?(?:\/|$)/.test(p)) return "payments_cod";
  if (/\/refunds?(?:\/|$)|\/refund(?:\/|$)/.test(p)) return "refunds";
  if (/\/returns?(?:\/|$)|\/create-replacement|\/assign-replacement|\/replacement-tracking/.test(p)) {
    return /replacement/.test(p) ? "replacements" : "returns_replacements";
  }
  if (/\/replacements?(?:\/|$)/.test(p)) return "replacements";
  if (/\/staff(?:\/|$)|\/delivery\/me(?:\/|$)/.test(p)) return "delivery_staff";
  if (/\/delivery(?:\/|$)/.test(p)) return "delivery";
  if (/\/spec-templates?(?:\/|$)/.test(p)) return "products";
  if (/\/products?(?:\/|$)/.test(p)) return "products";
  if (/\/customer\/addresses?(?:\/|$)|\/customers?(?:\/|$)|\/customer\/me(?:\/|$)/.test(p)) return "customers";
  if (/\/notifications?(?:\/|$)/.test(p)) return "notifications";
  if (/\/admin\/admins?(?:\/|$)/.test(p)) return "admin_management";
  if (/\/orders?(?:\/|$)/.test(p)) return "orders";
  if (/\/(?:login|logout)(?:\/|$)/.test(p)) return "authentication";
  return "system";
}
function entityType(path, module) {
  const p = path.toLowerCase();
  if (/\/challan/.test(p)) return "delivery_challan";
  if (/\/invoice/.test(p)) return "tax_invoice";
  if (/\/upi-qr/.test(p)) return "cod_qr_request";
  if (/\/collections?(?:\/|$)/.test(p)) return "cod_collection";
  if (/\/refunds?(?:\/|$)|\/refund(?:\/|$)/.test(p)) return "refund";
  if (/\/returns?(?:\/|$)|\/create-replacement|\/assign-replacement|\/replacement-tracking/.test(p)) {
    return /replacement/.test(p) ? "replacement" : "return";
  }
  if (/\/replacements?(?:\/|$)/.test(p)) return "replacement";
  if (/\/staff(?:\/|$)|\/delivery\/me(?:\/|$)/.test(p)) return "delivery_staff";
  if (/\/spec-templates?(?:\/|$)/.test(p)) return "product_spec_template";
  if (/\/products?\/\d+\/images?(?:\/|$)/.test(p)) return "product_image";
  if (/\/products?(?:\/|$)/.test(p)) return "product";
  if (/\/customer\/addresses?(?:\/|$)/.test(p)) return "customer_address";
  if (/\/customer\/me(?:\/|$)|\/customers?(?:\/|$)/.test(p)) return "customer";
  if (/\/notifications?(?:\/|$)/.test(p)) return "notification";
  if (/\/admin\/admins?(?:\/|$)/.test(p)) return "admin";
  if (/\/orders?(?:\/|$)/.test(p)) return "order";
  if (/\/(?:login|logout)(?:\/|$)/.test(p)) return "session";
  return module === "system" ? "system" : module.replace(/s$/, "");
}
function routeId(path) {
  const patterns = [
    /\/orders\/admin\/returns\/(\d+)(?:\/|$)/i,
    /\/orders\/admin\/(\d+)(?:\/|$)/i,
    /\/delivery\/admin\/orders\/(\d+)(?:\/|$)/i,
    /\/delivery\/admin\/collections\/(\d+)(?:\/|$)/i,
    /\/delivery\/admin\/refunds\/(\d+)(?:\/|$)/i,
    /\/delivery\/admin\/staff\/(\d+)(?:\/|$)/i,
    /\/delivery\/(?:returns|replacements)\/(\d+)(?:\/|$)/i,
    /\/delivery\/orders\/(\d+)(?:\/|$)/i,
    /\/orders\/(\d+)\/(?:invoice|cancel|return|cancellation-request|quote-response)(?:\/|$)/i,
    /\/orders\/(\d+)(?:\/|$)/i,
    /\/customer\/addresses\/(\d+)(?:\/|$)/i,
    /\/products\/(\d+)(?:\/|$)/i,
    /\/spec-templates\/(\d+)(?:\/|$)/i,
    /\/notifications\/(\d+)(?:\/|$)/i,
    /\/admins\/(\d+)(?:\/|$)/i
  ];
  for (const pattern of patterns) {
    const match = path.match(pattern);
    if (match) return match[1];
  }
  return null;
}
function cookieValue(req, name) {
  const part = String(req.headers.cookie || "").split(";").map(value => value.trim())
    .find(value => value.startsWith(`${name}=`));
  if (!part) return null;
  try { return decodeURIComponent(part.slice(name.length + 1)); } catch { return null; }
}
function tokenActor(req) {
  const path = cleanPath(req).toLowerCase();
  try {
    if (cookieValue(req, "admin_session") && process.env.JWT_SECRET) {
      const decoded = jwt.verify(cookieValue(req, "admin_session"), process.env.JWT_SECRET);
      if (decoded?.id) return { type: "admin", id: String(decoded.id), name: decoded.username || "Admin" };
    }
    if (cookieValue(req, "delivery_session") && (process.env.DELIVERY_JWT_SECRET || process.env.JWT_SECRET)) {
      const decoded = jwt.verify(cookieValue(req, "delivery_session"), process.env.DELIVERY_JWT_SECRET || process.env.JWT_SECRET);
      if (decoded?.type === "delivery" && decoded.id) return { type: "delivery", id: String(decoded.id), name: decoded.full_name || decoded.username || "Delivery staff" };
    }
    const bearer = String(req.headers.authorization || "").startsWith("Bearer ")
      ? String(req.headers.authorization).slice(7) : null;
    if (bearer && process.env.CUSTOMER_JWT_SECRET) {
      const decoded = jwt.verify(bearer, process.env.CUSTOMER_JWT_SECRET);
      if (decoded?.type === "customer" && decoded.id) return { type: "customer", id: String(decoded.id), name: "Customer" };
    }
  } catch { /* Invalid/expired tokens are never copied into the audit log. */ }
  return null;
}
function actorFor(req, responsePayload) {
  if (req.admin?.id != null) return { type: "admin", id: String(req.admin.id), name: req.admin.username || "Admin" };
  if (req.deliveryStaff?.id != null) return { type: "delivery", id: String(req.deliveryStaff.id), name: req.deliveryStaff.full_name || req.deliveryStaff.username || "Delivery staff" };
  if (req.customerId != null) return { type: "customer", id: String(req.customerId), name: req.customer?.full_name || "Customer" };
  const data = payloadData(responsePayload);
  const returnedAdmin = data.admin || data.user;
  if (returnedAdmin?.id != null && /\/admin\/login/i.test(cleanPath(req))) {
    return { type: "admin", id: String(returnedAdmin.id), name: returnedAdmin.username || "Admin" };
  }
  const returnedDelivery = data.deliveryStaff || data.staff;
  if (returnedDelivery?.id != null && /\/delivery\/login/i.test(cleanPath(req))) {
    return { type: "delivery", id: String(returnedDelivery.id), name: returnedDelivery.full_name || "Delivery staff" };
  }
  const returnedCustomer = data.customer;
  if (returnedCustomer?.id != null && /\/customer\/(?:login|register)/i.test(cleanPath(req))) {
    return { type: "customer", id: String(returnedCustomer.id), name: returnedCustomer.full_name || "Customer" };
  }
  return tokenActor(req) || { type: "system", id: null, name: "System" };
}
function actionName(method, path) {
  const p = path.toLowerCase();
  if (/\/admin\/login|\/customer\/login|\/delivery\/login/.test(p)) return "login";
  if (/\/logout/.test(p)) return "logout";
  if (/\/challan/.test(p)) return method === "GET" ? "challan_accessed_or_generated" : "challan_generated";
  if (/\/invoice/.test(p)) return method === "GET" ? "invoice_downloaded" : "invoice_generated";
  if (/\/upi-qr/.test(p)) return "cod_qr_generated";
  if (/\/publish(?:\/|$)/.test(p)) return "visibility_changed";
  if (/\/delivery-status/.test(p)) return "delivery_status_changed";
  if (/\/assign-replacement/.test(p)) return "replacement_delivery_assigned";
  if (/\/assign(?:\/|$)/.test(p)) return "assigned";
  if (/\/inspection/.test(p)) return "inspected";
  if (/\/replacement-tracking/.test(p)) return "replacement_tracking_updated";
  if (/\/review/.test(p)) return "reviewed";
  if (/\/verify/.test(p)) return "verified";
  if (/\/reject/.test(p)) return "rejected";
  if (/\/retry/.test(p)) return "retried";
  if (/\/cancellation-request/.test(p)) return "cancellation_requested";
  if (/\/cancel(?:\/|$)/.test(p)) return "cancelled";
  if (/\/return(?:\/|$)/.test(p) && method === "POST") return "return_requested";
  if (/\/create-replacement/.test(p)) return "replacement_created";
  if (/\/refund(?:\/|$)/.test(p)) return method === "POST" ? "refund_initiated" : "refund_updated";
  if (/\/quote-response/.test(p)) return "quote_responded";
  if (/\/quote(?:\/|$)/.test(p)) return "quote_updated";
  if (/\/collection(?:\/|$)/.test(p)) return method === "POST" ? "cod_collection_submitted" : "cod_collection_updated";
  if (/\/read-all/.test(p)) return "notifications_marked_read";
  if (/\/read$/.test(p)) return "notification_marked_read";
  if (/\/status/.test(p)) return "status_changed";
  if (/\/images?(?:\/|$)/.test(p)) return method === "DELETE" ? "image_deleted" : "image_uploaded";
  if (/\/addresses(?:\/|$)/.test(p)) return method === "DELETE" ? "address_deleted" : method === "POST" ? "address_added" : "address_updated";
  if (/\/me(?:\/|$)/.test(p) && method === "PUT") return "profile_updated";
  if (/\/admins?(?:\/|$)/.test(p)) return method === "DELETE" ? "admin_deactivated_or_deleted" : method === "POST" ? "admin_created" : "admin_updated";
  if (/\/spec-templates?(?:\/|$)/.test(p)) return method === "DELETE" ? "spec_template_deleted" : method === "POST" ? "spec_template_created" : "spec_template_updated";
  if (method === "DELETE") return "deleted";
  if (method === "POST") return "created";
  if (method === "PUT" || method === "PATCH") return "updated";
  if (method === "GET") return "viewed";
  return "changed";
}
function isExplicitlyAuditedSuccess(path) {
  return EXPLICIT_AUDIT_SUCCESS_PATHS.some(rule => rule.test(path));
}
function shouldAudit(method, path) {
  if (NEVER_AUDIT_PATHS.some(rule => rule.test(path))) return false;
  if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) return true;
  return method === "GET" && AUDITED_GET_PATHS.some(rule => rule.test(path));
}
function entityIdFor(req, responsePayload, entity, path) {
  const data = payloadData(responsePayload);
  const nested = [data.order, data.product, data.return, data.replacement, data.refund,
    data.staff, data.collection, data.invoice, data.challan, data.customer, data.admin]
    .filter(value => value && typeof value === "object");
  const returnedId = firstValue(
    data.qr_request_id, data.collection_id, data.collectionId, data.refund_id,
    data.return_id, data.replacement_id, data.id, data.insertId, data.orderId,
    data.order_id, data.productId, data.product_id,
    ...nested.map(item => item.id)
  );
  if (["tax_invoice", "delivery_challan"].includes(entity)) {
    return String(firstValue(routeId(path), data.order_id, data.order?.id, returnedId) || `request-${req.auditRequestId}`);
  }
  if (entity === "cod_qr_request" || entity === "cod_collection") {
    return String(firstValue(data.qr_request_id, data.collection_id, data.collectionId, returnedId, routeId(path)) || `request-${req.auditRequestId}`);
  }
  if (entity === "customer" && req.customerId != null) return String(req.customerId);
  if (entity === "customer_address" && req.params?.id) return String(req.params.id);
  if (entity === "session") return String(firstValue(returnedId, req.auditRequestId));
  return String(firstValue(req.params?.id, req.params?.orderId, req.params?.productId,
    req.params?.returnId, req.params?.staffId, returnedId, routeId(path),
    req.customerId, req.admin?.id, req.deliveryStaff?.id, `request-${req.auditRequestId}`));
}
function entityLabel(responsePayload, entity, before) {
  const data = payloadData(responsePayload);
  const nested = [data.order, data.product, data.return, data.replacement, data.refund,
    data.staff, data.invoice, data.challan, data.customer, data.admin].filter(Boolean);
  const label = firstValue(
    data.invoice_number, data.challan_number, data.order_number, data.product_name,
    data.return_number, data.username, data.full_name, data.name,
    ...nested.map(item => firstValue(item.invoice_number, item.challan_number,
      item.order_number, item.return_number, item.full_name, item.username, item.name)),
    before?.order_number, before?.invoice_number, before?.challan_number,
    before?.return_number, before?.name, before?.full_name
  );
  if (label != null) return String(label).slice(0, 180);
  return entity === "tax_invoice" ? "Tax invoice" : entity === "delivery_challan" ? "Delivery challan" : null;
}
function snapshotTarget(entity, path) {
  const p = path.toLowerCase();
  if (entity === "refund" && /\/admin\/orders\/\d+\/refund/.test(p)) return { table: "refunds", key: "order_id" };
  if (entity === "return" && /\/orders\/\d+\/return(?:\/|$)/.test(p)) return { table: "product_returns", key: "order_id" };
  if (entity === "cod_collection" && /\/orders\/\d+\/collection/.test(p)) return { table: "cod_collections", key: "order_id" };
  if (entity === "cod_qr_request") return { table: "cod_upi_qr_requests", key: "order_id" };
  if (entity === "tax_invoice") return { table: "tax_invoices", key: "order_id" };
  if (entity === "delivery_challan") return { table: "delivery_challans", key: "order_id" };
  if (entity === "order_quote") return { table: "order_shipping_quotes", key: "order_id" };
  if (entity === "payment") return { table: "payments", key: "order_id" };
  if (entity === "product_image") return { table: "product_images", key: "product_id" };
  return SNAPSHOT_TARGETS[entity] || null;
}
function snapshotKey(entity, path, req, responsePayload) {
  const p = path.toLowerCase();
  const data = payloadData(responsePayload);
  const nested = [data.order, data.product, data.return, data.replacement, data.refund,
    data.staff, data.customer, data.admin].filter(value => value && typeof value === "object");
  const returnedId = firstValue(data.id, data.insertId, data.order_id, data.order?.id,
    data.product?.id, data.return?.id, data.replacement?.id, data.refund?.id,
    data.staff?.id, data.customer?.id, data.admin?.id, ...nested.map(item => item.id));
  if (["tax_invoice", "delivery_challan", "order_quote", "payment"].includes(entity)) return firstValue(routeId(path), data.order_id, data.order?.id);
  if (["refund", "cod_collection", "cod_qr_request"].includes(entity) && /\/orders\/\d+\/(?:refund|collection|upi-qr)/.test(p)) return routeId(path);
  if (entity === "return" && /\/orders\/\d+\/return(?:\/|$)/.test(p)) return routeId(path);
  if (entity === "product_image") return firstValue(routeId(path), req.params?.id);
  if (entity === "customer") return firstValue(req.customerId, req.params?.id, routeId(path), returnedId);
  if (entity === "delivery_staff" && /\/delivery\/me(?:\/|$)/.test(p)) return firstValue(req.deliveryStaff?.id, tokenActor(req)?.id, routeId(path));
  return firstValue(req.params?.id, routeId(path), req.params?.orderId, returnedId);
}
async function readSnapshot(entity, path, req, responsePayload) {
  const target = snapshotTarget(entity, path);
  const key = snapshotKey(entity, path, req, responsePayload);
  if (!target || key == null) return null;
  try {
    const orderClause = target.key === "order_id" || target.key === "product_id" ? " ORDER BY id DESC" : "";
    const [rows] = await db.query(
      `SELECT * FROM \`${target.table}\` WHERE \`${target.key}\` = ?${orderClause} LIMIT 1`, [key]
    );
    return rows?.[0] ? safeSnapshot(rows[0]) : null;
  } catch (error) {
    // A missing optional table must not break the business request.
    console.error("Audit snapshot read failed:", target.table, error.code || "", error.message);
    return null;
  }
}
function safeRequestValues(req) {
  const body = safeSnapshot(req.body, 6000);
  if (!body) return null;
  // File uploads are represented by counts only; never log file buffers or base64.
  if (Array.isArray(req.files)) body.uploaded_files_count = req.files.length;
  if (req.file) body.uploaded_file = true;
  return body;
}
function requestMetadata(req, statusCode, durationMs, outcome, message) {
  const meta = {
    method: req.method,
    path: cleanPath(req),
    status_code: statusCode,
    outcome,
    duration_ms: durationMs,
    source: "http_api",
    query_keys: Object.keys(req.query || {}),
    ...(Array.isArray(req.body?.items) ? { items_count: req.body.items.length } : {}),
    ...(Array.isArray(req.files) ? { uploaded_files_count: req.files.length } : req.file ? { uploaded_files_count: 1 } : {})
  };
  if (message) meta.failure_message = String(message).slice(0, 240);
  return meta;
}
function responseMessage(payload) {
  if (!payload || typeof payload !== "object") return null;
  const message = firstValue(payload.message, payload.error);
  return message == null ? null : String(message).slice(0, 240);
}
function getClientIp(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return String(forwarded || req.ip || req.socket?.remoteAddress || "").slice(0, 45) || null;
}

async function captureInventoryBefore(req, path) {
  try {
    let productIds = [];
    const method = String(req.method || "").toUpperCase();
    if (method === "POST" && /^\/api\/orders\/?$/i.test(path)) {
      productIds = (Array.isArray(req.body?.items) ? req.body.items : [])
        .map(item => Number(item?.id)).filter(id => Number.isSafeInteger(id) && id > 0);
    } else {
      const cancel = path.match(/\/orders\/(?:admin\/)?(\d+)\/(?:cancel|cancellation)(?:\/|$)/i);
      if (cancel) {
        const [items] = await db.query("SELECT product_id FROM order_items WHERE order_id = ?", [cancel[1]]);
        productIds = items.map(item => Number(item.product_id));
      } else {
        const inspection = path.match(/\/orders\/admin\/returns\/(\d+)\/inspection/i);
        if (inspection) {
          const [items] = await db.query("SELECT DISTINCT product_id FROM product_return_items WHERE return_id = ?", [inspection[1]]);
          productIds = items.map(item => Number(item.product_id));
        }
      }
    }
    productIds = [...new Set(productIds.filter(id => Number.isSafeInteger(id) && id > 0))];
    if (!productIds.length) return [];
    const placeholders = productIds.map(() => "?").join(",");
    const [rows] = await db.query(`SELECT id, name, sku, stock_quantity FROM products WHERE id IN (${placeholders})`, productIds);
    return rows.map(row => ({ id: Number(row.id), name: row.name || null, sku: row.sku || null, stock_quantity: Number(row.stock_quantity) }));
  } catch (error) {
    console.error("Audit inventory before-snapshot failed:", error.message);
    return [];
  }
}
async function writeInventoryDeltas(beforeRows, actor, req) {
  for (const before of beforeRows || []) {
    try {
      const [rows] = await db.query("SELECT stock_quantity FROM products WHERE id = ? LIMIT 1", [before.id]);
      if (!rows.length) continue;
      const after = Number(rows[0].stock_quantity);
      if (after === before.stock_quantity) continue;
      const action = after < before.stock_quantity ? "stock_reserved_or_reduced" : "stock_restocked_or_increased";
      const description = `${actor.name} ${action.replace(/_/g, " ")} ${before.name || `product #${before.id}`} (${before.stock_quantity} -> ${after})`;
      await db.query(
        `INSERT INTO audit_logs
         (module, entity_type, entity_id, entity_label, action, actor_type, actor_id,
          actor_name, description, old_values, new_values, metadata, ip_address,
          user_agent, request_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        ["inventory", "product_stock", String(before.id), before.name || before.sku || null,
          action, actor.type, actor.id, actor.name, description.slice(0, 1000),
          JSON.stringify({ stock_quantity: before.stock_quantity }),
          JSON.stringify({ stock_quantity: after }),
          JSON.stringify({ related_path: cleanPath(req), source: "automatic_stock_delta" }),
          getClientIp(req), String(req.headers["user-agent"] || "").slice(0, 500) || null,
          req.auditRequestId]
      );
    } catch (error) {
      console.error("Audit inventory delta write failed:", before.id, error.message);
    }
  }
}

async function writeAuditRow({ req, actor, module, entity, entityId, label, action, oldValues, newValues, outcome, statusCode, durationMs, message }) {
  const description = `${actor.name} ${action.replace(/_/g, " ")} ${entity.replace(/_/g, " ")} ${label || `#${entityId}`}`.slice(0, 1000);
  const metadata = requestMetadata(req, statusCode, durationMs, outcome, message);
  await db.query(
    `INSERT INTO audit_logs
     (module, entity_type, entity_id, entity_label, action, actor_type, actor_id,
      actor_name, description, old_values, new_values, metadata, ip_address,
      user_agent, request_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [module.slice(0, 60), entity.slice(0, 80), String(entityId).slice(0, 100),
      label ? String(label).slice(0, 180) : null, action.slice(0, 80), actor.type,
      actor.id, String(actor.name || "System").slice(0, 180), description,
      oldValues ? JSON.stringify(oldValues) : null,
      newValues ? JSON.stringify(newValues) : null,
      JSON.stringify(metadata), getClientIp(req),
      String(req.headers["user-agent"] || "").slice(0, 500) || null,
      req.auditRequestId]
  );
}

module.exports = function auditLogger(req, res, next) {
  const method = String(req.method || "").toUpperCase();
  const path = cleanPath(req);
  if (!shouldAudit(method, path)) return next();

  req.auditRequestId = String(req.headers["x-request-id"] || crypto.randomUUID()).slice(0, 100);
  const startedAt = Date.now();
  const module = classify(path);
  const entity = entityType(path, module);
  const isExplicitSuccess = isExplicitlyAuditedSuccess(path);
  const originalJson = res.json.bind(res);
  const originalSend = res.send.bind(res);
  let responsePayload = null;
  let responseCaptured = false;

  res.json = function auditCaptureJson(payload) {
    responsePayload = payload;
    responseCaptured = true;
    return originalJson(payload);
  };
  res.send = function auditCaptureSend(payload) {
    if (!responseCaptured && payload && typeof payload === "object" && !Buffer.isBuffer(payload)) {
      responsePayload = payload;
      responseCaptured = true;
    }
    return originalSend(payload);
  };

  // Explicit customer/admin-management handlers already write detailed success logs.
  // We still record failed requests from those routes, without duplicating successes.
  Promise.all([
    readSnapshot(entity, path, req, null),
    captureInventoryBefore(req, path)
  ]).then(([before, inventoryBefore]) => {
    res.once("finish", async () => {
      const statusCode = Number(res.statusCode || 0);
      const success = statusCode >= 200 && statusCode < 400 && responsePayload?.success !== false && !responsePayload?.error;
      if (success && isExplicitSuccess) return;
      const outcome = success ? "success" : "failed";
      const baseAction = actionName(method, path);
      const action = success ? baseAction : `failed_${baseAction}`;
      const actor = actorFor(req, responsePayload);
      const entityId = entityIdFor(req, responsePayload, entity, path);
      const after = success ? await readSnapshot(entity, path, req, responsePayload) : null;
      const requestValues = safeRequestValues(req);
      const responseValues = success ? safeSnapshot(payloadData(responsePayload), 6000) : null;
      const newValues = success
        ? (responseValues || requestValues || (/\/cancel(?:\/|$)/i.test(path) ? { order_status: "cancelled" } : null))
        : requestValues;
      const oldValues = before || null;
      const message = success ? null : responseMessage(responsePayload) || `HTTP ${statusCode}`;
      const durationMs = Date.now() - startedAt;

      // A successful read is recorded as an access event; no response body/PII is stored.
      const isReadEvent = method === "GET";
      const finalNewValues = isReadEvent
        ? { access: "read", ...(after ? { current_state: after } : {}) }
        : (after || newValues);

      try {
        await writeAuditRow({
          req, actor, module, entity, entityId,
          label: entityLabel(responsePayload, entity, after || before),
          action, oldValues, newValues: finalNewValues,
          outcome, statusCode, durationMs, message
        });
      } catch (error) {
        console.error("Audit log write failed:", { method, path, entityId, message: error.message });
      }

      if (success && inventoryBefore.length) await writeInventoryDeltas(inventoryBefore, actor, req);
    });
    next();
  }).catch(error => {
    console.error("Audit middleware setup failed; request will continue:", error.message);
    next();
  });
};