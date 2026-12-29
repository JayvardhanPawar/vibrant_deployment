const crypto = require("node:crypto");
// Derive a refund from the original immutable merchandise line total,
// including GST already charged. Shipping is excluded for product returns.
function paise(value) {
  const match = /^(\d{1,10})(?:\.(\d{1,2}))?$/.exec(String(value ?? "").trim());
  if (!match) return null;
  return Number(match[1]) * 100 + Number((match[2] || "").padEnd(2, "0"));
}
function rupees(value) { return (value / 100).toFixed(2); }
function lineRefundPaise(item) {
  const amount = paise(item.original_line_total);
  const purchased = Number(item.original_quantity);
  const returned = Number(item.quantity);
  if (amount === null || !Number.isSafeInteger(purchased) || purchased < 1 ||
      !Number.isSafeInteger(returned) || returned < 1 || returned > purchased) return null;
  const denom = BigInt(purchased);
  const numerator = BigInt(amount) * BigInt(returned);
  // Round a positive rational to the nearest paise, half up.
  return Number((2n * numerator + denom) / (2n * denom));
}
function quoteReturn(items) {
  if (!Array.isArray(items) || !items.length) return { items: [], amount: null };
  let total = 0, valid = true;
  const seen = new Set();
  const annotated = items.map(item => {
    const id = String(item.order_item_id || "");
    const amount = lineRefundPaise(item);
    if (!id || seen.has(id) || amount === null) valid = false;
    seen.add(id);
    total += amount ?? 0;
    return { ...item, refund_line_amount: amount === null ? null : rupees(amount) };
  });
  return { items: annotated, amount: valid && Number.isSafeInteger(total) ? rupees(total) : null };
}
async function loadReturnItems(queryable, returnId, orderId) {
  const [items] = await queryable.query(
    `SELECT pri.id, pri.order_item_id, pri.product_id, pri.product_name, pri.quantity,
            pri.unit_price, oi.quantity AS original_quantity, oi.line_total AS original_line_total
     FROM product_return_items pri
     LEFT JOIN order_items oi ON oi.id = pri.order_item_id AND oi.order_id = ?
       AND oi.product_id = pri.product_id
     WHERE pri.return_id = ? ORDER BY pri.id`,
    [orderId, returnId]
  );
  return quoteReturn(items);
}
const replacementStages = ["packed", "shipped", "out_for_delivery", "delivered"];
function replacementAllowed(item, next, actor) {
  if (!item || item.request_type !== "replacement" || item.inspection_result !== "passed" ||
      item.return_status !== "replacement_pending") return false;
  const current = item.replacement_status || "packed";
  const i = replacementStages.indexOf(current), j = replacementStages.indexOf(next);
  if (i < 0 || j < 0 || current === "delivered") return false;
  if (actor === "delivery") return Boolean(item.replacement_delivery_staff_id) && j === i + 1;
  // Admin can still save same-stage tracking metadata on staff-assigned
  // replacements, but only the assigned driver can advance their delivery.
  return j === i || (!item.replacement_delivery_staff_id && j === i + 1);
}
function validRefundOrder(order, item) {
  return order?.payment_status === "paid" && (item
    ? order.order_status === "delivered" && item.request_type === "refund" &&
      item.return_status === "refund_pending" && item.inspection_result === "passed"
    : order.order_status === "cancelled");
}
function validRefundDestination(encrypted, method) {
  try {
    const key = String(process.env.REFUND_DETAILS_ENCRYPTION_KEY || "");
    const parts = String(encrypted || "").split(":");
    if (!/^[a-f0-9]{64}$/i.test(key) || parts.length !== 3 ||
        !/^[a-f0-9]{24}$/i.test(parts[0]) || !/^[a-f0-9]{32}$/i.test(parts[1]) ||
        !/^(?:[a-f0-9]{2})+$/i.test(parts[2])) return false;
    const decipher = crypto.createDecipheriv("aes-256-gcm", Buffer.from(key, "hex"), Buffer.from(parts[0], "hex"));
    decipher.setAuthTag(Buffer.from(parts[1], "hex"));
    const value = JSON.parse(Buffer.concat([decipher.update(Buffer.from(parts[2], "hex")), decipher.final()]).toString("utf8"));
    if (method === "upi") return /^[\w.\-]{2,256}@[\w.-]{2,64}$/.test(value.upi_id || "");
    return method === "bank_transfer" && Boolean(value.account_holder && value.bank_name) &&
      /^\d{6,34}$/.test(value.account_number || "") && /^[A-Z]{4}0[A-Z0-9]{6}$/.test(value.ifsc || "");
  } catch { return false; }
}
function mayViewDestination(admin) {
  return admin?.role === "master" || ["view", "create", "edit"].some(
    action => admin?.permissions?.refunds?.[action] === true
  );
}
module.exports = { paise, rupees, lineRefundPaise, quoteReturn, loadReturnItems,
  replacementStages, replacementAllowed, validRefundOrder, validRefundDestination, mayViewDestination };
