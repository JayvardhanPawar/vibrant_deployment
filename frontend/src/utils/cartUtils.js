// Keep the same limits and per-line rounding as the existing order API.
export const MAX_CART_PRODUCTS = 50;
export const MAX_ITEM_QUANTITY = 100;

const moneyRound = (value) => Number(value.toFixed(2));

function safeNumber(value, fallback = null) {
  if (value === null || value === undefined || value === "") return fallback;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function paymentAvailability(value) {
  const normalized = String(value ?? "both").trim().toLowerCase();
  return ["cod", "online", "both"].includes(normalized) ? normalized : "both";
}

function taxInclusive(value) {
  return !["0", "false", "no"].includes(String(value ?? 1).toLowerCase());
}

export function maxQuantity(item) {
  return Math.min(MAX_ITEM_QUANTITY, Math.max(0, Math.floor(Number(item.stock_quantity) || 0)));
}

function normalizeProduct(product) {
  const id = Number(product?.id);
  if (!Number.isSafeInteger(id) || id <= 0) return null;
  const price = safeNumber(product.price);
  const stock = safeNumber(product.stock_quantity);
  const delivery = safeNumber(product.delivery_charge ?? 0);
  const gst = safeNumber(product.gst_rate, null);
  if (price === null || stock === null || !Number.isInteger(stock) || delivery === null ||
      (gst !== null && gst > 40)) return null;
  return {
    id,
    name: String(product.name || `Product #${id}`),
    price,
    stock_quantity: stock,
    delivery_charge: delivery,
    image_type: product.image_type || null,
    gst_rate: gst,
    price_includes_gst: taxInclusive(product.price_includes_gst) ? 1 : 0,
    payment_availability: paymentAvailability(product.payment_availability),
    unavailable: stock === 0 ? "Out of stock" : null
  };
}

// Read old localStorage carts safely, merging duplicate IDs and retaining
// temporarily unavailable items so customers can decide whether to remove them.
export function normalizeSavedCart(value) {
  if (!Array.isArray(value)) return [];
  const items = new Map();
  for (const saved of value) {
    const product = normalizeProduct(saved);
    if (!product) continue;
    const quantity = Number(saved.quantity);
    if (!Number.isSafeInteger(quantity) || quantity <= 0) continue;
    const prior = items.get(product.id);
    const nextQuantity = Math.min(MAX_ITEM_QUANTITY, quantity + (prior?.quantity || 0));
    if (!prior && items.size >= MAX_CART_PRODUCTS) continue;
    items.set(product.id, {
      ...product,
      quantity: nextQuantity,
      unavailable: (typeof saved.unavailable === "string" ? saved.unavailable : null) || product.unavailable ||
        (nextQuantity > maxQuantity(product) ? "Requested quantity exceeds available stock" : null)
    });
  }
  return [...items.values()];
}

export function addCartItem(items, product) {
  const details = normalizeProduct(product);
  if (!details) return { items, ok: false, message: "Product details are not available. Refresh and try again." };
  const existing = items.find((item) => item.id === details.id);
  const limit = maxQuantity(details);
  if (limit < 1) return { items, ok: false, message: "This product is out of stock." };
  if (existing && existing.quantity >= limit) {
    return { items, ok: false, message: `You can add up to ${limit} units of this product.` };
  }
  if (!existing && items.length >= MAX_CART_PRODUCTS) {
    return { items, ok: false, message: `You can add up to ${MAX_CART_PRODUCTS} different products per order.` };
  }
  const next = { ...details, quantity: existing ? existing.quantity + 1 : 1 };
  return {
    ok: true,
    items: existing ? items.map((item) => item.id === next.id ? next : item) : [...items, next]
  };
}

export function changeCartQuantity(items, id, requested) {
  const quantity = Number(requested);
  if (!Number.isSafeInteger(quantity) || quantity < 1) return items;
  return items.map((item) => {
    if (item.id !== Number(id) || item.unavailable) return item;
    return { ...item, quantity: Math.min(maxQuantity(item), quantity) };
  });
}

// Reconcile with the published product catalogue; a missing product may
// have been deleted or unpublished. Never silently remove it from the cart.
export function reconcileCart(items, products) {
  const catalogue = new Map(products.map((product) => [Number(product.id), product]));
  const notices = [];
  const next = items.map((old) => {
    const product = normalizeProduct(catalogue.get(old.id));
    if (!product) {
      if (old.unavailable !== "Product no longer available") {
        notices.push(`${old.name}: no longer available.`);
      }
      return { ...old, stock_quantity: 0, unavailable: "Product no longer available" };
    }
    if (product.stock_quantity === 0) {
      if (old.unavailable !== "Out of stock") notices.push(`${old.name}: now out of stock.`);
      return { ...product, quantity: old.quantity };
    }

    const quantity = Math.min(old.quantity, maxQuantity(product));
    const updated = { ...product, quantity };
    if (quantity !== old.quantity) notices.push(`${product.name}: quantity adjusted to ${quantity} based on available stock.`);
    if (old.price !== product.price || old.gst_rate !== product.gst_rate ||
        old.price_includes_gst !== product.price_includes_gst ||
        old.delivery_charge !== product.delivery_charge) {
      notices.push(`${product.name}: price, GST or delivery charge updated.`);
    }
    if (old.payment_availability !== product.payment_availability) {
      notices.push(`${product.name}: available payment methods updated.`);
    }
    if (old.unavailable) notices.push(`${product.name}: available again.`);
    return updated;
  });
  return { items: next, notices };
}

// Match backend/routes/orders.js: GST-exclusive product prices get GST
// added per line; inclusive prices are not taxed twice. Delivery is per unit.
export function calculateLineTotals(item) {
  if (item.unavailable) return { baseTotal: 0, addedGst: 0, subtotal: 0, delivery: 0 };
  const base = Number(item.price) * Number(item.quantity);
  const rate = Number(item.gst_rate || 0);
  const exclusive = !taxInclusive(item.price_includes_gst);
  const baseTotal = moneyRound(base);
  const subtotal = moneyRound(base * (exclusive && rate > 0 ? 1 + rate / 100 : 1));
  const delivery = moneyRound(Number(item.delivery_charge || 0) * Number(item.quantity));
  return {
    baseTotal,
    addedGst: moneyRound(subtotal - baseTotal),
    subtotal,
    delivery
  };
}

export function calculateCartTotals(items) {
  const result = items.reduce((acc, item) => {
    const line = calculateLineTotals(item);
    acc.cartCount += item.quantity;
    acc.cartBaseTotal += line.baseTotal;
    acc.cartGstTotal += line.addedGst;
    acc.cartTotal += line.subtotal;
    acc.cartDeliveryTotal += line.delivery;
    return acc;
  }, { cartCount: 0, cartBaseTotal: 0, cartGstTotal: 0, cartTotal: 0, cartDeliveryTotal: 0 });
  for (const key of Object.keys(result)) result[key] = moneyRound(result[key]);
  return { ...result, cartGrandTotal: moneyRound(result.cartTotal + result.cartDeliveryTotal) };
}

export function getCartPaymentOptions(items) {
  const valid = items.length > 0 && items.every((item) => !item.unavailable);
  return {
    canPayCOD: valid && items.every((item) => ["cod", "both"].includes(item.payment_availability)),
    canPayOnline: valid && items.every((item) => ["online", "both"].includes(item.payment_availability))
  };
}

// Used at submit time to require another review if any order-relevant
// value has changed since the customer saw the checkout summary.
export function cartFingerprint(items) {
  return JSON.stringify(items.map(item => [
    item.id, item.quantity, item.price, item.gst_rate, item.price_includes_gst,
    item.delivery_charge, item.payment_availability, item.unavailable
  ]));
}