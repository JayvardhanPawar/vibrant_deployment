// A pending checkout is scoped to the logged-in customer's ID and this
// browser tab. The ID is for local storage partitioning, not authentication.
const memory = new Map();
const KEY_PREFIX = "printstore_pending_checkout_v1_";

function customerIdFromToken(token) {
  try {
    const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(part.padEnd(Math.ceil(part.length / 4) * 4, "=")));
    const id = Number(payload.id);
    return payload.type === "customer" && Number.isSafeInteger(id) && id > 0 ? id : null;
  } catch { return null; }
}

function storageKey(customerId) {
  return KEY_PREFIX + customerId;
}

function validAttempt(value, customerId) {
  return value && Number(value.customerId) === customerId &&
    /^[a-f0-9]{32}$/.test(value.checkout_request_id) &&
    Number.isSafeInteger(value.address_id) && value.address_id > 0 &&
    ["cod", "razorpay"].includes(value.payment_method) &&
    Number.isFinite(value.expected_total) && value.expected_total >= 0 &&
    Array.isArray(value.items) && value.items.length > 0 && value.items.length <= 50 &&
    value.items.every(item => item && Number.isSafeInteger(item.id) && item.id > 0 &&
      Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= 100);
}

export function readPendingCheckout(token) {
  const customerId = customerIdFromToken(token);
  if (!customerId) return null;
  const key = storageKey(customerId);
  if (memory.has(key)) return memory.get(key);
  try {
    const value = JSON.parse(sessionStorage.getItem(key) || "null");
    if (validAttempt(value, customerId)) {
      memory.set(key, value);
      return value;
    }
  } catch { /* unavailable or invalid browser storage */ }
  return null;
}

export function createCheckoutAttempt(token, { address_id, payment_method, items, expected_total }) {
  const customerId = customerIdFromToken(token);
  if (!customerId) throw new Error("Your customer session is invalid. Please log in again.");
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  const checkout_request_id = Array.from(bytes, n => n.toString(16).padStart(2, "0")).join("");

  const attempt = {
    customerId,
    checkout_request_id,
    address_id: Number(address_id),
    payment_method,
    expected_total: Number(expected_total),
    items: items.map(item => ({ id: Number(item.id), quantity: Number(item.quantity) }))
  };
  if (!validAttempt(attempt, customerId)) throw new Error("Invalid checkout details. Refresh your cart and try again.");
  return attempt;
}

export function savePendingCheckout(attempt) {
  const key = storageKey(attempt.customerId);
  memory.set(key, attempt);
  try { sessionStorage.setItem(key, JSON.stringify(attempt)); }
  catch { /* same-page retries remain available even without storage */ }
}

export function clearPendingCheckout(attempt) {
  const key = storageKey(attempt.customerId);
  memory.delete(key);
  try { sessionStorage.removeItem(key); } catch { /* storage unavailable */ }
}

export function checkoutRequestBody(attempt) {
  const { customerId, ...body } = attempt;
  return body;
}

// These responses mean the server rejected the attempt before placing an
// order. Authentication failures, network failures and 5xx responses are
// deliberately retained as potentially unconfirmed orders.
export function isDefinitiveCheckoutRejection(error) {
  return [400, 404, 409].includes(error?.status) &&
    error?.data?.code !== "CHECKOUT_REQUEST_CONFLICT";
}