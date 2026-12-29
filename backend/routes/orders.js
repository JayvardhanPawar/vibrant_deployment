const express = require("express");
const crypto = require("crypto");
const db = require("../db");
const { requireAdmin, requirePermission, requireAnyPermission } = require("../middleware/adminAuth");
const { can: adminCan } = require("../services/adminSecurity");
const { requireCustomer } = require("../middleware/customerAuth");
const { isRazorpayEnabled } = require("../services/razorpayService");
const workflow = require("../services/orderWorkflow");
const returnsFlow = require("../services/returnWorkflow");

const router = express.Router();
const { sendEmail } = require("../services/emailService");
const { getSellerConfig } = require("../services/sellerConfig");
const { calculateInvoice, financialYear, makeDraftNumber } = require("../services/invoiceService");
// Best-effort notification fan-out after a successful business commit.
async function notifyAdmins({ eventType, title, message, referenceType, referenceId, dedupeKey }) {
  try {
    const [admins] = await db.query("SELECT id FROM admins");
    for (const admin of admins) {
      await db.query(
        `INSERT IGNORE INTO admin_notifications
          (admin_id, event_type, title, message, reference_type, reference_id, dedupe_key)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [admin.id, eventType, title, message, referenceType, referenceId, dedupeKey]
      );
    }
  } catch (error) {
    // Notification failures must never roll back an already completed customer action.
    console.error("Create admin notification failed:", error.message);
  }
}

// ================= SHARED HELPERS =================

function validId(value) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

// The existing unique order_number is also the durable checkout identifier.
// A repeated request ID for the same customer always returns the same number.
function makeOrderNumber(customerId, requestId) {
  const hash = crypto.createHash("sha256")
    .update(`checkout:v1:${customerId}:${requestId}`)
    .digest("hex")
    .slice(0, 28)
    .toUpperCase();
  return `VI${hash}`;
}

function amountInPaise(value) {
  if (typeof value !== "number" && typeof value !== "string") return null;
  const match = /^(\d{1,10})(?:\.(\d{1,2}))?$/.exec(String(value).trim());
  if (!match) return null;
  return Number(match[1]) * 100 + Number((match[2] || "").padEnd(2, "0"));
}

// Check the already committed order before checking current stock or prices.
// This matters when the first order succeeded but its response was lost.
async function findCheckoutOrder(connection, customerId, orderNumber, request) {
  const [orders] = await connection.query(
    `SELECT id, order_number, address_id, subtotal, shipping_charge, total_amount,
            shipping_status, quote_response, order_status, payment_method, payment_status
     FROM orders WHERE order_number = ? AND customer_id = ? LIMIT 1`,
    [orderNumber, customerId]
  );
  if (!orders.length) return null;

  const order = orders[0];
  const [items] = await connection.query(
    "SELECT product_id, quantity FROM order_items WHERE order_id = ?",
    [order.id]
  );
  const existingQuantities = new Map();
  for (const item of items) {
    const id = Number(item.product_id);
    existingQuantities.set(id, (existingQuantities.get(id) || 0) + Number(item.quantity));
  }

  const matches = Number(order.address_id) === request.addressId &&
    order.payment_method === request.paymentMethod &&
    amountInPaise(order.total_amount) === request.expectedPaise &&
    existingQuantities.size === request.quantities.size &&
    [...request.quantities].every(([id, quantity]) => existingQuantities.get(id) === quantity);

  const { address_id, ...orderSummary } = order;
  return { matches, order: orderSummary };
}

function refundEncryptionKey() {
  const raw = String(process.env.REFUND_DETAILS_ENCRYPTION_KEY || "");
  if (!/^[a-f0-9]{64}$/i.test(raw)) {
    throw new Error("REFUND_DETAILS_ENCRYPTION_KEY must be a 64-character hex key");
  }
  return Buffer.from(raw, "hex");
}

function encryptRefundDetails(value) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", refundEncryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(value), "utf8"), cipher.final()]);
  return [iv.toString("hex"), cipher.getAuthTag().toString("hex"), encrypted.toString("hex")].join(":");
}

function decryptRefundDetails(value) {
  if (!value) return null;
  const [ivHex, tagHex, encryptedHex] = String(value).split(":");
  if (!ivHex || !tagHex || !encryptedHex) return null;
  const decipher = crypto.createDecipheriv("aes-256-gcm", refundEncryptionKey(), Buffer.from(ivHex, "hex"));
  decipher.setAuthTag(Buffer.from(tagHex, "hex"));
  const plain = Buffer.concat([decipher.update(Buffer.from(encryptedHex, "hex")), decipher.final()]);
  return JSON.parse(plain.toString("utf8"));
}

async function reserveChallanNumber(connection) {
  const fy = financialYear(new Date());
  await connection.query(
    `INSERT INTO delivery_challan_sequences (financial_year, next_number)
     VALUES (?, 1) ON DUPLICATE KEY UPDATE financial_year = VALUES(financial_year)`,
    [fy]
  );
  const [rows] = await connection.query(
    "SELECT next_number FROM delivery_challan_sequences WHERE financial_year = ? FOR UPDATE",
    [fy]
  );
  const sequence = Number(rows[0].next_number);
  await connection.query(
    "UPDATE delivery_challan_sequences SET next_number = next_number + 1 WHERE financial_year = ?",
    [fy]
  );
  return `DC/${fy}/${String(sequence).padStart(5, "0")}`;
}

async function createDeliveryChallan(connection, orderId) {
  const [existing] = await connection.query(
    "SELECT id FROM delivery_challans WHERE order_id = ? LIMIT 1",
    [orderId]
  );
  if (existing.length) return;

  const [orders] = await connection.query(
    `SELECT o.id, o.order_number, o.shipping_address, o.created_at, o.payment_method,
            o.place_of_supply, o.customer_name_snapshot, o.customer_mobile_snapshot,
            c.full_name AS customer_name, c.email AS customer_email,
            c.mobile AS customer_mobile
     FROM orders o LEFT JOIN customers c ON c.id = o.customer_id
     WHERE o.id = ? LIMIT 1`,
    [orderId]
  );
  if (!orders.length) throw new Error("Cannot create challan: order not found");

  const [items] = await connection.query(
    `SELECT product_name, sku, hsn_code, quantity
     FROM order_items WHERE order_id = ? ORDER BY id`,
    [orderId]
  );

  const snapshot = {
    order_number: orders[0].order_number,
    order_date: orders[0].created_at,
    payment_method: orders[0].payment_method,
    customer_name: orders[0].customer_name_snapshot || orders[0].customer_name,
    customer_email: orders[0].customer_email,
    customer_mobile: orders[0].customer_mobile_snapshot || orders[0].customer_mobile,
    place_of_supply: orders[0].place_of_supply || "",
    seller: getSellerConfig(),
    dispatch_reason: "Supply of goods",
    transport_mode: "To be recorded at dispatch",
    vehicle_number: "",
    shipping_address: orders[0].shipping_address,
    items: items.map(item => ({
      product_name: item.product_name,
      sku: item.sku,
      hsn_code: item.hsn_code || "",
      quantity: Number(item.quantity)
    })),
    total_quantity: items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
  };

  await connection.query(
    `INSERT INTO delivery_challans (order_id, challan_number, challan_snapshot)
     VALUES (?, ?, ?)`,
    [orderId, await reserveChallanNumber(connection), JSON.stringify(snapshot)]
  );
}



function escapeEmailHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatEmailMoney(value) {
  const amount = Number(value || 0);
  return `₹${(Number.isFinite(amount) ? amount : 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

async function sendOrderNotification(orderId, event) {
  const [rows] = await db.query(
    `SELECT o.id, o.order_number, o.subtotal, o.shipping_charge,
            o.total_amount, o.payment_method, o.payment_status,
            o.shipping_address, o.created_at,
            c.full_name, c.email
     FROM orders o
     LEFT JOIN customers c ON c.id = o.customer_id
     WHERE o.id = ?
     LIMIT 1`,
    [orderId]
  );

  const order = rows[0];
  if (!order?.email) return;

  if (event === "confirmed") {
    const [items] = await db.query(
      `SELECT product_name, sku, quantity, unit_price, line_total,
              delivery_charge_per_unit, delivery_total
       FROM order_items
       WHERE order_id = ?
       ORDER BY id ASC`,
      [orderId]
    );

    const frontendUrl = String(process.env.FRONTEND_URL || "").trim().replace(/\/$/, "");
    const trackingUrl = frontendUrl
      ? `${frontendUrl}/account/orders/${encodeURIComponent(order.id)}`
      : "";
    const logoUrl = frontendUrl ? `${frontendUrl}/Vlogo.png` : "";
    const customerName = order.full_name || "Customer";
    const itemRows = items.map((item) => {
      const name = escapeEmailHtml(item.product_name || "Product");
      const sku = item.sku ? `<div style="color:#777;font-size:12px;margin-top:3px">SKU: ${escapeEmailHtml(item.sku)}</div>` : "";
      return `<tr>
        <td style="padding:14px 10px;border-bottom:1px solid #eeeeee;color:#292929">${name}${sku}</td>
        <td style="padding:14px 10px;border-bottom:1px solid #eeeeee;text-align:center;color:#292929">${Number(item.quantity || 0)}</td>
        <td style="padding:14px 10px;border-bottom:1px solid #eeeeee;text-align:right;color:#292929">${formatEmailMoney(item.unit_price)}</td>
        <td style="padding:14px 10px;border-bottom:1px solid #eeeeee;text-align:right;color:#292929">${formatEmailMoney(item.line_total)}</td>
      </tr>`;
    }).join("");

    const safeOrderNumber = escapeEmailHtml(order.order_number);
    const safeAddress = escapeEmailHtml(order.shipping_address || "Address not available");
    const safePayment = escapeEmailHtml(String(order.payment_method || "").toUpperCase());
    const orderDate = order.created_at
      ? new Date(order.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })
      : "Not available";
    const supportEmail = process.env.SUPPORT_EMAIL
      ? `<a href="mailto:${escapeEmailHtml(process.env.SUPPORT_EMAIL)}" style="color:#b3121f;text-decoration:none">${escapeEmailHtml(process.env.SUPPORT_EMAIL)}</a>`
      : "our support team";
    const trackButton = trackingUrl
      ? `<a href="${escapeEmailHtml(trackingUrl)}" style="display:inline-block;background:#b51220;color:#ffffff;text-decoration:none;padding:15px 25px;border-radius:9px;font-weight:700">Track Your Order</a>`
      : "";
    const logo = logoUrl
      ? `<img src="${escapeEmailHtml(logoUrl)}" alt="Vibrant Infotech" style="max-width:150px;max-height:48px;display:block;margin-bottom:14px">`
      : `<div style="font-size:17px;font-weight:700;color:#ffffff;margin-bottom:12px">Vibrant Infotech</div>`;

    const html = `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 10px;background:#f4f5f7;font-family:Arial,Helvetica,sans-serif;color:#252525">
  <div style="max-width:760px;margin:0 auto;background:#ffffff;border:1px solid #e8e8e8;border-radius:16px;overflow:hidden">
    <div style="background:#b51220;padding:30px 34px;color:#ffffff">${logo}
      <div style="font-size:28px;line-height:1.25;font-weight:700">Your order is confirmed!</div>
      <div style="font-size:15px;margin-top:9px;color:#ffe9eb">Thank you for shopping with Vibrant Infotech.</div>
    </div>
    <div style="padding:30px 34px">
      <p style="font-size:16px;margin:0 0 12px">Hello <strong>${escapeEmailHtml(customerName)}</strong>,</p>
      <p style="font-size:15px;line-height:1.6;color:#555;margin:0 0 24px">We have received and confirmed your order. Here is your order summary for reference.</p>
      <div style="background:#fff6f6;border:1px solid #f3d3d6;border-radius:10px;padding:16px;margin-bottom:24px">
        <div style="font-size:12px;color:#80575b;text-transform:uppercase;letter-spacing:.5px">Order number</div>
        <div style="font-size:20px;font-weight:700;color:#9f101c;margin-top:5px">${safeOrderNumber}</div>
        <div style="font-size:13px;color:#666;margin-top:8px">Order date: ${escapeEmailHtml(orderDate)} &nbsp; | &nbsp; Payment: ${safePayment}</div>
      </div>
      <h3 style="font-size:17px;margin:0 0 10px">Order summary</h3>
      <div style="overflow-x:auto">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;font-size:14px">
          <thead><tr style="background:#fafafa">
            <th align="left" style="padding:12px 10px;border-bottom:1px solid #dddddd;color:#666;font-size:12px">Product</th>
            <th align="center" style="padding:12px 10px;border-bottom:1px solid #dddddd;color:#666;font-size:12px">Qty</th>
            <th align="right" style="padding:12px 10px;border-bottom:1px solid #dddddd;color:#666;font-size:12px">Price</th>
            <th align="right" style="padding:12px 10px;border-bottom:1px solid #dddddd;color:#666;font-size:12px">Total</th>
          </tr></thead>
          <tbody>${itemRows || `<tr><td colspan="4" style="padding:14px 10px">Order items are not available.</td></tr>`}</tbody>
        </table>
      </div>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:16px;font-size:14px">
        <tr><td style="padding:6px 0;color:#666">Subtotal</td><td align="right" style="padding:6px 0">${formatEmailMoney(order.subtotal)}</td></tr>
        <tr><td style="padding:6px 0;color:#666">Delivery charges</td><td align="right" style="padding:6px 0">${formatEmailMoney(order.shipping_charge)}</td></tr>
        <tr><td style="padding:12px 0;border-top:1px solid #dddddd;font-size:17px;font-weight:700">Order total</td><td align="right" style="padding:12px 0;border-top:1px solid #dddddd;font-size:18px;font-weight:700;color:#a9101d">${formatEmailMoney(order.total_amount)}</td></tr>
      </table>
      <h3 style="font-size:17px;margin:26px 0 9px">Delivery address</h3>
      <div style="font-size:14px;line-height:1.6;color:#555;background:#fafafa;border:1px solid #eeeeee;border-radius:9px;padding:14px">${safeAddress}</div>
      ${trackButton ? `<div style="text-align:center;margin:28px 0 10px">${trackButton}</div>` : ""}
      <p style="font-size:13px;line-height:1.6;color:#777;margin:24px 0 0">If you have any questions about your order, please contact ${supportEmail}.</p>
    </div>
    <div style="background:#fafafa;border-top:1px solid #eeeeee;padding:18px 30px;text-align:center;color:#888;font-size:12px">This is an automated email. Please do not reply directly to this message.<br>© ${new Date().getFullYear()} Vibrant Infotech</div>
  </div>
</body></html>`;

    const text = `Hello ${customerName},\n\nYour order ${order.order_number} has been confirmed.\nOrder date: ${orderDate}\nPayment method: ${order.payment_method}\n\n${items.map((item) => `${item.product_name} x ${item.quantity} - ${formatEmailMoney(item.line_total)}`).join("\n")}\n\nSubtotal: ${formatEmailMoney(order.subtotal)}\nDelivery charges: ${formatEmailMoney(order.shipping_charge)}\nOrder total: ${formatEmailMoney(order.total_amount)}\n\nDelivery address: ${order.shipping_address || "Not available"}\n${trackingUrl ? `Track your order: ${trackingUrl}\n` : ""}\nThank you for shopping with Vibrant Infotech.`;

    await sendEmail({
      to: order.email,
      subject: `Your Order is Confirmed - ${order.order_number}`,
      text,
      html
    });
    return;
  }

  if (event === "delivered") {
    await sendEmail({
      to: order.email,
      subject: `Order Delivered - ${order.order_number}`,
      text: `Hi ${order.full_name || "Customer"},\n\nYour order ${order.order_number} has been delivered successfully.\n\nThank you for shopping with us.`
    });
  }
}

async function sendReturnNotification(returnId, event) {
  const [rows] = await db.query(
    `SELECT pr.return_number, pr.request_type, pr.admin_note,
            o.order_number, c.full_name, c.email
     FROM product_returns pr
     INNER JOIN orders o ON o.id = pr.order_id
     LEFT JOIN customers c ON c.id = pr.customer_id
     WHERE pr.id = ?
     LIMIT 1`,
    [returnId]
  );

  const item = rows[0];
  if (!item?.email) return;

  const isReplacement = item.request_type === "replacement";
  const label = isReplacement ? "Replacement" : "Return";

  const messages = {
    accepted: {
      subject: `${label} Request Accepted - ${item.order_number}`,
      text: `Hi ${item.full_name || "Customer"},

Your ${label.toLowerCase()} request for order ${item.order_number} has been accepted.

We will update you as the process progresses.
${isReplacement ? "" : "\nRefunds are processed within 3–4 business days after the returned product passes inspection and the refund is approved. Bank credit time may vary.\n"}

Thank you.`
    },
    rejected: {
      subject: `${label} Request Update - ${item.order_number}`,
      text: `Hi ${item.full_name || "Customer"},

Your ${label.toLowerCase()} request for order ${item.order_number} could not be approved.

Reason: ${item.admin_note || "Please contact customer support for details."}

Thank you.`
    }
  };

  const message = messages[event];
  if (!message) return;

  await sendEmail({
    to: item.email,
    subject: message.subject,
    text: message.text
  });
}

async function sendReplacementDeliveredNotification(returnId) {
  const [rows] = await db.query(
    `SELECT o.order_number, c.full_name, c.email
     FROM product_returns pr
     INNER JOIN orders o ON o.id = pr.order_id
     LEFT JOIN customers c ON c.id = pr.customer_id
     WHERE pr.id = ?
     LIMIT 1`,
    [returnId]
  );

  const item = rows[0];
  if (!item?.email) return;

  await sendEmail({
    to: item.email,
    subject: `Replacement Delivered - Order ${item.order_number}`,
    text: `Hi ${item.full_name || "Customer"},

Your replacement for order ${item.order_number} has been delivered successfully.

Thank you.`
  });
}




async function addReturnHistory(connection, returnId, oldStatus, newStatus, actorType, actorId, note) {
  await connection.query(
    `INSERT INTO product_return_history (return_id, old_status, new_status, actor_type, actor_id, note)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [returnId, oldStatus || null, newStatus, actorType, actorId || null, note || null]
  );
}

async function addStatusHistory(
  connection,
  orderId,
  oldStatus,
  newStatus,
  actorType,
  actorId,
  note
) {
  await connection.query(
    `INSERT INTO order_status_history
      (order_id, old_status, new_status, changed_by_type, changed_by, note)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      orderId,
      oldStatus || null,
      newStatus,
      actorType,
      actorId || null,
      note || null
    ]
  );
}

// Stock is deducted when an order is placed.
// Restore only inside a transaction after locking the order row.
async function restoreOrderStock(connection, orderId) {
  const [items] = await connection.query(
    `SELECT product_id, quantity
     FROM order_items
     WHERE order_id = ?
     FOR UPDATE`,
    [orderId]
  );

  for (const item of items) {
    await connection.query(
      `UPDATE products
       SET stock_quantity = stock_quantity + ?
       WHERE id = ?`,
      [Number(item.quantity), item.product_id]
    );
  }
}

async function lockOrder(connection, orderId) {
  const [rows] = await connection.query(
    "SELECT * FROM orders WHERE id = ? FOR UPDATE",
    [orderId]
  );

  return rows[0] || null;
}


// Keep the order and payment records in sync when an unpaid order is cancelled.
// Paid transactions are intentionally left as "paid"; they require refund handling.
async function markPendingPaymentCancelled(connection, orderId) {
  await connection.query(
    `UPDATE orders
     SET payment_status = 'cancelled'
     WHERE id = ? AND payment_status = 'pending'`,
    [orderId]
  );

  await connection.query(
    `UPDATE payments
     SET payment_status = 'cancelled'
     WHERE order_id = ? AND payment_status = 'pending'`,
    [orderId]
  );
}

// ================= CREATE CUSTOMER ORDER =================

router.post("/", requireCustomer, async (req, res) => {
  const body = req.body || {};
  const addressId = validId(body.address_id);
  const paymentMethod = String(body.payment_method || "").toLowerCase();
  const requestId = typeof body.checkout_request_id === "string"
    ? body.checkout_request_id.trim().toLowerCase() : "";
  const expectedPaise = amountInPaise(body.expected_total);

  if (!/^[a-f0-9]{32}$/.test(requestId)) {
    return res.status(400).json({
      message: "A valid checkout request ID is required. Refresh checkout and try again.",
      code: "INVALID_CHECKOUT_REQUEST"
    });
  }
  if (expectedPaise === null) {
    return res.status(400).json({
      message: "A valid expected order total is required.",
      code: "INVALID_EXPECTED_TOTAL"
    });
  }

  if (!addressId) {
    return res.status(400).json({
      message: "Please select a delivery address"
    });
  }

  if (!["cod", "razorpay"].includes(paymentMethod)) {
    return res.status(400).json({
      message: "Select a valid payment method"
    });
  }

  const cartItems = Array.isArray(body.items)
    ? body.items
    : [];

  if (!cartItems.length || cartItems.length > 50) {
    return res.status(400).json({
      message: "Your cart is empty or contains too many items"
    });
  }

  const quantities = new Map();

  for (const item of cartItems) {
    const id = validId(item?.id);
    const quantity = Number(item?.quantity);

    if (
      !id ||
      !Number.isInteger(quantity) ||
      quantity <= 0 ||
      quantity > 100
    ) {
      return res.status(400).json({
        message: "Invalid product or quantity in cart"
      });
    }

    const combined = (quantities.get(id) || 0) + quantity;
    if (combined > 100) {
      return res.status(400).json({ message: "Maximum 100 units per product" });
    }
    quantities.set(id, combined);
  }

  const orderNumber = makeOrderNumber(req.customerId, requestId);
  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    // Serialize placement requests for this customer across server instances.
    // The row lock is held until the order and all stock/payment writes commit.
    const [customerRows] = await connection.query(
      "SELECT id FROM customers WHERE id = ? AND is_active = 1 LIMIT 1 FOR UPDATE",
      [req.customerId]
    );

    if (!customerRows.length) {
      await connection.rollback();
      return res.status(401).json({ message: "Customer account is no longer available" });
    }

    const existing = await findCheckoutOrder(connection, req.customerId, orderNumber, {
      addressId, paymentMethod, expectedPaise, quantities
    });

    if (existing) {
      await connection.rollback();
      if (!existing.matches) {
        return res.status(409).json({
          message: "This checkout request belongs to a different order. Check My Orders.",
          code: "CHECKOUT_REQUEST_CONFLICT"
        });
      }
      return res.status(200).json({
        success: true,
        replayed: true,
        message: "This order was already placed.",
        order: existing.order
      });
    }

    // Replays are checked first even if online payments have since been disabled.
    if (paymentMethod === "razorpay" && (!isRazorpayEnabled() || expectedPaise < 100)) {
      await connection.rollback();
      return res.status(400).json({
        message: "Online payment is not available for this order. Select COD if available or contact support."
      });
    }

    const [addresses] = await connection.query(
      `SELECT id, full_name, mobile, address_line1,
              address_line2, city, state, pincode
       FROM customer_addresses
       WHERE id = ? AND customer_id = ?
       LIMIT 1`,
      [addressId, req.customerId]
    );

    if (!addresses.length) {
      await connection.rollback();

      return res.status(404).json({
        message: "Selected delivery address was not found"
      });
    }

    const ids = [...quantities.keys()].sort((a, b) => a - b);
    const placeholders = ids.map(() => "?").join(",");

    const [products] = await connection.query(
      `SELECT id, name, price, stock_quantity, delivery_charge, sku,
              hsn_code, gst_rate, price_includes_gst,
              refund_enabled, replacement_enabled, refund_days, replacement_days,
              payment_availability
       FROM products
       WHERE id IN (${placeholders}) AND is_published = 1
       ORDER BY id FOR UPDATE`,
      ids
    );

    if (products.length !== ids.length) {
      await connection.rollback();

      return res.status(400).json({
        message: "One or more products are no longer available"
      });
    }

    const productById = new Map(
      products.map((product) => [
        Number(product.id),
        product
      ])
    );

    // Enforce product payment rules from the database, not client-supplied cart data.
    const paymentRules = products.map((product) => ({
      name: product.name,
      availability: ["cod", "online", "both"].includes(String(product.payment_availability || "both").toLowerCase())
        ? String(product.payment_availability || "both").toLowerCase()
        : "both"
    }));
    const codAllowed = paymentRules.every((item) => ["cod", "both"].includes(item.availability));
    const onlineAllowed = paymentRules.every((item) => ["online", "both"].includes(item.availability));

    if ((paymentMethod === "cod" && !codAllowed) || (paymentMethod === "razorpay" && !onlineAllowed)) {
      await connection.rollback();
      const restricted = paymentRules.filter((item) =>
        paymentMethod === "cod" ? item.availability === "online" : item.availability === "cod"
      ).map((item) => item.name);
      return res.status(400).json({
        message: `${paymentMethod === "cod" ? "Cash on Delivery" : "Online payment"} is not available for: ${restricted.join(", ")}. Please select an allowed payment method or place separate orders.`
      });
    }

    if (!codAllowed && !onlineAllowed) {
      await connection.rollback();
      return res.status(400).json({
        message: "Your cart contains products with conflicting payment restrictions. Please place separate orders."
      });
    }

    let subtotal = 0;
    let deliveryTotal = 0;
    const orderLines = [];

    for (const [id, quantity] of quantities.entries()) {
      const product = productById.get(id);
      const price = Number(product.price);
      const stock = Number(product.stock_quantity);
      const deliveryCharge = Number(product.delivery_charge || 0);

      if (!Number.isFinite(price) || price < 0) {
        await connection.rollback();

        return res.status(400).json({
          message: `Invalid price for ${product.name}`
        });
      }

      if (!Number.isFinite(deliveryCharge) || deliveryCharge < 0) {
        await connection.rollback();
        return res.status(400).json({
          message: `Invalid delivery charge for ${product.name}`
        });
      }

      if (stock < quantity) {
        await connection.rollback();

        return res.status(409).json({
          message: `Insufficient stock for ${product.name}. Available: ${stock}`
        });
      }

      const priceIncludesGST = Number(product.price_includes_gst ?? 1) === 1;
      const gstRate = product.gst_rate === null || product.gst_rate === undefined ? 0 : Number(product.gst_rate);
      const baseLineValue = price * quantity;
      const lineSubtotal = Number((baseLineValue * (!priceIncludesGST && gstRate > 0 ? 1 + gstRate / 100 : 1)).toFixed(2));
      const lineDelivery = Number((deliveryCharge * quantity).toFixed(2));
      subtotal += lineSubtotal;
      deliveryTotal += lineDelivery;

      orderLines.push({
        product,
        quantity,
        price,
        deliveryCharge,
        lineSubtotal,
        lineDelivery
      });
    }

    subtotal = Number(subtotal.toFixed(2));
    deliveryTotal = Number(deliveryTotal.toFixed(2));
    const totalAmount = Number((subtotal + deliveryTotal).toFixed(2));

    if (amountInPaise(totalAmount) !== expectedPaise) {
      await connection.rollback();
      return res.status(409).json({
        code: "ORDER_TOTAL_CHANGED",
        message: "The final order amount has changed. Review your updated cart before placing the order.",
        totals: {
          subtotal,
          shipping_charge: deliveryTotal,
          total_amount: totalAmount
        }
      });
    }

    const address = addresses[0];

    const addressSnapshot = [
      address.full_name,
      address.mobile,
      address.address_line1,
      address.address_line2,
      address.city,
      address.state,
      address.pincode
    ].filter(Boolean).join(", ");

    const [orderResult] = await connection.query(
      `INSERT INTO orders
        (order_number, customer_id, address_id, shipping_address, place_of_supply,
         customer_name_snapshot, customer_mobile_snapshot,
         subtotal, shipping_charge, total_amount,
         shipping_status, quote_response, order_status,
         payment_method, payment_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
               'quoted', 'approved', 'pending_confirmation', ?, 'pending')`,
      [
        orderNumber,
        req.customerId,
        addressId,
        addressSnapshot,
        address.state || null,
        address.full_name || null,
        address.mobile || null,
        subtotal,
        deliveryTotal,
        totalAmount,
        paymentMethod
      ]
    );

    for (const line of orderLines) {
      await connection.query(
        `INSERT INTO order_items
          (order_id, product_id, product_name, sku, hsn_code, gst_rate, price_includes_gst,
           unit_price, quantity, line_total,
           delivery_charge_per_unit, delivery_total,
           refund_enabled_snapshot, replacement_enabled_snapshot,
           refund_days_snapshot, replacement_days_snapshot)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          orderResult.insertId,
          line.product.id,
          line.product.name,
          line.product.sku || null,
          line.product.hsn_code || null,
          line.product.gst_rate === null || line.product.gst_rate === undefined ? null : Number(line.product.gst_rate),
          Number(line.product.price_includes_gst ?? 1),
          line.price,
          line.quantity,
          line.lineSubtotal,
          line.deliveryCharge,
          line.lineDelivery,
          Number(line.product.refund_enabled ?? 1),
          Number(line.product.replacement_enabled ?? 0),
          Number(line.product.refund_days ?? 7),
          Number(line.product.replacement_days ?? 7)
        ]
      );

      // Reserve stock by deducting it at order placement.
      await connection.query(
        `UPDATE products
         SET stock_quantity = stock_quantity - ?
         WHERE id = ?`,
        [line.quantity, line.product.id]
      );
    }

    await connection.query(
      `INSERT INTO payments
        (order_id, payment_method, amount, payment_status)
       VALUES (?, ?, ?, 'pending')`,
      [
        orderResult.insertId,
        paymentMethod,
        totalAmount
      ]
    );

    await addStatusHistory(
      connection,
      orderResult.insertId,
      null,
      "pending_confirmation",
      "customer",
      req.customerId,
      "Order placed"
    );

    await connection.commit();
    connection.release();
    connection = null;

    await notifyAdmins({
      eventType: "order_placed",
      title: "New customer order",
      message: `Order ${orderNumber} has been placed and is awaiting confirmation.`,
      referenceType: "order",
      referenceId: orderResult.insertId,
      dedupeKey: `order_placed:${orderResult.insertId}`
    });

    return res.status(201).json({
      success: true,
      message: "Your order has been placed successfully.",
      order: {
        id: orderResult.insertId,
        order_number: orderNumber,
        subtotal,
        shipping_charge: deliveryTotal,
        total_amount: totalAmount,
        shipping_status: "quoted",
        quote_response: "approved",
        order_status: "pending_confirmation",
        payment_method: paymentMethod,
        payment_status: "pending"
      }
    });

  } catch (error) {
    if (connection) {
      try { await connection.rollback(); } catch { /* connection may have been lost */ }
    }

    console.error("Create order error:", error.message);

    // A lost connection during commit may mean the order was saved.
    // The client keeps the same request ID and can safely retry.
    return res.status(503).json({
      code: "CHECKOUT_CONFIRMATION_PENDING",
      message: "Order confirmation is temporarily unavailable. Retry the same checkout request to avoid duplicate orders."
    });

  } finally {
    if (connection) connection.release();
  }
});

// ================= CUSTOMER MY ORDERS =================

router.get("/mine", requireCustomer, async (req, res) => {
  try {
    const [orders] = await db.query(
      `SELECT id, order_number, subtotal,
              shipping_charge, total_amount,
              shipping_status, order_status,
              payment_method, payment_status,
              quote_response, quote_expires_at,
              packing_started_at,
              cancellation_requested_at, created_at,
              (SELECT r.refund_status FROM refunds r WHERE r.order_id = orders.id LIMIT 1) AS refund_status,
              (SELECT r.refund_amount FROM refunds r WHERE r.order_id = orders.id LIMIT 1) AS refund_amount,
              (SELECT r.refund_method FROM refunds r WHERE r.order_id = orders.id LIMIT 1) AS refund_method
       FROM orders
       WHERE customer_id = ?
       ORDER BY id DESC`,
      [req.customerId]
    );

    return res.json({
      success: true,
      orders
    });

  } catch (error) {
    console.error("Fetch customer orders error:", error);

    return res.status(500).json({
      message: "Unable to load your orders"
    });
  }
});

// ================= CUSTOMER ORDER DETAILS =================

router.get("/:id", requireCustomer, async (req, res) => {
  const orderId = validId(req.params.id);

  if (!orderId) {
    return res.status(400).json({
      message: "Invalid order ID"
    });
  }

  try {
    const [orders] = await db.query(
      `SELECT id, order_number, shipping_address,
              subtotal, shipping_charge, total_amount,
              shipping_status, order_status,
              payment_method, payment_status,
              quote_response, quote_expires_at,
              packing_started_at, cancellation_reason,
              cancellation_requested_at,
              cancellation_reviewed_at,
              shipped_at, delivered_at, created_at
       FROM orders
       WHERE id = ? AND customer_id = ?
       LIMIT 1`,
      [orderId, req.customerId]
    );

    if (!orders.length) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    const [refundRows] = await db.query(
      `SELECT refund_status, refund_amount, refund_method,
              transaction_reference, admin_note, completed_at, initiated_at
       FROM refunds
       WHERE order_id = ?
       LIMIT 1`,
      [orderId]
    );

    const [returnRows] = await db.query(
      `SELECT id, return_number, reason, customer_note, return_status,
              request_type, refund_payment_method,
              admin_note, delivery_staff_id, pickup_assigned_at, requested_at,
              approved_at, picked_up_at, in_transit_at, received_at,
              inspected_at, inspection_result, inspection_note, completed_at,
              replacement_status, replacement_courier, replacement_tracking_number,
              replacement_dispatch_note, replacement_shipped_at, replacement_delivered_at,
              replacement_delivery_assigned_at
       FROM product_returns WHERE order_id = ? LIMIT 1`,
      [orderId]
    );
    const returnQuote = returnRows.length
      ? await returnsFlow.loadReturnItems(db, returnRows[0].id, orderId)
      : { items: [], amount: null };
    const [returnHistory] = returnRows.length
      ? await db.query(
          `SELECT old_status, new_status, actor_type, note, created_at
           FROM product_return_history WHERE return_id = ? ORDER BY id ASC`,
          [returnRows[0].id]
        )
      : [[]];

   const [items] = await db.query(
  `SELECT id AS order_item_id, product_id, product_name, sku,
          unit_price, quantity, line_total,
          delivery_charge_per_unit, delivery_total,
          refund_enabled_snapshot, replacement_enabled_snapshot,
          refund_days_snapshot, replacement_days_snapshot,
          CASE WHEN ? IS NOT NULL AND NOW() <= DATE_ADD(?, INTERVAL refund_days_snapshot DAY)
               THEN 1 ELSE 0 END AS refund_window_open,
          CASE WHEN ? IS NOT NULL AND NOW() <= DATE_ADD(?, INTERVAL replacement_days_snapshot DAY)
               THEN 1 ELSE 0 END AS replacement_window_open
   FROM order_items
   WHERE order_id = ?`,
  [
    orders[0].delivered_at,
    orders[0].delivered_at,
    orders[0].delivered_at,
    orders[0].delivered_at,
    orderId
  ]
);
    const [history] = await db.query(
      `SELECT old_status, new_status, changed_by_type,
              note, created_at
       FROM order_status_history
       WHERE order_id = ?
       ORDER BY id ASC`,
      [orderId]
    );

    const [cancellationRequests] = await db.query(
      `SELECT
          id,
          order_id,
          customer_id,
          reason,
          status AS request_status,
          admin_note,
          reviewed_by,
          created_at,
          reviewed_at
       FROM order_cancellation_requests
       WHERE order_id = ? AND customer_id = ?
       ORDER BY id DESC`,
      [orderId, req.customerId]
    );

    return res.json({
      success: true,
      order: {
        ...orders[0],
        can_cancel: workflow.canCancelOrder(orders[0]),
        items,
        history,
        refund: refundRows[0] || null,
        product_return: returnRows.length ? { ...returnRows[0], items: returnQuote.items, refund_estimate: returnQuote.amount, history: returnHistory } : null,
        cancellation_requests: cancellationRequests
      }
    });

  } catch (error) {
    console.error("Fetch order details error:", error);

    return res.status(500).json({
      message: "Unable to load order details"
    });
  }
});




// ================= CUSTOMER: REQUEST PRODUCT RETURN =================
router.post("/:id/return", requireCustomer, async (req, res) => {
  const orderId = validId(req.params.id);
  const reason = String(req.body.reason || "").trim().slice(0, 120);
  const customerNote = String(req.body.customer_note || "").trim().slice(0, 2000);
  const requestType = String(req.body.request_type || "refund").toLowerCase();
  const requestedItems = Array.isArray(req.body.items) ? req.body.items : [];
  const refundPaymentMethod = String(req.body.refund_payment_method || "").toLowerCase();
  const refundUpiId = String(req.body.refund_upi_id || "").trim().slice(0, 120);
  const refundBankDetails = {
    account_holder: String(req.body.refund_account_holder || "").trim().slice(0, 150),
    bank_name: String(req.body.refund_bank_name || "").trim().slice(0, 150),
    account_number: String(req.body.refund_account_number || "").replace(/\s+/g, "").slice(0, 34),
    ifsc: String(req.body.refund_ifsc || "").trim().toUpperCase().slice(0, 11)
  };

  if (!orderId || !reason || !["refund", "replacement"].includes(requestType)) {
    return res.status(400).json({ message: "Select a return reason." });
  }
  if (requestType === "refund") {
    if (!["upi", "bank_transfer"].includes(refundPaymentMethod)) {
      return res.status(400).json({ message: "Provide either UPI ID or bank account details for the refund." });
    }
    if (refundPaymentMethod === "upi" && !/^[\w.\-]{2,256}@[\w.-]{2,64}$/.test(refundUpiId)) {
      return res.status(400).json({ message: "Enter a valid UPI ID." });
    }
    if (refundPaymentMethod === "bank_transfer") {
      if (!refundBankDetails.account_holder || !refundBankDetails.bank_name ||
          !/^\d{6,34}$/.test(refundBankDetails.account_number) ||
          !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(refundBankDetails.ifsc)) {
        return res.status(400).json({ message: "Enter valid account holder, bank name, account number and IFSC details." });
      }
    }
  }

  if (!requestedItems.length || requestedItems.length > 30) {
    return res.status(400).json({ message: "Select at least one product to return." });
  }

  const itemMap = new Map();
  for (const item of requestedItems) {
    const itemId = validId(item.order_item_id);
    const quantity = Number(item.quantity);
    if (!itemId || !Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
      return res.status(400).json({ message: "Invalid product or return quantity." });
    }
    if (itemMap.has(itemId)) {
      return res.status(400).json({ message: "A product was selected more than once." });
    }
    itemMap.set(itemId, quantity);
  }

  let encryptedRefundDetails = null;
  if (requestType === "refund") {
    try {
      encryptedRefundDetails = encryptRefundDetails(refundPaymentMethod === "upi"
        ? { upi_id: refundUpiId }
        : refundBankDetails);
    } catch (encryptionError) {
      console.error("Refund destination encryption configuration error:", encryptionError.message);
      return res.status(500).json({ message: "Refund payment details are not securely configured. Please contact support." });
    }
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [orders] = await connection.query(
      `SELECT id, customer_id, order_status, shipping_status, delivered_at, payment_status, is_replacement
       FROM orders WHERE id = ? FOR UPDATE`,
      [orderId]
    );
    const order = orders[0];

    if (!order || Number(order.customer_id) !== Number(req.customerId)) {
      await connection.rollback();
      return res.status(404).json({ message: "Order not found." });
    }
    if (order.order_status !== "delivered" || order.shipping_status !== "delivered" || !order.delivered_at) {
      await connection.rollback();
      return res.status(409).json({ message: "Only delivered orders can be returned." });
    }

    if (order.payment_status !== "paid" || Number(order.is_replacement || 0)) {
      await connection.rollback();
      return res.status(409).json({ message: "The original order payment must be verified before requesting a return or replacement." });
    }
    const [priorRefund] = await connection.query("SELECT id FROM refunds WHERE order_id = ? LIMIT 1", [orderId]);
    if (priorRefund.length) {
      await connection.rollback();
      return res.status(409).json({ message: "A refund record already exists for this order. Contact support." });
    }

    const [existing] = await connection.query(
      "SELECT id FROM product_returns WHERE order_id = ? LIMIT 1",
      [orderId]
    );
    if (existing.length) {
      await connection.rollback();
      return res.status(409).json({ message: "A return request already exists for this order." });
    }

    const ids = [...itemMap.keys()];
    const placeholders = ids.map(() => "?").join(",");
    const [orderItems] = await connection.query(
      `SELECT oi.id, oi.product_id, oi.product_name, oi.quantity, oi.unit_price,
              oi.refund_enabled_snapshot, oi.replacement_enabled_snapshot,
              oi.refund_days_snapshot, oi.replacement_days_snapshot,
              CASE WHEN NOW() <= DATE_ADD(o.delivered_at, INTERVAL
                CASE WHEN ? = 'refund' THEN oi.refund_days_snapshot
                     ELSE oi.replacement_days_snapshot END DAY)
                THEN 1 ELSE 0 END AS within_policy_window
       FROM order_items oi
       INNER JOIN orders o ON o.id = oi.order_id
       WHERE oi.order_id = ? AND oi.id IN (${placeholders})
       FOR UPDATE`,
      [requestType, orderId, ...ids]
    );
    if (orderItems.length !== ids.length) {
      await connection.rollback();
      return res.status(400).json({ message: "One or more selected items do not belong to this order." });
    }
    for (const item of orderItems) {
      const allowed = requestType === "refund"
        ? Number(item.refund_enabled_snapshot)
        : Number(item.replacement_enabled_snapshot);
      if (!allowed) {
        await connection.rollback();
        return res.status(409).json({
          message: `${item.product_name} is not eligible for ${requestType === "refund" ? "refund" : "replacement"}.`
        });
      }
      if (!Number(item.within_policy_window)) {
        await connection.rollback();
        const days = requestType === "refund" ? item.refund_days_snapshot : item.replacement_days_snapshot;
        return res.status(409).json({
          message: `The ${days}-day ${requestType} period has expired for ${item.product_name}.`
        });
      }
      if (itemMap.get(Number(item.id)) > Number(item.quantity)) {
        await connection.rollback();
        return res.status(400).json({ message: `Return quantity exceeds purchased quantity for ${item.product_name}.` });
      }
    }

    const returnNumber = `RET${Date.now()}${require("crypto").randomInt(1000, 9999)}`;
    const [created] = await connection.query(
      `INSERT INTO product_returns
        (order_id, customer_id, return_number, reason, customer_note, return_status,
         request_type, refund_payment_method, refund_destination_encrypted)
       VALUES (?, ?, ?, ?, ?, 'requested', ?, ?, ?)`,
      [orderId, req.customerId, returnNumber, reason, customerNote || null, requestType,
        requestType === "refund" ? refundPaymentMethod : null, encryptedRefundDetails]
    );
    for (const item of orderItems) {
      await connection.query(
        `INSERT INTO product_return_items
          (return_id, order_item_id, product_id, product_name, quantity, unit_price)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [created.insertId, item.id, item.product_id, item.product_name,
          itemMap.get(Number(item.id)), item.unit_price]
      );
    }

    await addReturnHistory(connection, created.insertId, null, "requested", "customer", req.customerId, `Customer submitted a ${requestType} request`);
    await connection.commit();
    connection.release();
    connection = null;

    await notifyAdmins({
      eventType: requestType === "replacement" ? "replacement_requested" : "return_requested",
      title: requestType === "replacement" ? "New replacement request" : "New return request",
      message: `${requestType === "replacement" ? "Replacement" : "Return"} ${returnNumber} submitted for order #${orderId}.`,
      referenceType: "return",
      referenceId: created.insertId,
      dedupeKey: `${requestType}_requested:${created.insertId}`
    });

    return res.status(201).json({
      success: true,
      message: `Your ${requestType} request has been submitted.`,
      return: { id: created.insertId, return_number: returnNumber, return_status: "requested" }
    });
  } catch (error) {
    if (connection) await connection.rollback();
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "A return request already exists for this order." });
    }
    console.error("Customer return request error:", error);
    return res.status(500).json({ message: "Unable to submit return request." });
  } finally {
    if (connection) connection.release();
  }
});

// ================= CUSTOMER: CANCEL BEFORE PACKING =================

router.post("/:id/cancel", requireCustomer, async (req, res) => {
  const orderId = validId(req.params.id);

  const reason = String(
    req.body.reason || "Customer requested cancellation"
  ).trim().slice(0, 500);

  if (!orderId) {
    return res.status(400).json({
      message: "Invalid order ID"
    });
  }

  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const order = await lockOrder(connection, orderId);

    if (
      !order ||
      Number(order.customer_id) !== Number(req.customerId)
    ) {
      await connection.rollback();

      return res.status(404).json({
        message: "Order not found"
      });
    }

    if (order.order_status === "cancelled") {
      await connection.rollback();

      return res.status(409).json({
        message: "This order is already cancelled"
      });
    }

    if (!workflow.canCancelOrder(order)) {
      await connection.rollback();

      return res.status(409).json({
        message: "Orders cannot be cancelled after packing has started."
      });
    }

    const oldStatus = order.order_status;

    await restoreOrderStock(connection, orderId);

    await connection.query(
      `UPDATE orders
       SET order_status = 'cancelled',
           cancellation_reason = ?,
           cancellation_requested_at = NOW(),
           cancellation_reviewed_at = NOW()
       WHERE id = ?`,
      [reason || "Customer requested cancellation", orderId]
    );

    await markPendingPaymentCancelled(connection, orderId);

    await connection.query(
  `UPDATE order_shipping_quotes
   SET response = 'expired'
   WHERE order_id = ? AND response = 'pending'`,
  [orderId]
);

    await addStatusHistory(
      connection,
      orderId,
      oldStatus,
      "cancelled",
      "customer",
      req.customerId,
      reason
    );

    await connection.commit();

    // Notify every admin only after the cancellation transaction is committed.
    // The dedupe key prevents duplicate alerts for the same order cancellation.
    await notifyAdmins({
      eventType: "order_cancelled",
      title: "Customer cancelled an order",
      message: `Order ${order.order_number || `#${orderId}`} was cancelled by the customer. Reason: ${reason}`.slice(0, 500),
      referenceType: "order",
      referenceId: orderId,
      dedupeKey: `order_cancelled:${orderId}`
    });

    return res.json({
      success: true,
      message: "Your order has been cancelled."
    });

  } catch (error) {
    if (connection) await connection.rollback();

    console.error("Customer cancel order error:", error);

    return res.status(500).json({
      message: "Unable to cancel this order"
    });

  } finally {
    if (connection) connection.release();
  }
});

// ================= CUSTOMER: REQUEST CANCELLATION AFTER PACKING =================

router.post("/:id/cancellation-request", requireCustomer, async (req, res) => {
  return res.status(409).json({
    message: "Cancellation is unavailable after packing has started."
  });
});




// ================= ADMIN AUTHENTICATION =================

// ================= ADMIN: VIEW ALL ORDERS =================

router.get("/admin/all", requireAdmin, requirePermission("orders", "view"), async (req, res) => {
  try {
    const [orders] = await db.query(
      `SELECT
          o.id,
          o.order_number,
          o.customer_id,
          o.address_id,
          o.subtotal,
          o.shipping_charge,
          o.total_amount,
          o.shipping_status,
          o.order_status,
          o.payment_method,
          o.payment_status,
          o.quote_response,
          o.quote_expires_at,
          o.packing_started_at,
          o.shipped_at,
          o.delivery_staff_id,
          o.is_replacement,
          COALESCE(ds.is_active, 0) AS delivery_staff_active,
          ds.full_name AS delivery_staff_name,
          o.cancellation_requested_at,
          o.created_at,
          c.full_name AS customer_name,
          c.email AS customer_email,
          c.mobile AS customer_mobile,
          (
            SELECT COUNT(*)
            FROM order_cancellation_requests cr
            WHERE cr.order_id = o.id
              AND cr.status = 'pending'
          ) AS pending_cancellation_requests
       FROM orders o
       LEFT JOIN customers c
          ON c.id = o.customer_id
       LEFT JOIN delivery_staff ds
          ON ds.id = o.delivery_staff_id
       ORDER BY o.id DESC`
    );

    return res.json({
      success: true,
      orders: orders.map(order => ({ ...order, ...workflow.adminWorkflow(order) }))
    });

  } catch (error) {
    console.error("Admin list orders error:", error);

    return res.status(500).json({
      message: "Unable to load orders",
      error: error.message
    });
  }
});


// ================= ADMIN: ORDER DETAILS =================


// ================= ADMIN: PRODUCT RETURN MANAGEMENT =================
router.get("/admin/returns", requireAdmin, requirePermission("returns_replacements", "view"), async (req, res) => {
  const allowed = ["requested", "under_review", "approved", "rejected", "pickup_pending", "pickup_assigned", "picked_up", "in_transit", "received_at_warehouse", "inspection_pending", "inspection_passed", "inspection_failed", "refund_pending", "refund_processing", "replacement_pending", "replacement_delivered", "completed", "closed", "cancelled"];
  const status = allowed.includes(String(req.query.status || "")) ? String(req.query.status) : null;
  try {
    const [returns] = await db.query(
      `SELECT pr.*, o.order_number, o.shipping_address, o.payment_status,
              c.full_name AS customer_name, c.mobile AS customer_mobile,
              ds.full_name AS delivery_staff_name
       FROM product_returns pr
       INNER JOIN orders o ON o.id = pr.order_id
       LEFT JOIN customers c ON c.id = pr.customer_id
       LEFT JOIN delivery_staff ds ON ds.id = pr.delivery_staff_id
       ${status ? "WHERE pr.return_status = ?" : ""}
       ORDER BY pr.requested_at DESC`, status ? [status] : []
    );
    for (const item of returns) {
      if (item.request_type === "refund" && item.refund_destination_encrypted && returnsFlow.mayViewDestination(req.admin)) {
        try {
          item.refund_destination = decryptRefundDetails(item.refund_destination_encrypted);
        } catch (decryptError) {
          console.error("Unable to decrypt refund destination for return", item.id, decryptError.message);
          item.refund_destination = null;
        }
      }
      delete item.refund_destination_encrypted;
      const quote = await returnsFlow.loadReturnItems(db, item.id, item.order_id);
      item.items = quote.items;
      item.refund_estimate = quote.amount;
    }
    return res.json({ success: true, returns });
  } catch (error) {
    console.error("Admin return list error:", error);
    return res.status(500).json({ message: "Unable to load return requests" });
  }
});

router.patch("/admin/returns/:id/review", requireAdmin, requirePermission("returns_replacements", "edit"), async (req, res) => {
  const returnId = validId(req.params.id);
  const decision = String(req.body.decision || "").toLowerCase();
  const staffId = req.body.delivery_staff_id == null || req.body.delivery_staff_id === "" ? null : validId(req.body.delivery_staff_id);
  const note = String(req.body.admin_note || "").trim().slice(0, 2000) || null;
  if (!returnId || !["approve", "reject"].includes(decision) || (req.body.delivery_staff_id != null && req.body.delivery_staff_id !== "" && !staffId)) return res.status(400).json({ message: "Invalid return review details" });
  let connection;
  try {
    connection = await db.getConnection(); await connection.beginTransaction();
    const [rows] = await connection.query("SELECT * FROM product_returns WHERE id = ? FOR UPDATE", [returnId]);
    const item = rows[0];
    if (!item) { await connection.rollback(); return res.status(404).json({ message: "Return request not found" }); }
    if (!["requested", "under_review"].includes(item.return_status)) { await connection.rollback(); return res.status(409).json({ message: "This return request has already been reviewed" }); }
    if (decision === "reject") {
      if (!note) { await connection.rollback(); return res.status(400).json({ message: "Add a reason before rejecting the return" }); }
      await connection.query("UPDATE product_returns SET return_status = 'rejected', admin_note = ?, assigned_by = ? WHERE id = ?", [note, req.admin.id, returnId]);
      await addReturnHistory(connection, returnId, item.return_status, "rejected", "admin", req.admin.id, note);
    } else {
      if (staffId) {
        const [staff] = await connection.query("SELECT id FROM delivery_staff WHERE id = ? AND is_active = 1 LIMIT 1", [staffId]);
        if (!staff.length) { await connection.rollback(); return res.status(404).json({ message: "Active delivery staff member not found" }); }
      }
      const nextStatus = staffId ? "pickup_assigned" : "pickup_pending";
      await connection.query(`UPDATE product_returns SET return_status = ?, delivery_staff_id = ?, approved_at = NOW(), pickup_assigned_at = CASE WHEN ? IS NULL THEN NULL ELSE NOW() END, admin_note = ?, assigned_by = ? WHERE id = ?`, [nextStatus, staffId, staffId, note, req.admin.id, returnId]);
      await addReturnHistory(connection, returnId, item.return_status, "approved", "admin", req.admin.id, note || "Return request approved");
      await addReturnHistory(connection, returnId, "approved", nextStatus, "admin", req.admin.id, staffId ? "Pickup assigned to delivery staff" : "Awaiting delivery staff assignment");
    }
    await connection.commit();

    // Notify after the review has been committed.
    try {
      if (decision === "reject") {
        await sendReturnNotification(returnId, "rejected");
      } else if (item.request_type !== "replacement") {
        await sendReturnNotification(returnId, "accepted");
      }
    } catch (emailError) {
      console.error("Return/replacement review email failed:", emailError.message);
    }

    return res.json({
      success: true,
      message: decision === "approve" ? "Return approved" : "Return rejected"
    });
  } catch (error) {
    if (connection) await connection.rollback(); console.error("Review return error:", error);
    return res.status(500).json({ message: "Unable to review return request" });
  } finally { if (connection) connection.release(); }
});


router.post("/admin/returns/:id/create-replacement", requireAdmin, requirePermission("returns_replacements", "create"), async (req, res) => {
  return res.status(410).json({
    message: "Separate replacement orders are disabled. Manage replacement dispatch on the original order."
  });
});

router.patch("/admin/returns/:id/assign", requireAdmin, requirePermission("returns_replacements", "edit"), async (req, res) => {
  const returnId = validId(req.params.id); const staffId = validId(req.body.delivery_staff_id);
  if (!returnId || !staffId) return res.status(400).json({ message: "Select a valid delivery staff member" });
  let connection;
  try {
    connection = await db.getConnection(); await connection.beginTransaction();
    const [rows] = await connection.query("SELECT * FROM product_returns WHERE id = ? FOR UPDATE", [returnId]); const item = rows[0];
    if (!item) { await connection.rollback(); return res.status(404).json({ message: "Return request not found" }); }
    if (!["pickup_pending", "pickup_assigned"].includes(item.return_status)) { await connection.rollback(); return res.status(409).json({ message: "This return is not awaiting pickup assignment" }); }
    const [staff] = await connection.query("SELECT id FROM delivery_staff WHERE id = ? AND is_active = 1 LIMIT 1", [staffId]);
    if (!staff.length) { await connection.rollback(); return res.status(404).json({ message: "Active delivery staff member not found" }); }
    await connection.query("UPDATE product_returns SET delivery_staff_id = ?, return_status = 'pickup_assigned', pickup_assigned_at = NOW(), assigned_by = ? WHERE id = ?", [staffId, req.admin.id, returnId]);
    await addReturnHistory(connection, returnId, item.return_status, "pickup_assigned", "admin", req.admin.id, "Return pickup assigned or reassigned");
    await connection.commit(); return res.json({ success: true, message: "Return pickup assigned" });
  } catch (error) {
    if (connection) await connection.rollback(); console.error("Assign return pickup error:", error);
    return res.status(500).json({ message: "Unable to assign return pickup" });
  } finally { if (connection) connection.release(); }
});

// Assign replacement delivery to a delivery partner without creating another order.
router.patch("/admin/returns/:id/assign-replacement", requireAdmin, requirePermission("returns_replacements", "edit"), async (req, res) => {
  const returnId = validId(req.params.id);
  const staffId = validId(req.body.delivery_staff_id);
  if (!returnId || !staffId) {
    return res.status(400).json({ message: "Select a valid delivery partner." });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [rows] = await connection.query(
      "SELECT * FROM product_returns WHERE id = ? FOR UPDATE",
      [returnId]
    );
    const item = rows[0];
    if (!item) {
      await connection.rollback();
      return res.status(404).json({ message: "Replacement request not found." });
    }
    if (item.request_type !== "replacement" || item.inspection_result !== "passed" || item.return_status !== "replacement_pending") {
      await connection.rollback();
      return res.status(409).json({ message: "The replacement must pass warehouse inspection before delivery assignment." });
    }
    if (item.replacement_status === "delivered") {
      await connection.rollback();
      return res.status(409).json({ message: "This replacement has already been delivered." });
    }

    if (!item.replacement_delivery_staff_id && item.replacement_status && item.replacement_status !== "packed") {
      await connection.rollback();
      return res.status(409).json({ message: "This replacement has already been dispatched through the courier workflow." });
    }
    if (String(item.replacement_delivery_staff_id || "") === String(staffId)) {
      await connection.rollback();
      return res.json({ success: true, message: "Replacement delivery is already assigned.", replacement_delivery_staff_id: staffId });
    }

    const [staff] = await connection.query(
      "SELECT id, full_name FROM delivery_staff WHERE id = ? AND is_active = 1 LIMIT 1",
      [staffId]
    );
    if (!staff.length) {
      await connection.rollback();
      return res.status(404).json({ message: "Active delivery partner not found." });
    }

    await connection.query(
      `UPDATE product_returns
       SET replacement_delivery_staff_id = ?,
           replacement_delivery_assigned_at = NOW(),
           replacement_status = COALESCE(replacement_status, 'packed'),
           assigned_by = ?
       WHERE id = ?`,
      [staffId, req.admin.id, returnId]
    );
    await addReturnHistory(
      connection,
      returnId,
      item.replacement_status ? `replacement_${item.replacement_status}` : "replacement_pending",
      "replacement_delivery_assigned",
      "admin",
      req.admin.id,
      `Replacement delivery assigned to ${staff[0].full_name}`
    );

    await connection.commit();
    return res.json({
      success: true,
      message: `Replacement delivery assigned to ${staff[0].full_name}.`,
      replacement_delivery_staff_id: Number(staffId)
    });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Assign replacement delivery error:", error);
    return res.status(500).json({ message: "Unable to assign replacement delivery." });
  } finally {
    if (connection) connection.release();
  }
});

router.patch("/admin/returns/:id/inspection", requireAdmin, requirePermission("returns_replacements", "edit"), async (req, res) => {
  const returnId = validId(req.params.id); const result = String(req.body.result || "").toLowerCase();
  const note = String(req.body.inspection_note || "").trim().slice(0, 2000);
  if (!returnId || !["passed", "failed"].includes(result) || !note) return res.status(400).json({ message: "Select an inspection result and enter inspection notes" });
  let connection;
  try {
    connection = await db.getConnection(); await connection.beginTransaction();
    const [rows] = await connection.query("SELECT * FROM product_returns WHERE id = ? FOR UPDATE", [returnId]); const item = rows[0];
    if (!item) { await connection.rollback(); return res.status(404).json({ message: "Return request not found" }); }
    if (!["received_at_warehouse", "inspection_pending"].includes(item.return_status)) { await connection.rollback(); return res.status(409).json({ message: "The returned product must be received at the warehouse before inspection" }); }
    let nextStatus = "inspection_failed";

    if (result === "passed" && item.request_type === "replacement") {
      // Reserve replacement stock only after warehouse inspection passes.
      const [returnItems] = await connection.query(
        `SELECT product_id, SUM(quantity) AS quantity
         FROM product_return_items
         WHERE return_id = ?
         GROUP BY product_id
         ORDER BY product_id`,
        [returnId]
      );

      if (!returnItems.length || returnItems.some(row => !Number.isSafeInteger(Number(row.quantity)) || Number(row.quantity) <= 0)) {
        await connection.rollback();
        return res.status(409).json({ message: "No valid replacement item quantities. Review this request." });
      }
      for (const returnItem of returnItems) {
        const [stockUpdate] = await connection.query(
          `UPDATE products
           SET stock_quantity = stock_quantity - ?
           WHERE id = ? AND stock_quantity >= ?`,
          [Number(returnItem.quantity), returnItem.product_id, Number(returnItem.quantity)]
        );
        if (stockUpdate.affectedRows !== 1) {
          await connection.rollback();
          return res.status(409).json({
            message: "Replacement stock is insufficient for one or more requested products. Restock the item before passing inspection."
          });
        }
      }
      nextStatus = "replacement_pending";
    } else if (result === "passed") {
      nextStatus = "refund_pending";
    }

    await connection.query("UPDATE product_returns SET return_status = ?, inspection_result = ?, inspection_note = ?, inspected_at = NOW(), inspected_by = ?, admin_note = COALESCE(?, admin_note) WHERE id = ?", [nextStatus, result, note, req.admin.id, note, returnId]);
    await addReturnHistory(connection, returnId, item.return_status, nextStatus, "admin", req.admin.id, `Inspection ${result}: ${note}`);
    await connection.commit();
    connection.release();
    connection = null;

    // A replacement is accepted only after warehouse inspection passes.
    if (result === "passed" && item.request_type === "replacement") {
      try {
        await sendReturnNotification(returnId, "accepted");
      } catch (emailError) {
        console.error("Replacement acceptance email failed:", emailError.message);
      }
    }

    return res.json({
      success: true,
      message: result !== "passed"
        ? "Inspection failed. Further processing is blocked pending admin resolution."
        : item.request_type === "replacement"
          ? "Inspection passed. Replacement stock has been reserved and is awaiting dispatch."
          : "Inspection passed. Refund can now be initiated."
    });
  } catch (error) {
    if (connection) await connection.rollback(); console.error("Return inspection error:", error);
    return res.status(500).json({ message: "Unable to save inspection result" });
  } finally { if (connection) connection.release(); }
});

// ================= ADMIN: UPDATE REPLACEMENT DISPATCH TRACKING =================
// Tracking belongs to the existing product_return and original order. This route
// deliberately does not insert an order, order item, or payment.
router.patch("/admin/returns/:id/replacement-tracking", requireAdmin, requirePermission("returns_replacements", "edit"), async (req, res) => {
  const returnId = validId(req.params.id);
  const status = String(req.body.replacement_status || "").trim().toLowerCase();
  const courier = String(req.body.replacement_courier || "").trim().slice(0, 150);
  const trackingNumber = String(req.body.replacement_tracking_number || "").trim().slice(0, 150);
  const dispatchNote = String(req.body.replacement_dispatch_note || "").trim().slice(0, 2000);
  const statusOrder = { packed: 1, shipped: 2, out_for_delivery: 3, delivered: 4 };

  if (!returnId || !Object.prototype.hasOwnProperty.call(statusOrder, status)) {
    return res.status(400).json({ message: "Select a valid replacement dispatch status." });
  }
  if (!courier || !trackingNumber) {
    return res.status(400).json({ message: "Enter both courier name and tracking number." });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [rows] = await connection.query(
      "SELECT * FROM product_returns WHERE id = ? FOR UPDATE",
      [returnId]
    );
    const item = rows[0];
    if (!item) {
      await connection.rollback();
      return res.status(404).json({ message: "Replacement request not found." });
    }
    if (!returnsFlow.replacementAllowed(item, status, "admin")) {
      await connection.rollback();
      return res.status(409).json({
        message: "Replacement must pass inspection and advance one stage at a time. If a delivery partner is assigned, only that partner can advance delivery."
      });
    }
    const previous = String(item.replacement_status || "packed");
    if (previous === status && item.replacement_courier === courier &&
        item.replacement_tracking_number === trackingNumber &&
        String(item.replacement_dispatch_note || "") === dispatchNote) {
      await connection.rollback();
      return res.json({ success: true, message: "Tracking is already up to date.", replacement_status: status });
    }

    await connection.query(
      `UPDATE product_returns
       SET replacement_status = ?,
           replacement_courier = ?,
           replacement_tracking_number = ?,
           replacement_dispatch_note = ?,
           replacement_shipped_at = CASE WHEN ? IN ('shipped', 'out_for_delivery', 'delivered') THEN COALESCE(replacement_shipped_at, NOW()) ELSE replacement_shipped_at END,
           replacement_delivered_at = CASE WHEN ? = 'delivered' THEN COALESCE(replacement_delivered_at, NOW()) ELSE replacement_delivered_at END,
           return_status = CASE WHEN ? = 'delivered' THEN 'replacement_delivered' ELSE return_status END
       WHERE id = ?`,
      [status, courier, trackingNumber, dispatchNote || null, status, status, status, returnId]
    );

    const activityNote = [
      `Courier: ${courier}`,
      `AWB: ${trackingNumber}`,
      dispatchNote || null
    ].filter(Boolean).join(" · ");
    await addReturnHistory(
      connection,
      returnId,
      previous ? `replacement_${previous}` : null,
      `replacement_${status}`,
      "admin",
      req.admin.id,
      activityNote
    );

    await connection.commit();
    connection.release();
    connection = null;

    if (status === "delivered") {
      try {
        await sendReplacementDeliveredNotification(returnId);
      } catch (emailError) {
        console.error("Replacement delivery email failed:", emailError.message);
      }
    }

    return res.json({
      success: true,
      message: "Replacement dispatch tracking and return activity updated on the original order.",
      replacement_status: status
    });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Update replacement tracking error:", error);
    return res.status(500).json({ message: "Unable to update replacement dispatch tracking." });
  } finally {
    if (connection) connection.release();
  }
});

router.get("/admin/delivery-staff-report", requireAdmin, requirePermission("reports", "view"), async (req, res) => {
  try {
    const [staff] = await db.query(
      `SELECT id, full_name, mobile, is_active
       FROM delivery_staff ORDER BY full_name`
    );

   
const [records] = await db.query(
  `SELECT * FROM (
    SELECT
      (CONCAT('order-', o.id) COLLATE utf8mb4_unicode_ci) AS record_id,
      o.delivery_staff_id AS staff_id,
      (CONVERT(ds.full_name USING utf8mb4) COLLATE utf8mb4_unicode_ci) AS staff_name,
      (CONVERT(o.order_number USING utf8mb4) COLLATE utf8mb4_unicode_ci) AS reference,
      (_utf8mb4'Order' COLLATE utf8mb4_unicode_ci) AS delivery_type,
      (CONVERT(c.full_name USING utf8mb4) COLLATE utf8mb4_unicode_ci) AS customer_name,
      o.created_at AS assigned_at,
      o.delivered_at AS delivered_at,
      (
        CASE
          WHEN o.shipping_status = 'delivered'
            OR o.order_status = 'delivered'
            THEN 'delivered'
          WHEN o.order_status = 'cancelled'
            OR o.shipping_status = 'cancelled'
            THEN 'cancelled'
          ELSE 'pending'
        END COLLATE utf8mb4_unicode_ci
      ) AS report_status
    FROM orders o
    INNER JOIN delivery_staff ds
      ON ds.id = o.delivery_staff_id
    LEFT JOIN customers c
      ON c.id = o.customer_id
    WHERE o.delivery_staff_id IS NOT NULL
      AND (
        o.payment_method = 'cod'
        OR COALESCE(o.is_replacement, 0) = 1
      )

    UNION ALL

    SELECT
      (CONCAT('replacement-', pr.id) COLLATE utf8mb4_unicode_ci) AS record_id,
      pr.replacement_delivery_staff_id AS staff_id,
      (CONVERT(rds.full_name USING utf8mb4) COLLATE utf8mb4_unicode_ci) AS staff_name,
      (CONVERT(pr.return_number USING utf8mb4) COLLATE utf8mb4_unicode_ci) AS reference,
      (_utf8mb4'Replacement' COLLATE utf8mb4_unicode_ci) AS delivery_type,
      (CONVERT(c.full_name USING utf8mb4) COLLATE utf8mb4_unicode_ci) AS customer_name,
      pr.replacement_delivery_assigned_at AS assigned_at,
      pr.replacement_delivered_at AS delivered_at,
      (
        CASE
          WHEN pr.replacement_status = 'delivered'
            OR pr.return_status = 'replacement_delivered'
            THEN 'delivered'
          WHEN pr.return_status = 'cancelled'
            THEN 'cancelled'
          ELSE 'pending'
        END COLLATE utf8mb4_unicode_ci
      ) AS report_status
    FROM product_returns pr
    INNER JOIN delivery_staff rds
      ON rds.id = pr.replacement_delivery_staff_id
    LEFT JOIN customers c
      ON c.id = pr.customer_id
    WHERE pr.request_type = 'replacement'
      AND pr.replacement_delivery_staff_id IS NOT NULL
  ) AS delivery_report
  ORDER BY assigned_at DESC, staff_name ASC`
);


    return res.json({ success: true, staff, records });
  } catch (error) {
    console.error("Delivery staff report error:", error);
    return res.status(500).json({ message: "Unable to load delivery staff report." });
  }
});
router.get("/admin/:id", requireAdmin, requireAnyPermission([["orders", "view"], ["returns_replacements", "view"], ["refunds", "view"], ["payments_cod", "view"]]), async (req, res) => {
  const orderId = validId(req.params.id);

  if (!orderId) {
    return res.status(400).json({
      message: "Invalid order ID"
    });
  }

  try {
    const [rows] = await db.query(
      `SELECT o.*, c.full_name AS customer_name,
              c.email AS customer_email,
              c.mobile AS customer_mobile,
              ds.full_name AS delivery_staff_name, COALESCE(ds.is_active, 0) AS delivery_staff_active
       FROM orders o
       LEFT JOIN customers c ON c.id = o.customer_id
       LEFT JOIN delivery_staff ds ON ds.id = o.delivery_staff_id
       WHERE o.id = ?
       LIMIT 1`,
      [orderId]
    );

    if (!rows.length) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    // Shared order detail is scoped to the administrator's operational role.
    // A return/COD/refund administrator must not browse unrelated orders by ID.
    if (!adminCan(req.admin, "orders", "view")) {
      const [returnScope] = await db.query("SELECT request_type FROM product_returns WHERE order_id = ? LIMIT 1", [orderId]);
      let refundScope = false;
      if (adminCan(req.admin, "refunds", "view")) {
        const [refundRecords] = await db.query("SELECT id FROM refunds WHERE order_id = ? LIMIT 1", [orderId]);
        refundScope = refundRecords.length > 0 || returnScope[0]?.request_type === "refund" ||
          (rows[0].order_status === "cancelled" && rows[0].payment_status === "paid");
      }
      if (!(adminCan(req.admin, "returns_replacements", "view") && returnScope.length) &&
          !(adminCan(req.admin, "payments_cod", "view") && rows[0].payment_method === "cod") && !refundScope) {
        req.auditReason = "permission_denied";
        return res.status(403).json({ message: "This order is outside your assigned module.", code: "ADMIN_PERMISSION_DENIED" });
      }
    }

    const [codRows] = await db.query(
      `SELECT cc.id, cc.collection_status, cc.amount, cc.collection_method,
              cc.transaction_reference, cc.collection_note, cc.verification_note,
              cc.created_at, cc.verified_at, cc.rejected_at,
              ds.full_name AS delivery_staff_name
       FROM cod_collections cc
       LEFT JOIN delivery_staff ds ON ds.id = cc.delivery_staff_id
       WHERE cc.order_id = ?
       ORDER BY cc.id DESC
       LIMIT 1`,
      [orderId]
    );

    // Order staff may see COD collection state for fulfillment, but transaction
    // references and verification notes require the dedicated payment permission.
    if (!adminCan(req.admin, "payments_cod", "view")) {
      for (const row of codRows) {
        delete row.transaction_reference; delete row.collection_note; delete row.verification_note;
      }
    }

    const [items] = await db.query(
      `SELECT id AS order_item_id, product_id, product_name, sku,
              unit_price, quantity, line_total,
              delivery_charge_per_unit, delivery_total,
              refund_enabled_snapshot, replacement_enabled_snapshot,
              refund_days_snapshot, replacement_days_snapshot,
              CASE WHEN NOW() <= DATE_ADD(?, INTERVAL refund_days_snapshot DAY)
                   THEN 1 ELSE 0 END AS refund_window_open,
              CASE WHEN NOW() <= DATE_ADD(?, INTERVAL replacement_days_snapshot DAY)
                   THEN 1 ELSE 0 END AS replacement_window_open
       FROM order_items
       WHERE order_id = ?
       ORDER BY id`,
      [rows[0].delivered_at, rows[0].delivered_at, orderId]
    );

    // Delivery charges are stored in order_items.
    // No shipping quote query is required.
    const quotes = [];

    const [history] = await db.query(
      `SELECT old_status, new_status, changed_by_type,
              changed_by, note, created_at
       FROM order_status_history
       WHERE order_id = ?
       ORDER BY id ASC`,
      [orderId]
    );

    const [cancellationRequests] = await db.query(
      `SELECT
         id,
         customer_id,
         reason,
         status AS request_status,
         admin_note,
         reviewed_by,
         reviewed_at,
         created_at
       FROM order_cancellation_requests
       WHERE order_id = ?
       ORDER BY id DESC`,
      [orderId]
    );

    const [returnRows] = await db.query(
      `SELECT pr.*,
              ds.full_name AS delivery_staff_name,
              rds.full_name AS replacement_delivery_staff_name
       FROM product_returns pr
       LEFT JOIN delivery_staff ds ON ds.id = pr.delivery_staff_id
       LEFT JOIN delivery_staff rds ON rds.id = pr.replacement_delivery_staff_id
       WHERE pr.order_id = ? LIMIT 1`, [orderId]
    );
    if (returnRows.length && returnRows[0].request_type === "refund" && returnRows[0].refund_destination_encrypted && returnsFlow.mayViewDestination(req.admin)) {
      try {
        returnRows[0].refund_destination = decryptRefundDetails(returnRows[0].refund_destination_encrypted);
      } catch (decryptError) {
        console.error("Unable to decrypt refund destination for order", orderId, decryptError.message);
        returnRows[0].refund_destination = null;
      }
    }
    if (returnRows.length) delete returnRows[0].refund_destination_encrypted;
    const returnQuote = returnRows.length
      ? await returnsFlow.loadReturnItems(db, returnRows[0].id, orderId)
      : { items: [], amount: null };
    const [returnHistory] = returnRows.length ? await db.query(
      `SELECT old_status, new_status, actor_type, actor_id, note, created_at FROM product_return_history WHERE return_id = ? ORDER BY id ASC`, [returnRows[0].id]
    ) : [[]];

    return res.json({
      success: true,
      order: {
        ...rows[0], ...workflow.adminWorkflow(rows[0]), items, quotes, history,
        cod_collection: codRows[0] || null,
        cancellation_requests: cancellationRequests,
        product_return: returnRows.length ? { ...returnRows[0], items: returnQuote.items, refund_estimate: returnQuote.amount, history: returnHistory } : null
      }
    });

  } catch (error) {
    console.error("Admin order detail error:", error);

    return res.status(500).json({
      message: "Unable to load order details"
    });
  }
});



// ================= TAX INVOICE =================
async function loadInvoiceSource(connection, orderId) {
  const [orders] = await connection.query(
    `SELECT o.id, o.order_number, o.created_at, o.shipping_address,
            o.place_of_supply, o.customer_name_snapshot, o.customer_mobile_snapshot,
            o.subtotal, o.shipping_charge, o.total_amount, o.payment_method, o.payment_status,
            o.order_status, c.full_name AS customer_name, c.email AS customer_email, c.mobile AS customer_mobile
     FROM orders o LEFT JOIN customers c ON c.id = o.customer_id
     WHERE o.id = ? LIMIT 1`,
    [orderId]
  );
  if (!orders.length) return null;
  const [items] = await connection.query(
    `SELECT product_name, sku, hsn_code, gst_rate, price_includes_gst,
            unit_price, quantity, line_total, delivery_total
     FROM order_items WHERE order_id = ? ORDER BY id`,
    [orderId]
  );
  const order = orders[0];
  return {
    order: {
      ...order,
      customer_name: order.customer_name_snapshot || order.customer_name,
      customer_mobile: order.customer_mobile_snapshot || order.customer_mobile,
      address_name: order.customer_name_snapshot || order.customer_name,
      address_mobile: order.customer_mobile_snapshot || order.customer_mobile,
      customer_state: order.place_of_supply || ""
    },
    items
  };
}

async function reserveInvoiceNumber(connection, date) {
  const fy = financialYear(date);
  await connection.query(
    `INSERT INTO invoice_sequences (financial_year, next_number)
     VALUES (?, 1) ON DUPLICATE KEY UPDATE financial_year = VALUES(financial_year)`,
    [fy]
  );
  const [rows] = await connection.query(
    "SELECT next_number FROM invoice_sequences WHERE financial_year = ? FOR UPDATE",
    [fy]
  );
  const sequence = Number(rows[0].next_number);
  await connection.query(
    "UPDATE invoice_sequences SET next_number = next_number + 1 WHERE financial_year = ?",
    [fy]
  );
  return `VI/${fy}/${String(sequence).padStart(5, "0")}`;
}

// Read-only access never creates or modifies an invoice.
router.get("/admin/:id/invoice", requireAdmin, requirePermission("orders", "view"), async (req,res) => {
  const orderId=validId(req.params.id);
  if(!orderId)return res.status(400).json({message:"Invalid order ID"});
  try{
    const [rows]=await db.query("SELECT invoice_snapshot FROM tax_invoices WHERE order_id=? LIMIT 1",[orderId]);
    if(!rows.length)return res.status(404).json({message:"No invoice exists yet. Ask an administrator with Orders Edit permission to generate one."});
    const invoice=typeof rows[0].invoice_snapshot==="string"?JSON.parse(rows[0].invoice_snapshot):rows[0].invoice_snapshot;
    return res.json({success:true,invoice});
  }catch(error){console.error("Read invoice failed:",error.code||error.name);return res.status(500).json({message:"Unable to load invoice."});}
});

router.post("/admin/:id/invoice", requireAdmin, requirePermission("orders", "edit"), async (req, res) => {
  const orderId = validId(req.params.id);
  if (!orderId) return res.status(400).json({ message: "Invalid order ID" });
  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    await connection.query("SELECT id FROM orders WHERE id = ? FOR UPDATE", [orderId]);
    const source = await loadInvoiceSource(connection, orderId);
    if (!source) {
      await connection.rollback();
      return res.status(404).json({ message: "Order not found" });
    }
    if (!["confirmed", "processing", "packing", "ready_to_ship", "shipped", "delivered"].includes(source.order.order_status)) {
      await connection.rollback();
      return res.status(409).json({ message: "Invoice can be generated after order confirmation." });
    }

    const [existingRows] = await connection.query(
      "SELECT id, invoice_number, document_status, invoice_snapshot FROM tax_invoices WHERE order_id = ? FOR UPDATE",
      [orderId]
    );
    const existing = existingRows[0] || null;
    if (existing?.document_status === "issued") {
      const snapshot = typeof existing.invoice_snapshot === "string" ? JSON.parse(existing.invoice_snapshot) : existing.invoice_snapshot;
      await connection.commit();
      return res.json({ success: true, invoice: snapshot });
    }

    const seller = getSellerConfig();
    const documentDate = new Date();
    let snapshot = calculateInvoice({
      order: source.order, items: source.items, seller, documentDate,
      invoiceNumber: existing?.invoice_number || makeDraftNumber(source.order.order_number), status: "issued"
    });
    if (!snapshot.draft_reasons.length) {
      const invoiceNumber = await reserveInvoiceNumber(connection, documentDate);
      snapshot = calculateInvoice({
        order: source.order, items: source.items, seller, documentDate,
        invoiceNumber, status: "issued"
      });
    }
    const documentStatus = snapshot.draft_reasons.length ? "draft" : "issued";
    if (existing) {
      await connection.query(
        `UPDATE tax_invoices SET invoice_number = ?, document_status = ?, invoice_snapshot = ?,
         issued_at = IF(? = 'issued', COALESCE(issued_at, NOW()), NULL), updated_at = NOW()
         WHERE id = ?`,
        [snapshot.invoice_number, documentStatus, JSON.stringify(snapshot), documentStatus, existing.id]
      );
    } else {
      await connection.query(
        `INSERT INTO tax_invoices (order_id, invoice_number, document_status, invoice_snapshot, issued_at)
         VALUES (?, ?, ?, ?, IF(? = 'issued', NOW(), NULL))`,
        [orderId, snapshot.invoice_number, documentStatus, JSON.stringify(snapshot), documentStatus]
      );
    }
    await connection.commit();
    return res.json({ success: true, invoice: snapshot });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Tax invoice generation error:", error);
    return res.status(500).json({ message: "Unable to generate tax invoice." });
  } finally {
    if (connection) connection.release();
  }
});

router.get("/:id/invoice", requireCustomer, async (req, res) => {
  const orderId = validId(req.params.id);
  if (!orderId) return res.status(400).json({ message: "Invalid order ID" });
  try {
    const [rows] = await db.query(
      `SELECT ti.invoice_snapshot, ti.document_status
       FROM tax_invoices ti INNER JOIN orders o ON o.id = ti.order_id
       WHERE ti.order_id = ? AND o.customer_id = ? LIMIT 1`,
      [orderId, req.customerId]
    );
    if (!rows.length) return res.status(404).json({ message: "Invoice is not available yet." });
    if (rows[0].document_status !== "issued") {
      const draftInvoice = typeof rows[0].invoice_snapshot === "string"
        ? JSON.parse(rows[0].invoice_snapshot) : rows[0].invoice_snapshot;
      return res.status(409).json({
        code: "INVOICE_DRAFT_NOT_ISSUED",
        message: "Your invoice is not available yet because the seller GST details and/or product HSN-GST configuration is incomplete.",
        draft_reasons: draftInvoice?.draft_reasons || []
      });
    }
    const invoice = typeof rows[0].invoice_snapshot === "string"
      ? JSON.parse(rows[0].invoice_snapshot) : rows[0].invoice_snapshot;
    return res.json({ success: true, invoice });
  } catch (error) {
    console.error("Customer invoice retrieval error:", error);
    return res.status(500).json({ message: "Unable to load invoice." });
  }
});

// ================= ADMIN: DELIVERY CHALLAN =================
async function adminChallan(req, res) {
  const orderId = validId(req.params.id);
  if (!orderId) return res.status(400).json({ message: "Invalid order ID" });

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [orders] = await connection.query(
      "SELECT id, order_status, place_of_supply FROM orders WHERE id = ? FOR UPDATE",
      [orderId]
    );
    if (!orders.length) {
      await connection.rollback();
      return res.status(404).json({ message: "Order not found" });
    }
    if (!["confirmed", "processing", "packing", "ready_to_ship", "shipped", "delivered"].includes(orders[0].order_status)) {
      await connection.rollback();
      return res.status(409).json({ message: "Delivery challan is available after order confirmation." });
    }
    if (req.method === "POST") await createDeliveryChallan(connection, orderId);
    const [rows] = await connection.query(
      "SELECT challan_number, challan_snapshot, generated_at FROM delivery_challans WHERE order_id = ? LIMIT 1",
      [orderId]
    );
    if(!rows.length){await connection.rollback();return res.status(404).json({message:"No challan exists yet. Ask an administrator with Orders Edit permission to generate one."});}
    await connection.commit();
    const row = rows[0];
    return res.json({
      success: true,
      challan: (() => {
        const snapshot = (typeof row.challan_snapshot === "string" ? JSON.parse(row.challan_snapshot) : row.challan_snapshot) || {};
        return {
          challan_number: row.challan_number,
          generated_at: row.generated_at,
          ...snapshot,
          seller: snapshot.seller || getSellerConfig(),
          place_of_supply: snapshot.place_of_supply || orders[0].place_of_supply || ""
        };
      })()
    });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Delivery challan retrieval error:", error);
    return res.status(500).json({ message: "Unable to load delivery challan." });
  } finally {
    if (connection) connection.release();
  }
}
router.get("/admin/:id/challan",requireAdmin,requirePermission("orders","view"),adminChallan);
router.post("/admin/:id/challan",requireAdmin,requirePermission("orders","edit"),adminChallan);

// Helper to retrieve cancellation requests using the shared pool.
async function connectionQueryCancellation(orderId) {
  return db.query(
    `SELECT
       id,
       customer_id,
       reason,
       status AS request_status,
       admin_note,
       reviewed_by,
       reviewed_at,
       created_at
     FROM order_cancellation_requests
     WHERE order_id = ?
     ORDER BY id DESC`,
    [orderId]
  );
}

// ================= ADMIN: SAVE SHIPPING QUOTE =================

router.patch("/admin/:id/quote", requireAdmin, requirePermission("orders", "edit"), async (req, res) => {
  return res.status(410).json({
    message: "Shipping quotes are no longer used. Delivery charges are set on products."
  });
});




// ================= ADMIN: UPDATE ORDER STATUS =================

router.patch("/admin/:id/status", requireAdmin, requirePermission("orders", "edit"), async (req, res) => {
  const orderId = validId(req.params.id);
  const status = String(req.body.order_status || "");
  const trackingNumber = String(
    req.body.tracking_number || ""
  ).trim().slice(0, 150);

  const allowedStatuses = workflow.adminStatuses;

  if (!orderId) {
    return res.status(400).json({
      message: "Invalid order ID"
    });
  }

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      message: "Invalid order status"
    });
  }

  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const order = await lockOrder(connection, orderId);

    if (!order) {
      await connection.rollback();

      return res.status(404).json({
        message: "Order not found"
      });
    }

    // Same-status retry is harmless; no second history row, challan or email.
    if (status === order.order_status) {
      await connection.rollback();
      return res.json({ success: true, message: "Order status is already up to date.", order_status: status });
    }

    // Check the assigned staff's current activation state at dispatch time.
    if (order.delivery_staff_id && workflow.requiresStaff(order) && status === "shipped") {
      const [staff] = await connection.query(
        "SELECT is_active FROM delivery_staff WHERE id = ? LIMIT 1 FOR UPDATE",
        [order.delivery_staff_id]
      );
      order.delivery_staff_active = staff[0]?.is_active ?? 0;
    }
    const permitted = workflow.adminWorkflow(order);
    if (!permitted.allowed_statuses.includes(status)) {
      await connection.rollback();
      return res.status(409).json({
        message: permitted.fulfilment_block_reason ||
          `Cannot move order from '${order.order_status}' to '${status}'. Follow the order workflow.`,
        allowed_statuses: permitted.allowed_statuses
      });
    }

    const oldStatus = order.order_status;

    if (status === "cancelled") {
      await restoreOrderStock(connection, orderId);

      await connection.query(
        `UPDATE orders
         SET order_status = 'cancelled',
             cancellation_reviewed_at = NOW(),
             cancellation_reviewed_by = ?,
             cancellation_reason = COALESCE(
               cancellation_reason,
               'Cancelled by administrator'
             )
         WHERE id = ?`,
        [req.admin.id, orderId]
      );

      await markPendingPaymentCancelled(connection, orderId);

      await connection.query(
        `UPDATE order_cancellation_requests
         SET status = 'approved',
             reviewed_by = ?,
             reviewed_at = NOW(),
             admin_note = COALESCE(
               admin_note,
               'Approved by administrator'
             )
         WHERE order_id = ?
           AND status = 'pending'`,
        [req.admin.id, orderId]
      );

      await addStatusHistory(
        connection,
        orderId,
        oldStatus,
        "cancelled",
        "admin",
        req.admin.id,
        "Order cancelled by administrator"
      );

    } else {
      if (status === "packing") {
        await connection.query(
          `UPDATE orders
           SET packing_started_at = NOW()
           WHERE id = ?`,
          [orderId]
        );
      }

      if (status === "shipped") {
        await connection.query(
          `UPDATE orders
           SET shipped_at = COALESCE(shipped_at, NOW()),
               shipping_status = 'shipped'
           WHERE id = ?`,
          [orderId]
        );
      }

      if (status === "ready_to_ship") {
        await connection.query(
          `UPDATE orders
           SET shipping_status = 'ready_to_ship'
           WHERE id = ?`,
          [orderId]
        );
      }

      if (status === "delivered") {
        await connection.query(
          `UPDATE orders
           SET delivered_at = NOW(),
               shipping_status = 'delivered'
           WHERE id = ?`,
          [orderId]
        );
      }

      await connection.query(
        `UPDATE orders
         SET order_status = ?
         WHERE id = ?`,
        [status, orderId]
      );

      await addStatusHistory(
        connection,
        orderId,
        oldStatus,
        status,
        "admin",
        req.admin.id,
        trackingNumber
          ? `Status updated. Tracking: ${trackingNumber}`
          : "Order status updated by administrator"
      );

      if (status === "confirmed") {
        await createDeliveryChallan(connection, orderId);
      }
    }

    await connection.commit();
    connection.release();
    connection = null;

    // Notification is best effort after the one successful commit.
    if (status === "confirmed" || status === "delivered") {
      try { await sendOrderNotification(orderId, status); }
      catch (emailError) { console.error("Order notification failed:", emailError.message); }
    }
    if (status === "cancelled" && order.payment_status === "paid") {
      await notifyAdmins({
        eventType: "payment_refund_required",
        title: "Cancelled paid order needs refund review",
        message: `Order ${order.order_number} was cancelled after payment. Review the existing manual refund workflow.`,
        referenceType: "order",
        referenceId: orderId,
        dedupeKey: `paid_cancellation:${orderId}`
      });
    }

    return res.json({ success: true, message: "Order status updated", order_status: status });


  } catch (error) {
    if (connection) await connection.rollback();

    console.error("Update order status error:", error);

    return res.status(500).json({
      message: "Unable to update order status"
    });

  } finally {
    if (connection) connection.release();
  }
});




// ================= ADMIN: REVIEW CANCELLATION REQUEST =================

router.patch("/admin/:id/cancellation", requireAdmin, requirePermission("orders", "edit"), async (req, res) => {
  const orderId = validId(req.params.id);
  const requestId = validId(req.body.request_id);
  const action = String(req.body.action || "").toLowerCase();

  const adminNote = String(
    req.body.admin_note || ""
  ).trim().slice(0, 1000) || null;

  if (!orderId) {
    return res.status(400).json({
      message: "Invalid order ID"
    });
  }

  if (!["approved", "rejected"].includes(action)) {
    return res.status(400).json({
      message: "Action must be approved or rejected"
    });
  }

  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const order = await lockOrder(connection, orderId);

    if (!order) {
      await connection.rollback();

      return res.status(404).json({
        message: "Order not found"
      });
    }

    const requestSql = requestId
      ? `SELECT *
         FROM order_cancellation_requests
         WHERE id = ?
           AND order_id = ?
           AND status = 'pending'
         FOR UPDATE`
      : `SELECT *
         FROM order_cancellation_requests
         WHERE order_id = ?
           AND status = 'pending'
         ORDER BY id DESC
         LIMIT 1
         FOR UPDATE`;

    const requestParams = requestId
      ? [requestId, orderId]
      : [orderId];

    const [requests] = await connection.query(
      requestSql,
      requestParams
    );

    if (!requests.length) {
      await connection.rollback();

      return res.status(404).json({
        message: "Pending cancellation request not found"
      });
    }

    const cancellation = requests[0];

    if (action === "approved") {
      if (!workflow.canCancelOrder(order)) {
        await connection.rollback();

        return res.status(409).json({
          message: "Cancellation cannot be approved after packing has started."
        });
      }

      await restoreOrderStock(connection, orderId);

      await connection.query(
        `UPDATE orders
         SET order_status = 'cancelled',
             cancellation_reviewed_at = NOW(),
             cancellation_reviewed_by = ?,
             cancellation_reason = ?
         WHERE id = ?`,
        [
          req.admin.id,
          cancellation.reason,
          orderId
        ]
      );

      await markPendingPaymentCancelled(connection, orderId);

      await connection.query(
        `UPDATE order_cancellation_requests
         SET status = 'approved',
             admin_note = ?,
             reviewed_by = ?,
             reviewed_at = NOW()
         WHERE id = ?`,
        [
          adminNote,
          req.admin.id,
          cancellation.id
        ]
      );

      await addStatusHistory(
        connection,
        orderId,
        order.order_status,
        "cancelled",
        "admin",
        req.admin.id,
        "Cancellation request approved"
      );

    } else {
      await connection.query(
        `UPDATE order_cancellation_requests
         SET status = 'rejected',
             admin_note = ?,
             reviewed_by = ?,
             reviewed_at = NOW()
         WHERE id = ?`,
        [
          adminNote,
          req.admin.id,
          cancellation.id
        ]
      );

      await connection.query(
        `UPDATE orders
         SET cancellation_reviewed_at = NOW(),
             cancellation_reviewed_by = ?
         WHERE id = ?`,
        [req.admin.id, orderId]
      );

      await addStatusHistory(
        connection,
        orderId,
        order.order_status,
        order.order_status,
        "admin",
        req.admin.id,
        "Cancellation request rejected"
      );
    }

    await connection.commit();

    return res.json({
      success: true,
      message: action === "approved"
        ? "Cancellation approved. Order cancelled."
        : "Cancellation request rejected.",
      request_status: action
    });


  } catch (error) {
    if (connection) await connection.rollback();

    console.error("Review cancellation request error:", error);

    return res.status(500).json({
      message: "Unable to review cancellation request"
    });

  } finally {
    if (connection) connection.release();
  }
});

// ================= CUSTOMER: SHIPPING QUOTE RESPONSE =================

router.post("/:id/quote-response", requireCustomer, async (req, res) => {
  return res.status(410).json({
    message: "Delivery charges are calculated automatically from product settings. Quote approval is no longer required."
  });
});


// Add this route to orders.js after requireAdmin is defined and before module.exports.


module.exports = router;