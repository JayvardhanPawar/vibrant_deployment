// Order fulfilment rules shared by the admin and delivery API routes.
// Payment collection remains separate from physical delivery.
const orderNext = Object.freeze({
  pending_confirmation: "confirmed",
  pending_review: "confirmed",
  confirmed: "processing",
  processing: "packing",
  packing: "ready_to_ship",
  ready_to_ship: "shipped",
  shipped: "delivered"
});
const deliveryNext = Object.freeze({
  ready_to_ship: ["shipped"],
  shipped: ["in_transit", "out_for_delivery", "delivered", "delivery_failed"],
  in_transit: ["out_for_delivery", "delivered", "delivery_failed"],
  out_for_delivery: ["delivered", "delivery_failed"],
  delivery_failed: ["out_for_delivery"]
});
const dispatchedStates = ["shipped", "in_transit", "out_for_delivery", "delivery_failed", "delivered", "returned"];
const adminStatuses = Object.freeze([...new Set([...Object.values(orderNext), "cancelled"])]);
const staffStatuses = Object.freeze([...new Set(Object.values(deliveryNext).flat())]);

function isReplacement(order) { return Number(order?.is_replacement || 0) === 1; }
function requiresStaff(order) { return order?.payment_method === "cod" || isReplacement(order); }
function isFinal(order) {
  return !order || ["cancelled", "delivered"].includes(order.order_status) ||
    ["delivered", "returned"].includes(order.shipping_status);
}
function dispatched(order) {
  return !!order && (order.order_status === "shipped" || !!order.shipped_at ||
    dispatchedStates.includes(order.shipping_status));
}
function canCancelOrder(order) {
  return !isFinal(order) && !dispatched(order) && !order.packing_started_at &&
    order.shipping_status !== "ready_to_ship" &&
    ["pending_confirmation", "pending_review", "awaiting_customer_approval",
      "confirmed", "processing", "cancellation_requested"].includes(order.order_status);
}
function hasStaff(order) {
  return !!order.delivery_staff_id &&
    (order.delivery_staff_active == null || Number(order.delivery_staff_active) === 1);
}
function paymentBlocks(order) {
  return !isReplacement(order) && order.payment_method === "razorpay" &&
    order.payment_status !== "paid";
}

function adminWorkflow(order) {
  const allowed_statuses = [];
  const result = (reason = "") => ({
    allowed_statuses,
    fulfilment_block_reason: reason,
    assignment_locked: isFinal(order) || !requiresStaff(order),
    can_unassign_delivery: !isFinal(order) && requiresStaff(order) && !dispatched(order)
  });
  if (isFinal(order)) return result("This order is final.");
  if (canCancelOrder(order)) allowed_statuses.push("cancelled");
  if (paymentBlocks(order)) return result("Online payment must be captured before fulfilment.");
  const next = orderNext[order.order_status];
  if (!next) return result("Review the current order status before proceeding.");
  // The order cannot move backwards or be shipped twice after a prior delivery update.
  if (dispatched(order) && order.order_status !== "shipped") {
    return result("The shipment is already in progress. Continue from the delivery dashboard.");
  }
  if (next === "shipped" && requiresStaff(order) && !hasStaff(order)) {
    return result("Assign an active delivery staff member before dispatch.");
  }
  if (next === "delivered" && requiresStaff(order)) {
    return result("The assigned delivery staff must confirm delivery and record the COD payment outcome.");
  }
  allowed_statuses.unshift(next);
  return result();
}

function staffDeliveryStatuses(order) {
  if (isFinal(order) || !requiresStaff(order) || !order.delivery_staff_id || paymentBlocks(order)) return [];
  // Also permit a legacy order stuck at ready_to_ship after a shipping update,
  // so its next staff action can synchronize both fields.
  if (order.shipping_status === "ready_to_ship" && order.order_status !== "ready_to_ship") return [];
  if (order.shipping_status !== "ready_to_ship" &&
      !["ready_to_ship", "shipped"].includes(order.order_status)) return [];
  return [...(deliveryNext[order.shipping_status] || [])];
}

function orderStatusForShipping(status) {
  return status === "delivered" ? "delivered" : "shipped";
}

module.exports = { adminStatuses, staffStatuses, isReplacement, requiresStaff,
  isFinal, dispatched, canCancelOrder, adminWorkflow, staffDeliveryStatuses, orderStatusForShipping };
