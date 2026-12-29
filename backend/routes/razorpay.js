const express = require("express");
const db = require("../db");
const { requireCustomer } = require("../middleware/customerAuth");
const gateway = require("../services/razorpayService");
const { PaymentError } = gateway;
const router = express.Router();

function validId(value) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function summary(order) {
  return { order_id: order.id, payment_status: order.payment_status, order_status: order.order_status };
}

// All payment operations and cancellations lock the same order row first.
async function withPayment(orderId, customerId, work) {
  let connection;
  let result;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [orders] = await connection.query(
      "SELECT * FROM orders WHERE id = ? FOR UPDATE", [orderId]
    );
    const order = orders[0];
    if (!order || (customerId != null && Number(order.customer_id) !== Number(customerId))) {
      throw new PaymentError(404, "Order not found.");
    }
    if (order.payment_method !== "razorpay" || Number(order.is_replacement || 0)) {
      throw new PaymentError(409, "This order is not eligible for Razorpay payment.");
    }
    const [payments] = await connection.query(
      "SELECT * FROM payments WHERE order_id = ? AND payment_method = 'razorpay' FOR UPDATE",
      [orderId]
    );
    if (payments.length !== 1) throw new PaymentError(409, "Invalid payment record. Please contact support.");
    const payment = payments[0];
    const amount = gateway.amountInPaise(order.total_amount);
    if (!Number.isSafeInteger(amount) || amount < 100 || gateway.amountInPaise(payment.amount) !== amount) {
      throw new PaymentError(409, "The payment amount is not valid. Please contact support.");
    }
    result = await work(connection, order, payment, amount);
    await connection.commit();
  } catch (error) {
    if (connection) {
      try { await connection.rollback(); } catch { /* a subsequent check resolves uncertain commits */ }
    }
    throw error;
  } finally {
    if (connection) connection.release();
  }
  // The payment transaction remains committed even if the optional alert fails.
  if (result.notify) {
    const { orderId: id, orderNumber, cancelled } = result.notify;
    try {
      const [admins] = await db.query("SELECT id FROM admins");
      for (const admin of admins) {
        await db.query(
          `INSERT IGNORE INTO admin_notifications
            (admin_id, event_type, title, message, reference_type, reference_id, dedupe_key)
           VALUES (?, ?, ?, ?, 'order', ?, ?)`,
          [admin.id, cancelled ? "payment_refund_required" : "payment_received",
            cancelled ? "Payment received for cancelled order" : "Online payment received",
            cancelled ? `Payment for cancelled order ${orderNumber} was captured. Do not fulfil; review and refund it.`
              : `Razorpay payment for order ${orderNumber} is captured.`,
            id, `${cancelled ? "late_payment" : "payment_received"}:${id}`]
        );
      }
    } catch (error) {
      console.error("Payment notification failed:", error.message);
    }
    delete result.notify;
  }
  return result;
}

// Every paid transition requires trusted Razorpay data and an exact match.
// Failed/authorized callbacks never mark an order paid or restore stock.
async function recordCaptured(connection, order, payment, amount, captured) {
  gateway.validateProviderPayment(captured, payment.provider_order_id, amount);
  if (captured.status !== "captured" || captured.captured !== true || Number(captured.amount_refunded || 0) !== 0) {
    throw new PaymentError(409, "Payment is not fully captured. Check payment status before paying again.");
  }
  if (order.payment_status === "refunded" || payment.payment_status === "refunded") {
    return { ...summary(order), state: "refunded" };
  }
  if (payment.provider_payment_id && payment.provider_payment_id !== captured.id) {
    throw new PaymentError(409, "Another payment is already linked. Please contact support.");
  }
  if (order.payment_status !== "paid" || payment.payment_status !== "paid" || !payment.provider_payment_id) {
    await connection.query(
      "UPDATE payments SET provider_payment_id = ?, payment_status = 'paid' WHERE id = ?",
      [captured.id, payment.id]
    );
    await connection.query("UPDATE orders SET payment_status = 'paid' WHERE id = ?", [order.id]);
    order.payment_status = "paid";
  }
  // A payment can finish in an already opened checkout after cancellation.
  // Record the actual money received, leave the order cancelled, alert for refund.
  return {
    ...summary(order),
    state: "paid",
    notify: { orderId: order.id, orderNumber: order.order_number, cancelled: order.order_status === "cancelled" }
  };
}

function terminal(order) {
  if (order.payment_status === "paid") return { ...summary(order), state: "paid" };
  if (order.payment_status === "refunded") return { ...summary(order), state: "refunded" };
  return null;
}

async function reconcile(connection, order, payment, amount, provider) {
  gateway.validateProviderOrder(provider, order, amount);
  if (provider.id !== payment.provider_order_id) throw new PaymentError(409, "Payment order mismatch.");
  const list = await gateway.fetchOrderPayments(provider.id);
  if (!Array.isArray(list.items)) throw new PaymentError(502, "Payment status is unavailable.");
  const captured = list.items.find(item => item.status === "captured");
  if (captured) return recordCaptured(connection, order, payment, amount, captured);
  // Prevent a second payment while authorization, capture, or a refund is being reconciled.
  if (provider.status === "paid" || list.items.some(item =>
    ["authorized", "refunded"].includes(item.status))) {
    return { ...summary(order), state: "processing" };
  }
  return null;
}

function handleError(res, error) {
  if (error instanceof PaymentError) return res.status(error.status).json({ message: error.message });
  console.error("Razorpay operation failed:", error.message);
  return res.status(503).json({ message: "Payment status could not be confirmed. Please check My Orders before attempting another payment." });
}

// Reuse the same stored gateway order. Creating it after the local order
// commits avoids collecting money for a failed stock reservation.
router.post("/orders/:id/session", requireCustomer, async (req, res) => {
  const id = validId(req.params.id);
  if (!id) return res.status(400).json({ message: "Invalid order ID." });
  const openCheckout = req.body?.open_checkout !== false;
  try {
    const result = await withPayment(id, req.customerId, async (connection, order, payment, amount) => {
      const finished = terminal(order);
      if (finished) return finished;
      let provider;
      if (payment.provider_order_id) {
        if (!gateway.validProviderOrderId(payment.provider_order_id)) throw new PaymentError(409, "Invalid stored payment order.");
        provider = await gateway.fetchOrder(payment.provider_order_id);
        const reconciled = await reconcile(connection, order, payment, amount, provider);
        if (reconciled) return reconciled;
      }
      if (order.order_status === "cancelled" || order.payment_status === "cancelled") {
        return { ...summary(order), state: "cancelled" };
      }
      if (!openCheckout) return { ...summary(order), state: "pending" };
      if (!["pending_confirmation", "pending_review"].includes(order.order_status) ||
          order.quote_response !== "approved" || order.payment_status !== "pending" ||
          payment.payment_status !== "pending") {
        throw new PaymentError(409, "This order cannot be paid right now. Contact support.");
      }
      const { keyId } = gateway.credentials();
      if (!provider) {
        // Recover a provider order if its creation succeeded but the DB commit
        // or gateway response was lost. Never expose two payable gateway IDs.
        const found = await gateway.findOrdersByReceipt(order.order_number);
        if (!Array.isArray(found.items)) throw new PaymentError(502, "Unable to check previous payment attempts.");
        const matches = found.items.filter(item => item.receipt === order.order_number);
        if (matches.length > 1) throw new PaymentError(409, "Multiple payment references found. Contact support before paying.");
        provider = matches[0] || await gateway.createOrder(order, amount);
        gateway.validateProviderOrder(provider, order, amount);
        await connection.query(
          "UPDATE payments SET provider_order_id = ? WHERE id = ?", [provider.id, payment.id]
        );
        payment.provider_order_id = provider.id;
        if (matches.length) {
          const reconciled = await reconcile(connection, order, payment, amount, provider);
          if (reconciled) return reconciled;
        }
      }
      if (!["created", "attempted"].includes(provider.status)) {
        throw new PaymentError(409, "The gateway order is not payable. Contact support.");
      }
      // The client receives the public key and gateway order only after commit.
      return { ...summary(order), state: "checkout", checkout: {
        key: keyId, order_id: provider.id, amount, currency: "INR",
        description: "Order " + order.order_number
      } };
    });
    return res.json(result);
  } catch (error) { return handleError(res, error); }
});

router.post("/orders/:id/verify", requireCustomer, async (req, res) => {
  const id = validId(req.params.id);
  if (!id) return res.status(400).json({ message: "Invalid order ID." });
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
  try {
    const result = await withPayment(id, req.customerId, async (connection, order, payment, amount) => {
      const stored = payment.provider_order_id;
      if (!stored || stored !== razorpay_order_id ||
          !gateway.verificationSignature(stored, razorpay_payment_id, razorpay_signature)) {
        throw new PaymentError(400, "Payment signature verification failed. Contact support if money was deducted.");
      }
      const finished = terminal(order);
      if (finished) return finished;
      const captured = await gateway.fetchPayment(razorpay_payment_id);
      gateway.validateProviderPayment(captured, stored, amount);
      if (captured.id !== razorpay_payment_id) throw new PaymentError(409, "Payment reference mismatch.");
      if (captured.status !== "captured") return { ...summary(order), state: "processing" };
      return recordCaptured(connection, order, payment, amount, captured);
    });
    return res.json(result);
  } catch (error) { return handleError(res, error); }
});

// Registered before express.json() so the original webhook bytes are preserved.
async function webhook(req, res) {
  if (!gateway.validWebhook(req.body, req.get("x-razorpay-signature"))) {
    return res.status(400).json({ message: "Invalid webhook signature." });
  }
  let event;
  try { event = JSON.parse(req.body.toString("utf8")); }
  catch { return res.status(400).json({ message: "Invalid webhook payload." }); }
  if (!["payment.captured", "order.paid"].includes(event.event)) return res.sendStatus(200);
  const captured = event.payload?.payment?.entity;
  if (!gateway.validProviderOrderId(captured?.order_id) || !gateway.validProviderPaymentId(captured?.id)) {
    return res.status(400).json({ message: "Invalid payment event." });
  }
  try {
    const [matches] = await db.query(
      "SELECT order_id FROM payments WHERE provider_order_id = ? AND payment_method = 'razorpay' LIMIT 2",
      [captured.order_id]
    );
    // A shared Razorpay account can receive events for other applications.
    if (!matches.length) return res.sendStatus(200);
    if (matches.length !== 1) throw new Error("Duplicate gateway order binding");
    await withPayment(matches[0].order_id, null, async (connection, order, payment, amount) => {
      if (payment.provider_order_id !== captured.order_id) throw new Error("Gateway order binding changed");
      const finished = terminal(order);
      // Do not let a delayed event reverse completed refunds.
      if (finished?.state === "refunded") return finished;
      return recordCaptured(connection, order, payment, amount, captured);
    });
    return res.sendStatus(200);
  } catch (error) {
    console.error("Razorpay webhook reconciliation failed:", error.message);
    // Non-2xx lets Razorpay retry transient failures.
    return res.sendStatus(503);
  }
}

module.exports = { router, webhook };