const crypto = require("node:crypto");

class PaymentError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function credentials() {
  const keyId = String(process.env.RAZORPAY_KEY_ID || "").trim();
  const keySecret = String(process.env.RAZORPAY_KEY_SECRET || "").trim();
  const webhookSecret = String(process.env.RAZORPAY_WEBHOOK_SECRET || "").trim();
  if (process.env.RAZORPAY_ENABLED !== "true" ||
      !/^rzp_(test|live)_[A-Za-z0-9]+$/.test(keyId) ||
      !keySecret || (keyId.startsWith("rzp_live_") && !webhookSecret)) {
    throw new PaymentError(400, "Online payments are currently unavailable. Please use COD if available or contact support.");
  }
  return { keyId, keySecret, webhookSecret };
}

function isRazorpayEnabled() {
  try { credentials(); return true; } catch { return false; }
}

function amountInPaise(value) {
  const m = /^(\d{1,10})(?:\.(\d{1,2}))?$/.exec(String(value ?? "").trim());
  return m ? Number(m[1]) * 100 + Number((m[2] || "").padEnd(2, "0")) : null;
}

function validProviderOrderId(value) {
  return typeof value === "string" && /^order_[A-Za-z0-9]{1,90}$/.test(value);
}

function validProviderPaymentId(value) {
  return typeof value === "string" && /^pay_[A-Za-z0-9]{1,90}$/.test(value);
}

function validSignature(message, signature, secret) {
  if (typeof signature !== "string" || !/^[a-f0-9]{64}$/i.test(signature) || !secret) return false;
  const expected = crypto.createHmac("sha256", secret).update(message).digest();
  return crypto.timingSafeEqual(expected, Buffer.from(signature, "hex"));
}

function verificationSignature(orderId, paymentId, signature) {
  return validProviderOrderId(orderId) && validProviderPaymentId(paymentId) &&
    validSignature(orderId + "|" + paymentId, signature, credentials().keySecret);
}

function validWebhook(raw, signature) {
  const secret = String(process.env.RAZORPAY_WEBHOOK_SECRET || "").trim();
  return Buffer.isBuffer(raw) && validSignature(raw, signature, secret);
}

async function api(path, method = "GET", body) {
  const { keyId, keySecret } = credentials();
  try {
    const response = await fetch("https://api.razorpay.com/v1" + path, {
      method,
      headers: {
        Authorization: "Basic " + Buffer.from(keyId + ":" + keySecret).toString("base64"),
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) {
      console.error("Razorpay API returned status", response.status, method);
      throw new PaymentError(502, "Payment gateway is temporarily unavailable. Please check payment status before retrying.");
    }
    return await response.json();
  } catch (error) {
    if (error instanceof PaymentError) throw error;
    throw new PaymentError(502, "Unable to reach the payment gateway. Please check payment status before retrying.");
  }
}

function validateProviderOrder(provider, order, amount) {
  if (!validProviderOrderId(provider?.id) || provider.amount !== amount ||
      provider.currency !== "INR" || provider.receipt !== order.order_number) {
    throw new PaymentError(409, "Payment order details do not match. Contact support before paying.");
  }
}

function validateProviderPayment(payment, orderId, amount) {
  if (!validProviderPaymentId(payment?.id) || payment.order_id !== orderId ||
      payment.amount !== amount || payment.currency !== "INR") {
    throw new PaymentError(409, "Payment details do not match this order. Contact support before paying again.");
  }
}

module.exports = {
  PaymentError, credentials, isRazorpayEnabled, amountInPaise,
  validProviderOrderId, validProviderPaymentId, verificationSignature,
  validWebhook, validateProviderOrder, validateProviderPayment,
  createOrder: (order, amount) => api("/orders", "POST", {
    amount, currency: "INR", receipt: order.order_number, partial_payment: false
  }),
  findOrdersByReceipt: receipt => api("/orders?receipt=" + encodeURIComponent(receipt) + "&count=100"),
  fetchOrder: id => api("/orders/" + encodeURIComponent(id)),
  fetchOrderPayments: id => api("/orders/" + encodeURIComponent(id) + "/payments"),
  fetchPayment: id => api("/payments/" + encodeURIComponent(id))
};