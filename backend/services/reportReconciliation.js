// Read-only, order-cohort reconciliation. All calculations use integer paise.
// This is an internal ledger, NOT a Razorpay/bank settlement report.
const DAY_MS = 86400000;
const MAX_DAYS = 366;
const BATCH_SIZE = 500;

function istDate(now = new Date()) {
  return new Date(now.getTime() + 330 * 60000).toISOString().slice(0, 10);
}
function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value < "1000-01-01") return false;
  const d = new Date(value + "T00:00:00Z");
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}
function dateRange(query = {}, now = new Date()) {
  const today = istDate(now);
  const from = query.from ?? new Date(Date.parse(today + "T00:00:00Z") - 29 * DAY_MS).toISOString().slice(0, 10);
  const to = query.to ?? today;
  if (!validDate(from) || !validDate(to) || from > to || to > today ||
      (Date.parse(to) - Date.parse(from)) / DAY_MS + 1 > MAX_DAYS) return null;
  return { from, to };
}
function toPaise(value) {
  const match = /^(\d{1,12})(?:\.(\d{1,2}))?$/.exec(String(value ?? "").trim());
  if (!match) return null;
  const amount = Number(match[1]) * 100 + Number((match[2] || "").padEnd(2, "0"));
  return Number.isSafeInteger(amount) ? amount : null;
}
function addMoney(a, b) {
  const sum = a + b;
  if (!Number.isSafeInteger(sum)) throw new Error("Report amount exceeds safe numeric range");
  return sum;
}
function rupees(paise) { return paise / 100; }
function zeroMoney() { return { count: 0, amount: 0 }; }
const knownMethods = ["cod", "razorpay"];
const bookedStates = new Set(["paid", "refunded"]);
const id = value => String(value ?? "");
const state = value => String(value ?? "").toLowerCase();

function reconcileOrder(order, payments = [], collections = [], refunds = []) {
  const issues = new Set();
  const expected = toPaise(order.total_amount);
  const method = state(order.payment_method);
  const orderStatus = state(order.order_status);
  const paymentStatus = state(order.payment_status);
  const replacement = Number(order.is_replacement) === 1;
  const cancelled = orderStatus === "cancelled";
  const commercial = !cancelled && !replacement;
  if (expected === null) issues.add("INVALID_ORDER_AMOUNT");
  if (!knownMethods.includes(method) && !replacement) issues.add("UNKNOWN_PAYMENT_METHOD");
  if (!["pending", "paid", "failed", "cancelled", "refunded"].includes(paymentStatus) && !replacement) issues.add("UNKNOWN_ORDER_PAYMENT_STATUS");
  if (!replacement && !payments.length) issues.add("MISSING_PAYMENT_RECORD");
  if (payments.length > 1) issues.add("MULTIPLE_PAYMENT_RECORDS");

  let gross = 0, online = 0, cod = 0, other = 0;
  const received = payments.filter(p => bookedStates.has(state(p.payment_status)));
  const providers = [];
  const paymentMap = new Map(payments.map(p => [id(p.id), p]));
  for (const p of payments) {
    const amount = toPaise(p.amount);
    const pm = state(p.payment_method);
    const ps = state(p.payment_status);
    if (amount === null) issues.add("INVALID_PAYMENT_AMOUNT");
    if (pm !== method) issues.add("PAYMENT_METHOD_MISMATCH");
    if (!["pending", "paid", "failed", "cancelled", "refunded"].includes(ps)) issues.add("UNKNOWN_PAYMENT_RECORD_STATUS");
    if (!replacement && expected !== null && amount !== null && amount !== expected) issues.add("PAYMENT_AMOUNT_MISMATCH");
    if (!bookedStates.has(ps)) continue;
    if (pm === "razorpay") {
      if (!p.provider_payment_id) issues.add("MISSING_GATEWAY_REFERENCE");
      else providers.push(String(p.provider_payment_id));
    }
    if (amount === null) continue;
    gross = addMoney(gross, amount);
    if (pm === "razorpay") online = addMoney(online, amount);
    else if (pm === "cod") cod = addMoney(cod, amount);
    else { other = addMoney(other, amount); issues.add("UNKNOWN_COLLECTED_METHOD"); }
  }
  if (new Set(providers).size !== providers.length) issues.add("DUPLICATE_GATEWAY_REFERENCE");
  if (received.length > 1) issues.add("MULTIPLE_COLLECTED_PAYMENTS");
  if (!replacement && payments.length === 1 && paymentStatus !== state(payments[0].payment_status)) issues.add("PAYMENT_STATUS_MISMATCH");
  if (!replacement && (paymentStatus === "paid" || paymentStatus === "refunded")) {
    if (received.length !== 1) issues.add("PAYMENT_STATUS_MISMATCH");
    if (expected !== null && gross !== expected) issues.add("COLLECTED_AMOUNT_MISMATCH");
    if (received.length === 1 && paymentStatus !== state(received[0].payment_status)) issues.add("PAYMENT_STATUS_MISMATCH");
  } else if (received.length && !replacement) issues.add("PAYMENT_STATUS_MISMATCH");
  if (expected !== null && gross > expected) issues.add("OVERPAYMENT");

  const verified = zeroMoney(), submitted = zeroMoney(), rejected = zeroMoney(), verifiedCash = zeroMoney(), verifiedUpi = zeroMoney();
  const codRefs = [];
  for (const c of collections) {
    const amount = toPaise(c.amount);
    const cs = state(c.collection_status);
    const target = cs === "verified" ? verified : cs === "submitted" ? submitted : cs === "rejected" ? rejected : null;
    if (!target) { issues.add("UNKNOWN_COD_STATUS"); continue; }
    target.count++;
    if (amount === null) { issues.add("INVALID_COD_AMOUNT"); continue; }
    target.amount = addMoney(target.amount, amount);
    if (cs !== "rejected" && expected !== null && amount !== expected) issues.add("COD_AMOUNT_MISMATCH");
    if (cs === "verified") {
      if (c.transaction_reference && state(c.collection_method) === "upi") codRefs.push(String(c.transaction_reference));
      const cm = state(c.collection_method);
      if (cm === "cash" || cm === "upi") {
        const targetMethod = cm === "cash" ? verifiedCash : verifiedUpi;
        targetMethod.count++;
        targetMethod.amount = addMoney(targetMethod.amount, amount);
        if (cm === "upi" && !c.transaction_reference) issues.add("MISSING_COD_UPI_REFERENCE");
      } else issues.add("UNKNOWN_COD_METHOD");
    }
  }
  if (new Set(codRefs).size !== codRefs.length) issues.add("DUPLICATE_COD_REFERENCE");
  if (collections.length && method !== "cod") issues.add("COD_ON_NON_COD_ORDER");
  if (verified.count > 1 || submitted.count > 1 || (verified.count && submitted.count)) issues.add("MULTIPLE_ACTIVE_COD_COLLECTIONS");
  if (method === "cod" && !replacement) {
    if (received.length && verified.count !== 1) issues.add("MISSING_OR_DUPLICATE_COD_VERIFICATION");
    if (verified.count && verified.amount !== cod) issues.add("COD_PAYMENT_MISMATCH");
    if (received.length && cod !== verified.amount) issues.add("COD_PAYMENT_MISMATCH");
    if (orderStatus === "delivered" && !received.length && !submitted.count) issues.add("DELIVERED_COD_UNCOLLECTED");
  }

  const completed = zeroMoney(), processing = zeroMoney(), failed = zeroMoney();
  const refundRefs = [];
  const refundsByPayment = new Map();
  if (refunds.length > 1) issues.add("MULTIPLE_REFUND_RECORDS");
  for (const r of refunds) {
    const rs = state(r.refund_status);
    const target = rs === "refunded" ? completed : rs === "processing" ? processing : rs === "failed" ? failed : null;
    if (!target) { issues.add("UNKNOWN_REFUND_STATUS"); continue; }
    target.count++;
    const amount = toPaise(r.refund_amount);
    if (amount === null || amount <= 0) { issues.add("INVALID_REFUND_AMOUNT"); continue; }
    target.amount = addMoney(target.amount, amount);
    const payment = paymentMap.get(id(r.payment_id));
    if (!payment || !bookedStates.has(state(payment.payment_status))) issues.add("REFUND_PAYMENT_LINK_MISMATCH");
    const paidAmount = payment ? toPaise(payment.amount) : null;
    if (paidAmount !== null && amount > paidAmount) issues.add("REFUND_EXCEEDS_PAYMENT");
    if (rs === "refunded") {
      if (!r.transaction_reference) issues.add("MISSING_REFUND_REFERENCE");
      else refundRefs.push(String(r.transaction_reference));
      const total = addMoney(refundsByPayment.get(id(r.payment_id)) || 0, amount);
      refundsByPayment.set(id(r.payment_id), total);
      if (paidAmount !== null && total > paidAmount) issues.add("REFUND_EXCEEDS_PAYMENT");
    }
  }
  if (new Set(refundRefs).size !== refundRefs.length) issues.add("DUPLICATE_REFUND_REFERENCE");
  if (completed.amount > gross) issues.add("REFUND_EXCEEDS_COLLECTED");
  for (const p of received) {
    const amount = toPaise(p.amount);
    const refunded = refundsByPayment.get(id(p.id)) || 0;
    if (state(p.payment_status) === "refunded" && (amount === null || refunded !== amount)) issues.add("FULL_REFUND_STATUS_MISMATCH");
    if (state(p.payment_status) === "paid" && amount > 0 && refunded >= amount) issues.add("FULL_REFUND_STATUS_MISMATCH");
  }
  if (!replacement && paymentStatus === "refunded" && (gross <= 0 || completed.amount !== gross)) issues.add("FULL_REFUND_STATUS_MISMATCH");
  if (replacement && (gross || completed.amount || verified.count || submitted.count || (expected !== null && expected > 0))) issues.add("CHARGED_REPLACEMENT_REVIEW");
  const net = addMoney(gross, -completed.amount);
  const refundDue = cancelled ? Math.max(0, net) : 0;
  if (refundDue > 0) issues.add("CANCELLED_ORDER_REFUND_DUE");
  if (cancelled && submitted.count) issues.add("CANCELLED_ORDER_COD_PENDING");
  if (failed.count) issues.add("FAILED_REFUND_REVIEW");
  const uncollected = commercial && expected !== null ? Math.max(0, expected - gross) : 0;
  return {
    order, method, paymentStatus, commercial, expected, gross, online, cod, other,
    completed, processing, failed, net, verified, submitted, rejected, verifiedCash, verifiedUpi,
    collectionCount: collections.length,
    uncollected, refundDue, issues: [...issues], providers, codRefs, refundRefs
  };
}

function createAggregate() {
  return {
    total_orders: 0, cancelled_orders: 0, replacement_orders: 0, commercial_orders: 0,
    commercial_known: 0, order_value: 0, gross: 0, online: 0, cod: 0, other: 0,
    completed: zeroMoney(), processing: zeroMoney(), failed: zeroMoney(),
    net: 0, uncollected: 0, refund_due: 0, issue_orders: 0,
    collection_count: 0, verified: zeroMoney(), submitted: zeroMoney(), rejected: zeroMoney(),
    verifiedCash: zeroMoney(), verifiedUpi: zeroMoney(),
    statusCounts: new Map(), paymentGroups: new Map(), daily: new Map()
  };
}
function addOrder(t, r) {
  const o = r.order;
  t.total_orders++;
  if (state(o.order_status) === "cancelled") t.cancelled_orders++;
  if (Number(o.is_replacement) === 1) t.replacement_orders++;
  if (r.commercial) {
    t.commercial_orders++;
    if (r.expected !== null) {
      t.commercial_known++;
      t.order_value = addMoney(t.order_value, r.expected);
    }
  }
  for (const k of ["gross", "online", "cod", "other", "net", "uncollected"]) t[k] = addMoney(t[k], r[k]);
  t.refund_due = addMoney(t.refund_due, r.refundDue);
  t.collection_count += r.collectionCount;
  for (const k of ["completed", "processing", "failed", "verified", "submitted", "rejected", "verifiedCash", "verifiedUpi"]) {
    t[k].count += r[k].count;
    t[k].amount = addMoney(t[k].amount, r[k].amount);
  }
  if (r.issues.length) t.issue_orders++;
  const os = state(o.order_status) || "unknown";
  t.statusCounts.set(os, (t.statusCounts.get(os) || 0) + 1);
  const key = JSON.stringify([r.method || "unknown", r.paymentStatus || "unknown"]);
  if (!t.paymentGroups.has(key)) t.paymentGroups.set(key, { payment_method: r.method || "unknown", payment_status: r.paymentStatus || "unknown", total_orders: 0, amount: 0 });
  const group = t.paymentGroups.get(key);
  group.total_orders++;
  group.amount = addMoney(group.amount, r.expected ?? 0);
  const date = o.report_date;
  if (!t.daily.has(date)) t.daily.set(date, { date, total_orders: 0, order_value: 0, gross: 0, refunds: 0, net: 0 });
  const daily = t.daily.get(date);
  daily.total_orders++;
  daily.order_value = addMoney(daily.order_value, r.commercial ? (r.expected ?? 0) : 0);
  daily.gross = addMoney(daily.gross, r.gross);
  daily.refunds = addMoney(daily.refunds, r.completed.amount);
  daily.net = addMoney(daily.net, r.net);
}

function finishAggregate(t) {
  return {
    sales: {
      total_orders: t.total_orders, cancelled_orders: t.cancelled_orders,
      replacement_orders: t.replacement_orders, commercial_orders: t.commercial_orders,
      order_value: rupees(t.order_value), average_order_value: t.commercial_known ? rupees(Math.round(t.order_value / t.commercial_known)) : 0,
      collected_revenue: rupees(t.net) // backward-compatible key; now explicitly net recorded receipts
    },
    reconciliation: {
      gross_received: rupees(t.gross), online_received: rupees(t.online),
      cod_received: rupees(t.cod), other_received: rupees(t.other),
      completed_refunds: rupees(t.completed.amount), completed_refund_count: t.completed.count,
      processing_refunds: rupees(t.processing.amount), processing_refund_count: t.processing.count,
      failed_refunds: rupees(t.failed.amount), failed_refund_count: t.failed.count,
      net_received: rupees(t.net), uncollected_order_balance: rupees(t.uncollected),
      cancelled_refund_due: rupees(t.refund_due), issue_orders: t.issue_orders
    },
    order_statuses: [...t.statusCounts].map(([status,total]) => ({ status, total })).sort((a,b) => b.total - a.total),
    payments: [...t.paymentGroups.values()].map(g => ({ ...g, amount: rupees(g.amount) })),
    daily_sales: [...t.daily.values()].sort((a,b) => a.date.localeCompare(b.date)).map(d => ({
      date: d.date, total_orders: d.total_orders, order_value: rupees(d.order_value),
      gross_received: rupees(d.gross), completed_refunds: rupees(d.refunds), collected_revenue: rupees(d.net)
    })),
    cod_collections: {
      total: t.collection_count, verified_amount: rupees(t.verified.amount), pending_amount: rupees(t.submitted.amount),
      pending_verifications: t.submitted.count, verified_count: t.verified.count,
      verified_cash: rupees(t.verifiedCash.amount), verified_upi: rupees(t.verifiedUpi.amount),
      rejected_count: t.rejected.count, rejected_amount: rupees(t.rejected.amount)
    }
  };
}

function publicRow(r) {
  return {
    order_id: id(r.order.id), order_number: r.order.order_number, date: r.order.report_date,
    order_status: r.order.order_status, payment_method: r.method, payment_status: r.paymentStatus,
    order_amount: r.expected === null ? null : rupees(r.expected), gross_received: rupees(r.gross),
    completed_refunds: rupees(r.completed.amount), net_received: rupees(r.net),
    verified_cod: rupees(r.verified.amount), pending_cod: rupees(r.submitted.amount),
    cancelled_refund_due: rupees(r.refundDue), uncollected_order_balance: rupees(r.uncollected),
    gateway_references: r.providers.join(" · "), cod_references: r.codRefs.join(" · "), refund_references: r.refundRefs.join(" · "),
    review_status: r.issues.length ? "review_required" : "no_mismatch_detected", issues: r.issues
  };
}

function codVerificationMatches(expected, collectionId, activeCollections, payments) {
  return Number.isSafeInteger(expected) && expected > 0 &&
    activeCollections.length === 1 && id(activeCollections[0].id) === id(collectionId) &&
    payments.length === 1 && payments[0].payment_method === "cod" &&
    payments[0].payment_status === "pending" && toPaise(payments[0].amount) === expected;
}

function groupByOrder(rows) {
  const m = new Map();
  for (const row of rows) {
    const key = id(row.order_id);
    if (!m.has(key)) m.set(key, []);
    m.get(key).push(row);
  }
  return m;
}
async function readBatch(connection, range, after = "0", limit = BATCH_SIZE) {
  const [orders] = await connection.query(
    `SELECT CAST(o.id AS CHAR) AS id, o.order_number, DATE_FORMAT(o.created_at, '%Y-%m-%d') AS report_date,
            o.total_amount, o.order_status, o.payment_method, o.payment_status, o.is_replacement
     FROM orders o WHERE o.created_at >= ? AND o.created_at < DATE_ADD(?, INTERVAL 1 DAY)
       AND o.id > ? ORDER BY o.id LIMIT ?`, [range.from, range.to, after, limit]
  );
  if (!orders.length) return [];
  const ids = orders.map(o => o.id);
  const marks = ids.map(() => "?").join(",");
  // Independent child queries avoid multiplying payment, COD and refund rows
  // in a many-to-many JOIN. Use the same read-only snapshot for all queries.
  const [payments] = await connection.query(
    `SELECT CAST(id AS CHAR) AS id, CAST(order_id AS CHAR) AS order_id, payment_method,
        amount, payment_status, provider_payment_id FROM payments WHERE order_id IN (${marks})`, ids);
  const [collections] = await connection.query(
    `SELECT CAST(order_id AS CHAR) AS order_id, amount, collection_method, collection_status,
        transaction_reference FROM cod_collections WHERE order_id IN (${marks})`, ids);
  const [refunds] = await connection.query(
    `SELECT CAST(order_id AS CHAR) AS order_id, CAST(payment_id AS CHAR) AS payment_id,
        refund_amount, refund_status, transaction_reference FROM refunds WHERE order_id IN (${marks})`, ids);
  const p = groupByOrder(payments), c = groupByOrder(collections), r = groupByOrder(refunds);
  // A reference reused on another order (even outside this date range) needs review.
  const gatewayRefs = [...new Set(payments.filter(x => x.provider_payment_id && bookedStates.has(state(x.payment_status))).map(x => String(x.provider_payment_id)))];
  const codRefs = [...new Set(collections.filter(x => x.transaction_reference && state(x.collection_status) === "verified" && state(x.collection_method) === "upi").map(x => String(x.transaction_reference)))];
  const refundRefs = [...new Set(refunds.filter(x => x.transaction_reference && state(x.refund_status) === "refunded").map(x => String(x.transaction_reference)))];
  const duplicates = async (refs, table, field, condition) => {
    if (!refs.length) return new Set();
    // table, field and condition are fixed internal constants, never request values.
    const [rows] = await connection.query(
      `SELECT ${field} AS reference_value FROM ${table} WHERE ${field} IN (${refs.map(() => "?").join(",")})
       AND ${condition} GROUP BY ${field} HAVING COUNT(*) > 1`, refs
    );
    return new Set(rows.map(row => String(row.reference_value).toLowerCase()));
  };
  const gatewayDuplicates = await duplicates(gatewayRefs, "payments", "provider_payment_id", "payment_status IN ('paid','refunded')");
  const codDuplicates = await duplicates(codRefs, "cod_collections", "transaction_reference", "collection_status = 'verified' AND collection_method = 'upi'");
  const refundDuplicates = await duplicates(refundRefs, "refunds", "transaction_reference", "refund_status = 'refunded'");
  return orders.map(o => {
    const result = reconcileOrder(o, p.get(o.id), c.get(o.id), r.get(o.id));
    for (const [refs, repeated, flag] of [
      [result.providers, gatewayDuplicates, "DUPLICATE_GATEWAY_REFERENCE"],
      [result.codRefs, codDuplicates, "DUPLICATE_COD_REFERENCE"],
      [result.refundRefs, refundDuplicates, "DUPLICATE_REFUND_REFERENCE"]
    ]) {
      if (refs.some(ref => repeated.has(ref.toLowerCase())) && !result.issues.includes(flag)) result.issues.push(flag);
    }
    return result;
  });
}

async function withSnapshot(pool, operation) {
  const connection = await pool.getConnection();
  try {
    await connection.query("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ");
    await connection.query("START TRANSACTION READ ONLY");
    const result = await operation(connection);
    await connection.commit();
    return result;
  } catch (error) {
    try { await connection.rollback(); } catch { /* original error is authoritative */ }
    throw error;
  } finally { connection.release(); }
}

module.exports = { MAX_DAYS, BATCH_SIZE, istDate, validDate, dateRange, toPaise, reconcileOrder,
  createAggregate, addOrder, finishAggregate, publicRow, codVerificationMatches, readBatch, withSnapshot };
