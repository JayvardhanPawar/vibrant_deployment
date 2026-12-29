const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const QRCode = require("qrcode");
const db = require("../db");
const { requireAdmin, requirePermission, requireAnyPermission } = require("../middleware/adminAuth");
const workflow = require("../services/orderWorkflow");
const returnsFlow = require("../services/returnWorkflow");
const { codVerificationMatches } = require("../services/reportReconciliation");
const {
  requestPasswordReset,
  resetPassword
} = require("../services/passwordResetService");
const router = express.Router();
const { sendEmail } = require("../services/emailService");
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

const { sendDeliveryAssignmentEmail } = require("../services/deliveryAssignmentEmail");
function validId(value) {
  const id = String(value ?? "");
  return /^\d{1,20}$/.test(id) && !/^0+$/.test(id) ? id : null;
}

async function addReturnHistory(connection, returnId, oldStatus, newStatus, actorType, actorId, note) {
  await connection.query(
    `INSERT INTO product_return_history (return_id, old_status, new_status, actor_type, actor_id, note)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [returnId, oldStatus || null, newStatus, actorType, actorId || null, note || null]
  );
}

function readCookie(req, name) {
  const part = (req.headers.cookie || "")
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${name}=`));
  if (!part) return null;

  try {
    return decodeURIComponent(part.slice(name.length + 1));
  } catch {
    return null;
  }
}

async function requireDelivery(req, res, next) {
  const token = readCookie(req, "delivery_session");
  if (!token) return res.status(401).json({ message: "Delivery staff login required" });
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.DELIVERY_JWT_SECRET || process.env.JWT_SECRET, {
      algorithms: ["HS256"]
    });
    if (decoded.type !== "delivery" || !validId(decoded.id)) {
      return res.status(401).json({ message: "Invalid delivery session" });
    }
  } catch {
    return res.status(401).json({ message: "Delivery session expired. Please log in again." });
  }
  // Existing signed sessions must stop working when an administrator disables staff.
  try {
    const [staff] = await db.query(
      "SELECT id, username FROM delivery_staff WHERE id = ? AND is_active = 1 LIMIT 1", [decoded.id]
    );
    if (!staff.length) return res.status(401).json({ message: "Delivery staff account is inactive." });
    req.deliveryStaff = { id: String(staff[0].id), username: staff[0].username };
    return next();
  } catch (error) {
    console.error("Delivery session check failed:", error.message);
    return res.status(503).json({ message: "Unable to verify delivery session. Try again." });
  }
}

function setDeliveryCookie(res, token) {
  res.cookie("delivery_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.COOKIE_SAME_SITE || "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/"
  });
}

// Delivery staff authentication
router.post("/login", async (req, res) => {
  try {
    const username = String(req.body.username || "").trim();
    const password = String(req.body.password || "");

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required"
      });
    }

    const [rows] = await db.query(
      `SELECT id, full_name, username, password_hash, is_active
       FROM delivery_staff WHERE username = ? LIMIT 1`,
      [username]
    );

    const staff = rows[0];

    if (
      !staff ||
      !staff.is_active ||
      !(await bcrypt.compare(password, staff.password_hash))
    ) {
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }

    const token = jwt.sign(
      {
        id: String(staff.id),
        username: staff.username,
        type: "delivery"
      },
      process.env.DELIVERY_JWT_SECRET || process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    setDeliveryCookie(res, token);

    return res.json({
      success: true,
      staff: {
        id: staff.id,
        full_name: staff.full_name,
        username: staff.username
      }
    });
  } catch (error) {
    console.error("Delivery login error:", error);
    return res.status(500).json({ message: "Unable to log in" });
  }
});

router.get("/me", requireDelivery, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, full_name, email, username, mobile
       FROM delivery_staff
       WHERE id = ? AND is_active = 1
       LIMIT 1`,
      [req.deliveryStaff.id]
    );

    if (!rows.length) {
      return res.status(401).json({
        message: "Delivery account is inactive"
      });
    }

    return res.json({ success: true, staff: rows[0] });
  } catch (error) {
    console.error("Delivery session error:", error);
    return res.status(500).json({
      message: "Unable to check delivery session"
    });
  }
});

// Delivery staff can update their own contact/profile details.
router.patch("/me", requireDelivery, async (req, res) => {
  const fullName = String(req.body.full_name || "").trim().slice(0, 150);
  const email = String(req.body.email || "").trim().toLowerCase().slice(0, 255);
  const mobile = String(req.body.mobile || "").trim().slice(0, 20);

  if (!fullName || !email || !mobile) {
    return res.status(400).json({
      message: "Full name, email address and mobile number are required."
    });
  }

  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }

  try {
    const [existing] = await db.query(
      "SELECT id FROM delivery_staff WHERE email = ? AND id <> ? LIMIT 1",
      [email, req.deliveryStaff.id]
    );

    if (existing.length) {
      return res.status(409).json({ message: "This email address is already used by another delivery staff member." });
    }

    const [result] = await db.query(
      `UPDATE delivery_staff
       SET full_name = ?, email = ?, mobile = ?
       WHERE id = ? AND is_active = 1`,
      [fullName, email, mobile, req.deliveryStaff.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: "Active delivery staff account not found." });
    }

    const [rows] = await db.query(
      `SELECT id, full_name, email, username, mobile
       FROM delivery_staff WHERE id = ? LIMIT 1`,
      [req.deliveryStaff.id]
    );

    return res.json({ success: true, staff: rows[0], message: "Profile updated successfully." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "This email address is already in use." });
    }
    console.error("Delivery profile update error:", error);
    return res.status(500).json({ message: "Unable to update delivery profile." });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie("delivery_session", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.COOKIE_SAME_SITE || "lax",
    path: "/"
  });

  return res.json({ success: true });
});

// Delivery staff sees only orders assigned to their account.
router.get("/my-orders", requireDelivery, async (req, res) => {
  try {
    const [orders] = await db.query(
  `SELECT o.id, o.order_number, o.shipping_address, o.total_amount,
          o.order_status, o.shipping_status, o.payment_status,
          o.payment_method, o.delivered_at, o.created_at, o.delivery_staff_id,
          o.delivery_payment_received, o.delivery_payment_note,
          o.is_replacement, o.replacement_for_order_id,
          cc.id AS collection_id, cc.amount AS collection_amount,
          cc.collection_method, cc.collection_status,
          cc.transaction_reference,
          cc.created_at AS collection_submitted_at,
          rf.refund_status, rf.refund_amount, rf.refund_method
   FROM orders o
   LEFT JOIN refunds rf ON rf.order_id = o.id
   LEFT JOIN cod_collections cc
     ON cc.id = (
       SELECT c2.id
       FROM cod_collections c2
       WHERE c2.order_id = o.id
       ORDER BY c2.id DESC
       LIMIT 1
     )
   WHERE o.delivery_staff_id = ?
     AND (
       o.payment_method = 'cod'
       OR o.is_replacement = 1
     )
   ORDER BY o.id DESC`,
  [req.deliveryStaff.id]
);

    return res.json({ success: true, orders: orders.map(order => ({ ...order, allowed_delivery_statuses: workflow.staffDeliveryStatuses(order) })) });
  } catch (error) {
    console.error("Delivery orders error:", error);
    return res.status(500).json({
      message: "Unable to load assigned orders"
    });
  }
});

// Delivery staff updates delivery progress.
router.patch("/orders/:id/delivery-status", requireDelivery, async (req, res) => {
  const orderId = validId(req.params.id);
  const status = String(req.body.shipping_status || "");
  const paymentReceived = req.body.payment_received;
  const note = String(req.body.note || "").trim().slice(0, 500) || null;

  const allowedStatuses = workflow.staffStatuses;

  if (!orderId || !allowedStatuses.includes(status)) {
    return res.status(400).json({ message: "Invalid order or delivery status" });
  }

  if (status === "delivery_failed" && !note) {
    return res.status(400).json({
      message: "Please enter the reason for failed delivery"
    });
  }

  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [rows] = await connection.query(
      `SELECT id, delivery_staff_id, payment_method, payment_status, order_status,
              shipping_status, is_replacement
       FROM orders
       WHERE id = ?
       FOR UPDATE`,
      [orderId]
    );

    const order = rows[0];

    if (
      !order ||
      String(order.delivery_staff_id) !== String(req.deliveryStaff.id)
    ) {
      await connection.rollback();
      return res.status(404).json({ message: "Assigned order not found" });
    }

    if (!workflow.requiresStaff(order)) {
      await connection.rollback();
      return res.status(409).json({
        message: "This delivery status endpoint is for COD orders and approved replacement orders"
      });
    }

    if (status === order.shipping_status &&
        order.order_status === workflow.orderStatusForShipping(status)) {
      await connection.rollback();
      return res.json({ success: true, message: "Delivery status is already up to date.",
        shipping_status: status, order_status: order.order_status });
    }
    if (status === "delivered" && !Number(order.is_replacement) && ![true, false, 0, 1].includes(paymentReceived)) {
      await connection.rollback();
      return res.status(400).json({ message: "Please confirm whether payment was received" });
    }
    if (status === "delivered" && !Number(order.is_replacement) && !paymentReceived && !note) {
      await connection.rollback();
      return res.status(400).json({ message: "Please enter why payment was not received" });
    }

    if (workflow.isFinal(order)) {
      await connection.rollback();
      return res.status(409).json({
        message: "This order is already in a final state"
      });
    }

    const oldStatus = order.shipping_status;

    if (!workflow.staffDeliveryStatuses(order).includes(status)) {
      await connection.rollback();
      return res.status(409).json({
        message: `Cannot change delivery status from '${oldStatus}' to '${status}'`
      });
    }

    if (status === "delivered") {
      await connection.query(
        `UPDATE orders
         SET shipping_status = 'delivered',
             order_status = 'delivered',
             delivered_at = COALESCE(delivered_at, NOW()),
             shipped_at = COALESCE(shipped_at, NOW()),
             delivery_payment_received = ?,
             delivery_payment_note = ?
         WHERE id = ?`,
        [Number(order.is_replacement) ? 1 : (paymentReceived ? 1 : 0), Number(order.is_replacement) ? "No-charge replacement delivery" : note, orderId]
      );
    } else {
      await connection.query(
        `UPDATE orders
         SET shipping_status = ?,
             order_status = 'shipped',
             shipped_at = COALESCE(shipped_at, NOW())
         WHERE id = ?`,
        [status, orderId]
      );
    }

    await connection.query(
      `INSERT INTO order_status_history
       (order_id, old_status, new_status, changed_by_type, changed_by, note)
       VALUES (?, ?, ?, 'delivery', ?, ?)`,
      [
        orderId,
        oldStatus,
        status,
        req.deliveryStaff.id,
        note
      ]
    );

    await connection.commit();
    connection.release();
    connection = null;

    await notifyAdmins({
      eventType: status === "delivered" ? "order_delivered" : "delivery_status_updated",
      title: status === "delivered" ? "Order delivered by delivery staff" : "Delivery status updated",
      message: `Order #${orderId} delivery status changed from ${oldStatus} to ${status}.`,
      referenceType: "order",
      referenceId: orderId,
      dedupeKey: `delivery_status:${orderId}:${status}:${Date.now()}`
    });

    // Notify the customer after the delivery update is safely committed.
    // Replacement deliveries use the separate replacement workflow below.
    if (status === "delivered" && !Number(order.is_replacement)) {
      try {
        const [customerRows] = await db.query(
          `SELECT o.order_number, c.full_name, c.email
           FROM orders o
           LEFT JOIN customers c ON c.id = o.customer_id
           WHERE o.id = ?
           LIMIT 1`,
          [orderId]
        );

        const customer = customerRows[0];

        if (customer?.email) {
          await sendEmail({
            to: customer.email,
            subject: `Order Delivered - ${customer.order_number}`,
            text: `Hi ${customer.full_name || "Customer"},

Your order ${customer.order_number} has been delivered successfully.

Thank you.`
          });
        }
      } catch (emailError) {
        // Email failure must not undo a successful delivery update.
        console.error("Order delivery email failed:", emailError.message);
      }
    }

    return res.json({
      success: true,
      message: status === "delivered"
        ? (workflow.isReplacement(order) ? "Replacement marked delivered." : "Order marked delivered. COD collection still requires admin verification.")
        : "Delivery status updated successfully",
      shipping_status: status,
      order_status: workflow.orderStatusForShipping(status)
    });

  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Delivery status update error:", error);
    return res.status(500).json({
      message: "Unable to update delivery status"
    });
  } finally {
    if (connection) connection.release();
  }
});

// Generate an order-specific UPI QR for a COD order.
// The amount always comes from the database, never from the browser.
router.get("/orders/:id/upi-qr", requireDelivery, async (req, res) => {
  const orderId = validId(req.params.id);

  if (!orderId) {
    return res.status(400).json({ message: "Invalid order ID" });
  }

  try {
    const [rows] = await db.query(
      `SELECT id, order_number, total_amount, payment_method, payment_status,
              shipping_status, delivery_staff_id
       FROM orders WHERE id = ? LIMIT 1`,
      [orderId]
    );
    const order = rows[0];

    if (!order || String(order.delivery_staff_id) !== String(req.deliveryStaff.id)) {
      return res.status(404).json({ message: "Assigned order not found" });
    }
    if (order.payment_method !== "cod") {
      return res.status(409).json({ message: "UPI QR is available only for COD orders" });
    }
    if (order.payment_status === "paid") {
      return res.status(409).json({ message: "This order is already paid" });
    }
    if (!["out_for_delivery", "delivered"].includes(order.shipping_status)) {
      return res.status(409).json({ message: "UPI QR can be generated when the order is out for delivery" });
    }

    const amount = Number(order.total_amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: "Order has an invalid payable amount" });
    }

    // Demo value is only a placeholder. Replace MERCHANT_UPI_ID before real collection.
    const merchantUpiId = String(process.env.MERCHANT_UPI_ID || "vibrantdemo@oksbi").trim();
    const merchantName = String(process.env.MERCHANT_UPI_NAME || "Vib Ecom Demo").trim();
    if (!/^[\w.\-]{2,256}@[\w.-]{2,64}$/.test(merchantUpiId)) {
      return res.status(503).json({ message: "Merchant UPI ID is not configured correctly" });
    }

    const upiUri = new URL("upi://pay");
    upiUri.searchParams.set("pa", merchantUpiId);
    upiUri.searchParams.set("pn", merchantName);
    upiUri.searchParams.set("am", amount.toFixed(2));
    upiUri.searchParams.set("cu", "INR");
    upiUri.searchParams.set("tn", `Order ${order.order_number}`);

    const qrCodeDataUrl = await QRCode.toDataURL(upiUri.toString(), {
      errorCorrectionLevel: "M",
      margin: 2,
      width: 360
    });

    // Expire older unused QR requests for this order before issuing a fresh one.
    await db.query(
      `UPDATE cod_upi_qr_requests
       SET request_status = 'expired'
       WHERE order_id = ? AND request_status = 'generated'`,
      [order.id]
    );

    // Persist every generated QR so it can be audited even before UTR submission.
    const [qrInsert] = await db.query(
      `INSERT INTO cod_upi_qr_requests
       (order_id, delivery_staff_id, amount, merchant_upi_id,
        merchant_name, upi_payload, request_status)
       VALUES (?, ?, ?, ?, ?, ?, 'generated')`,
      [
        order.id,
        req.deliveryStaff.id,
        amount.toFixed(2),
        merchantUpiId,
        merchantName,
        upiUri.toString()
      ]
    );

    return res.json({
      success: true,
      qr_request_id: qrInsert.insertId,
      order_id: order.id,
      order_number: order.order_number,
      amount: amount.toFixed(2),
      currency: "INR",
      merchant_upi_id: merchantUpiId,
      qr_code_data_url: qrCodeDataUrl,
      request_status: "generated",
      is_demo_upi: merchantUpiId.toLowerCase() === "vibrantdemo@oksbi"
    });
  } catch (error) {
    console.error("Generate COD UPI QR error:", error);
    return res.status(500).json({ message: "Unable to generate UPI QR" });
  }
});

// Submit collection; payment remains pending until admin verification.
router.post("/orders/:id/collection", requireDelivery, async (req, res) => {
  const orderId = validId(req.params.id);
  // Never trust an amount sent by delivery staff; use the locked order total.
  let amount = null;
  const method = String(req.body.collection_method || "").toLowerCase();
  const reference =
    String(req.body.transaction_reference || "").trim().slice(0, 150) || null;
  const qrRequestId = req.body.qr_request_id ? validId(req.body.qr_request_id) : null;
  const note =
    String(req.body.collection_note || "").trim().slice(0, 2000) || null;

  if (!orderId) {
    return res.status(400).json({ message: "Invalid order ID" });
  }

  if (!["cash", "upi"].includes(method)) {
    return res.status(400).json({
      message: "Collection method must be cash or UPI"
    });
  }

  if (method === "upi" && !reference) {
    return res.status(400).json({
      message: "UPI transaction reference is required"
    });
  }

  if (method === "upi" && !qrRequestId) {
    return res.status(400).json({
      message: "Generate the order UPI QR before submitting its UTR."
    });
  }

  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [orders] = await connection.query(
      "SELECT * FROM orders WHERE id = ? FOR UPDATE",
      [orderId]
    );

    const order = orders[0];

    if (
      !order ||
      String(order.delivery_staff_id) !== String(req.deliveryStaff.id)
    ) {
      await connection.rollback();
      return res.status(404).json({
        message: "Assigned order not found"
      });
    }

    if (order.payment_method !== "cod") {
      await connection.rollback();
      return res.status(409).json({
        message: "This is not a COD order"
      });
    }

    amount = Number(order.total_amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      await connection.rollback();
      return res.status(400).json({ message: "Order has an invalid payable amount" });
    }

    if (
      order.order_status !== "delivered" ||
      order.shipping_status !== "delivered"
    ) {
      await connection.rollback();
      return res.status(409).json({
        message: "Collection can be submitted only after delivery is marked delivered"
      });
    }

    if (Number(order.delivery_payment_received) !== 1) {
      await connection.rollback();
      return res.status(409).json({
        message: "Collection cannot be submitted because payment was not confirmed as received"
      });
    }

    if (order.payment_status === "paid") {
      await connection.rollback();
      return res.status(409).json({
        message: "This order is already paid"
      });
    }

    const expected = Number(order.total_amount);

    if (!Number.isFinite(expected) || Math.abs(amount - expected) > 0.009) {
      await connection.rollback();
      return res.status(400).json({
        message: `Collection amount must match the order total of ₹${expected.toFixed(2)}`
      });
    }

    if (method === "upi") {
      const [qrRows] = await connection.query(
        `SELECT id, amount, request_status
         FROM cod_upi_qr_requests
         WHERE id = ? AND order_id = ? AND delivery_staff_id = ?
         FOR UPDATE`,
        [qrRequestId, orderId, req.deliveryStaff.id]
      );

      if (
        !qrRows.length ||
        qrRows[0].request_status !== "generated" ||
        Math.abs(Number(qrRows[0].amount) - expected) > 0.009
      ) {
        await connection.rollback();
        return res.status(409).json({
          message: "This QR request is invalid, already used, or does not match the order amount. Generate a new QR."
        });
      }
    }

    const [existing] = await connection.query(
      `SELECT id, collection_status
       FROM cod_collections
       WHERE order_id = ?
         AND collection_status IN ('submitted', 'verified')
       LIMIT 1 FOR UPDATE`,
      [orderId]
    );

    if (existing.length) {
      await connection.rollback();

      return res.status(409).json({
        message:
          existing[0].collection_status === "verified"
            ? "A collection has already been verified for this order"
            : "A collection is already awaiting admin verification"
      });
    }

    const [insert] = await connection.query(
      `INSERT INTO cod_collections
       (order_id, delivery_staff_id, amount, collection_method,
        transaction_reference, collection_note, collection_status,
        upi_qr_request_id)
       VALUES (?, ?, ?, ?, ?, ?, 'submitted', ?)`,
      [
        orderId,
        req.deliveryStaff.id,
        amount.toFixed(2),
        method,
        reference,
        note,
        method === "upi" ? qrRequestId : null
      ]
    );

    if (method === "upi") {
      await connection.query(
        `UPDATE cod_upi_qr_requests
         SET request_status = 'submitted',
             transaction_reference = ?,
             submitted_at = NOW()
         WHERE id = ? AND request_status = 'generated'`,
        [reference, qrRequestId]
      );
    }

    await connection.commit();

    return res.status(201).json({
      success: true,
      collection_id: insert.insertId,
      message:
        "Collection submitted. Payment will be marked paid after admin verification."
    });
  } catch (error) {
    if (connection) await connection.rollback();

    console.error("COD collection submit error:", error);

    return res.status(500).json({
      message: "Unable to submit collection"
    });
  } finally {
    if (connection) connection.release();
  }
});



// ================= DELIVERY STAFF: RETURN PICKUPS =================
// Staff can see only return pickups assigned to their own account.
router.get("/my-returns", requireDelivery, async (req, res) => {
  try {
    const [returns] = await db.query(
      `SELECT pr.id, pr.return_number, pr.return_status, pr.reason,
              pr.customer_note, pr.pickup_assigned_at, pr.picked_up_at,
              pr.in_transit_at, pr.received_at, pr.pickup_note, pr.handover_note,
              o.order_number, o.shipping_address,
              c.full_name AS customer_name, c.mobile AS customer_mobile
       FROM product_returns pr
       INNER JOIN orders o ON o.id = pr.order_id
       LEFT JOIN customers c ON c.id = pr.customer_id
       WHERE pr.delivery_staff_id = ?
         AND pr.return_status IN ('pickup_assigned', 'picked_up', 'in_transit', 'received_at_warehouse')
       ORDER BY pr.id DESC`, [req.deliveryStaff.id]
    );
    for (const item of returns) {
      const [items] = await db.query(
        `SELECT product_name, quantity, unit_price FROM product_return_items WHERE return_id = ? ORDER BY id`, [item.id]
      );
      item.items = items;
    }
    return res.json({ success: true, returns });
  } catch (error) {
    console.error("Delivery return pickups error:", error);
    return res.status(500).json({ message: "Unable to load assigned return pickups" });
  }
});

// ================= DELIVERY STAFF: REPLACEMENT DELIVERIES =================
// Replacement delivery is attached to product_returns and the original order.
router.get("/my-replacements", requireDelivery, async (req, res) => {
  try {
    const [replacements] = await db.query(
      `SELECT pr.id, pr.return_number, pr.return_status,
              pr.replacement_status, pr.replacement_courier,
              pr.replacement_tracking_number, pr.replacement_dispatch_note,
              pr.replacement_delivery_assigned_at,
              pr.replacement_shipped_at, pr.replacement_delivered_at,
              o.id AS original_order_id, o.order_number, o.shipping_address,
              c.full_name AS customer_name, c.mobile AS customer_mobile
       FROM product_returns pr
       INNER JOIN orders o ON o.id = pr.order_id
       LEFT JOIN customers c ON c.id = pr.customer_id
       WHERE pr.request_type = 'replacement'
         AND pr.replacement_delivery_staff_id = ?
       ORDER BY pr.replacement_delivery_assigned_at DESC, pr.id DESC`,
      [req.deliveryStaff.id]
    );
    for (const item of replacements) {
      const [items] = await db.query(
        `SELECT product_name, quantity, unit_price
         FROM product_return_items WHERE return_id = ? ORDER BY id`,
        [item.id]
      );
      item.items = items;
      const [history] = await db.query(
        `SELECT id, old_status, new_status, actor_type, note, created_at
         FROM product_return_history
         WHERE return_id = ?
           AND (new_status LIKE 'replacement_%' OR note LIKE '%replacement%')
         ORDER BY created_at ASC, id ASC`,
        [item.id]
      );
      item.history = history;
    }
    return res.json({ success: true, replacements });
  } catch (error) {
    console.error("Delivery replacement list error:", error);
    return res.status(500).json({ message: "Unable to load assigned replacement deliveries." });
  }
});

router.patch("/replacements/:id/status", requireDelivery, async (req, res) => {
  const returnId = validId(req.params.id);
  const nextStatus = String(req.body.replacement_status || "").trim().toLowerCase();
  const note = String(req.body.note || "").trim().slice(0, 2000) || null;
  if (!returnId || !["shipped", "out_for_delivery", "delivered"].includes(nextStatus)) {
    return res.status(400).json({ message: "Select a valid replacement delivery status." });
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
    if (!item || item.request_type !== "replacement" ||
        String(item.replacement_delivery_staff_id) !== String(req.deliveryStaff.id)) {
      await connection.rollback();
      return res.status(404).json({ message: "Assigned replacement delivery not found." });
    }
    if (item.replacement_status === nextStatus && item.inspection_result === "passed" &&
        ["replacement_pending", "replacement_delivered"].includes(item.return_status)) {
      await connection.rollback();
      return res.json({ success: true, message: "Replacement status already updated.", replacement_status: nextStatus });
    }
    if (!returnsFlow.replacementAllowed(item, nextStatus, "delivery")) {
      await connection.rollback();
      return res.status(409).json({ message: "Replacement must pass inspection and follow delivery stages in order." });
    }

    await connection.query(
      `UPDATE product_returns
       SET replacement_status = ?,
           replacement_shipped_at = CASE
             WHEN ? IN ('shipped', 'out_for_delivery', 'delivered')
             THEN COALESCE(replacement_shipped_at, NOW())
             ELSE replacement_shipped_at END,
           replacement_delivered_at = CASE
             WHEN ? = 'delivered' THEN COALESCE(replacement_delivered_at, NOW())
             ELSE replacement_delivered_at END,
           return_status = CASE
             WHEN ? = 'delivered' THEN 'replacement_delivered'
             ELSE return_status END
       WHERE id = ?`,
      [nextStatus, nextStatus, nextStatus, nextStatus, returnId]
    );
    const historyNote = [note, `Updated by delivery partner ${req.deliveryStaff.full_name || req.deliveryStaff.id}`]
      .filter(Boolean).join(" · ");
    await addReturnHistory(
      connection,
      returnId,
      `replacement_${item.replacement_status || "packed"}`,
      `replacement_${nextStatus}`,
      "delivery",
      req.deliveryStaff.id,
      historyNote
    );
    
await connection.commit();
connection.release();
connection = null;

await notifyAdmins({
  eventType: nextStatus === "delivered" ? "replacement_delivered" : "replacement_delivery_status",
  title: nextStatus === "delivered" ? "Replacement delivered by delivery staff" : "Replacement delivery updated",
  message: `Replacement request #${returnId} status changed to ${nextStatus}.`,
  referenceType: "return",
  referenceId: returnId,
  dedupeKey: `replacement_delivery:${returnId}:${nextStatus}:${Date.now()}`
});

// Notify customer when replacement delivery is completed.
if (nextStatus === "delivered") {
  try {
    const [customerRows] = await db.query(
      `SELECT o.order_number, c.full_name, c.email
       FROM product_returns pr
       INNER JOIN orders o ON o.id = pr.order_id
       LEFT JOIN customers c ON c.id = pr.customer_id
       WHERE pr.id = ?
       LIMIT 1`,
      [returnId]
    );

    const customer = customerRows[0];

    if (customer?.email) {
      await sendEmail({
        to: customer.email,
        subject: `Replacement Delivered - Order ${customer.order_number}`,
        text: `Hi ${customer.full_name || "Customer"},

Your replacement for order ${customer.order_number} has been delivered successfully.

Thank you.`
      });
    }
  } catch (emailError) {
    console.error("Replacement delivery email failed:", emailError.message);
  }
}

return res.json({
  success: true,
  replacement_status: nextStatus,
  message: "Replacement delivery status updated."
});

  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Update replacement delivery status error:", error);
    return res.status(500).json({ message: "Unable to update replacement delivery status." });
  } finally {
    if (connection) connection.release();
  }
});

router.patch("/returns/:id/status", requireDelivery, async (req, res) => {
  const returnId = validId(req.params.id);
  const nextStatus = String(req.body.return_status || "").toLowerCase();
  const note = String(req.body.note || "").trim().slice(0, 2000) || null;
  const transitions = {
    pickup_assigned: ["picked_up"],
    picked_up: ["in_transit"],
    in_transit: ["received_at_warehouse"]
  };
  if (!returnId || !["picked_up", "in_transit", "received_at_warehouse"].includes(nextStatus)) {
    return res.status(400).json({ message: "Invalid return pickup status" });
  }
  if (nextStatus === "received_at_warehouse" && !note) {
    return res.status(400).json({ message: "Add a warehouse handover note before confirming receipt" });
  }
  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [rows] = await connection.query("SELECT * FROM product_returns WHERE id = ? FOR UPDATE", [returnId]);
    const item = rows[0];
    if (!item || String(item.delivery_staff_id) !== String(req.deliveryStaff.id)) {
      await connection.rollback();
      return res.status(404).json({ message: "Assigned return pickup not found" });
    }
    if (item.return_status === nextStatus) {
      await connection.rollback();
      return res.json({ success: true, return_status: nextStatus, message: "Pickup status already updated." });
    }
    if (!transitions[item.return_status]?.includes(nextStatus)) {
      await connection.rollback();
      return res.status(409).json({ message: `Cannot change return status from '${item.return_status}' to '${nextStatus}'` });
    }
    if (nextStatus === "picked_up") {
      await connection.query("UPDATE product_returns SET return_status = ?, picked_up_at = NOW(), pickup_note = ? WHERE id = ?", [nextStatus, note, returnId]);
    } else if (nextStatus === "in_transit") {
      await connection.query("UPDATE product_returns SET return_status = ?, in_transit_at = NOW(), pickup_note = COALESCE(?, pickup_note) WHERE id = ?", [nextStatus, note, returnId]);
    } else {
      await connection.query("UPDATE product_returns SET return_status = ?, received_at = NOW(), handover_note = ? WHERE id = ?", [nextStatus, note, returnId]);
    }
    await addReturnHistory(connection, returnId, item.return_status, nextStatus, "delivery", req.deliveryStaff.id, note || `Return status updated to ${nextStatus}`);
    await connection.commit();
    return res.json({ success: true, return_status: nextStatus, message: "Return pickup status updated" });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Update return pickup status error:", error);
    return res.status(500).json({ message: "Unable to update return pickup status" });
  } finally { if (connection) connection.release(); }
});

// Admin: delivery staff account management
router.get("/admin/staff", requireAdmin, requireAnyPermission([["delivery_staff", "view"], ["orders", "edit"], ["returns_replacements", "edit"]]), async (req, res) => {
  try {
    const [staff] = await db.query(
      `SELECT id, full_name, email, mobile, username, is_active, created_at
       FROM delivery_staff
       ORDER BY full_name`
    );

    return res.json({ success: true, staff });
  } catch (error) {
    console.error("List delivery staff error:", error);

    return res.status(500).json({
      message: "Unable to load delivery staff"
    });
  }
});

router.post("/admin/staff", requireAdmin, requirePermission("delivery_staff", "create"), async (req, res) => {
  const fullName = String(req.body.full_name || "").trim().slice(0, 150);
  const email = String(req.body.email || "").trim().toLowerCase().slice(0, 255);
  const mobile = String(req.body.mobile || "").trim().slice(0, 20);
  const username = String(req.body.username || "").trim().slice(0, 100);
  const password = String(req.body.password || "");
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!fullName || !validEmail || !mobile || !username || password.length < 8) {
    return res.status(400).json({
      message: "Name, valid email, mobile, username and a password of at least 8 characters are required"
    });
  }

  try {
    const hash = await bcrypt.hash(password, 12);
    const [result] = await db.query(
      `INSERT INTO delivery_staff
       (full_name, email, mobile, username, password_hash)
       VALUES (?, ?, ?, ?, ?)`,
      [fullName, email, mobile, username, hash]
    );

    return res.status(201).json({
      success: true,
      staff: {
        id: result.insertId,
        full_name: fullName,
        email,
        mobile,
        username,
        is_active: 1
      }
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "That email address or username is already in use"
      });
    }

    console.error("Create delivery staff error:", error);
    return res.status(500).json({
      message: "Unable to create delivery staff account"
    });
  }
});

// Admin updates delivery staff details. Password is optional; blank keeps it unchanged.
router.patch("/admin/staff/:id", requireAdmin, requirePermission("delivery_staff", "edit"), async (req, res) => {
  const staffId = validId(req.params.id);
  const fullName = String(req.body.full_name || "").trim().slice(0, 150);
  const email = String(req.body.email || "").trim().toLowerCase().slice(0, 255);
  const mobile = String(req.body.mobile || "").trim().slice(0, 20);
  const username = String(req.body.username || "").trim().slice(0, 100);
  const password = String(req.body.password || "");
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!staffId || !fullName || !validEmail || !mobile || !username) {
    return res.status(400).json({
      message: "Valid staff ID, name, email, mobile and username are required"
    });
  }

  if (password && password.length < 8) {
    return res.status(400).json({
      message: "A new password must be at least 8 characters"
    });
  }

  try {
    const [existing] = await db.query(
      "SELECT id FROM delivery_staff WHERE id = ? LIMIT 1",
      [staffId]
    );

    if (!existing.length) {
      return res.status(404).json({ message: "Delivery staff not found" });
    }

    const [duplicates] = await db.query(
      `SELECT id, email, username
       FROM delivery_staff
       WHERE (email = ? OR username = ?) AND id <> ?
       LIMIT 1`,
      [email, username, staffId]
    );

    if (duplicates.length) {
      const duplicate = duplicates[0];
      return res.status(409).json({
        message: duplicate.email === email
          ? "That email address is already in use"
          : "That username is already in use"
      });
    }

    if (password) {
      const passwordHash = await bcrypt.hash(password, 12);
      await db.query(
        `UPDATE delivery_staff
         SET full_name = ?, email = ?, mobile = ?, username = ?, password_hash = ?
         WHERE id = ?`,
        [fullName, email, mobile, username, passwordHash, staffId]
      );
    } else {
      await db.query(
        `UPDATE delivery_staff
         SET full_name = ?, email = ?, mobile = ?, username = ?
         WHERE id = ?`,
        [fullName, email, mobile, username, staffId]
      );
    }

    return res.json({
      success: true,
      message: "Delivery staff details updated successfully",
      staff: {
        id: staffId,
        full_name: fullName,
        email,
        mobile,
        username
      }
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "That email address or username is already in use"
      });
    }

    console.error("Update delivery staff error:", error);
    return res.status(500).json({ message: "Unable to update delivery staff details" });
  }
});

router.patch("/admin/staff/:id/status", requireAdmin, requirePermission("delivery_staff", "edit"), async (req, res) => {
  const staffId = validId(req.params.id);
  const isActive = req.body.is_active;

  if (!staffId || ![true, false, 0, 1].includes(isActive)) {
    return res.status(400).json({
      message: "Invalid staff ID or active status"
    });
  }

  try {
    const [result] = await db.query(
      "UPDATE delivery_staff SET is_active = ? WHERE id = ?",
      [isActive ? 1 : 0, staffId]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        message: "Delivery staff not found"
      });
    }

    return res.json({ success: true });
  } catch (error) {
    console.error("Update delivery staff status error:", error);

    return res.status(500).json({
      message: "Unable to update delivery staff"
    });
  }
});


// Admin assigns an order to a delivery staff member.
router.patch("/admin/orders/:id/assign", requireAdmin, requirePermission("orders", "edit"), async (req, res) => {
  const orderId = validId(req.params.id);

  const staffId =
    req.body.delivery_staff_id == null || req.body.delivery_staff_id === ""
      ? null
      : validId(req.body.delivery_staff_id);

  if (
    !orderId ||
    (req.body.delivery_staff_id != null &&
      req.body.delivery_staff_id !== "" &&
      !staffId)
  ) {
    return res.status(400).json({
      message: "Invalid order or delivery staff ID"
    });
  }

  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [orders] = await connection.query(
      `SELECT id, order_number, customer_id, shipping_address, total_amount,
              payment_method, order_status, shipping_status, shipped_at, is_replacement,
              delivery_staff_id
       FROM orders
       WHERE id = ?
       FOR UPDATE`,
      [orderId]
    );

    if (!orders.length) {
      await connection.rollback();
      return res.status(404).json({
        message: "Order not found"
      });
    }

    const order = orders[0];

    if (
      !workflow.requiresStaff(order)
    ) {
      await connection.rollback();
      return res.status(409).json({
        message: "Only COD orders and approved replacement orders can be assigned to delivery staff"
      });
    }

    if (workflow.isFinal(order)) {
      await connection.rollback();
      return res.status(409).json({
        message: "This order has already been delivered or cancelled. Delivery assignment cannot be changed."
      });
    }

    // Prevent orphaning an in-flight order. An administrator can still reassign
    // to another active staff member, for example after a failed delivery.
    if (!staffId && workflow.dispatched(order)) {
      await connection.rollback();
      return res.status(409).json({ message: "A dispatched order must remain assigned to an active staff member." });
    }
    if (String(order.delivery_staff_id || "") === String(staffId || "")) {
      await connection.rollback();
      return res.json({ success: true, delivery_staff_id: staffId, assignment_email_sent: false });
    }

    let assignedStaff = null;
    let customer = null;
    if (staffId) {
      const [staffRows] = await connection.query(
        `SELECT id, full_name, email, mobile
         FROM delivery_staff
         WHERE id = ? AND is_active = 1
         LIMIT 1 FOR UPDATE`,
        [staffId]
      );

      if (!staffRows.length) {
        await connection.rollback();
        return res.status(404).json({
          message: "Active delivery staff member not found"
        });
      }
      assignedStaff = staffRows[0];
      const [customerRows] = await connection.query(
        "SELECT full_name, mobile FROM customers WHERE id = ? LIMIT 1",
        [order.customer_id]
      );
      customer = customerRows[0] || null;
    }

    await connection.query(
      "UPDATE orders SET delivery_staff_id = ? WHERE id = ?",
      [staffId, orderId]
    );

    await connection.commit();
    connection.release();
    connection = null;

    // Email is sent after the assignment is committed. SMTP failure must not
    // undo a valid assignment or make the admin repeat the operation.
    let assignmentEmailSent = false;
    const assignmentChanged = Boolean(
      assignedStaff && String(order.delivery_staff_id || "") !== String(staffId)
    );
    if (assignmentChanged) {
      try {
        const emailResult = await sendDeliveryAssignmentEmail({
          staff: assignedStaff,
          assignmentType: Number(order.is_replacement) ? "replacement delivery" : "order delivery",
          reference: order.order_number || `Order #${order.id}`,
          customerName: customer?.full_name,
          customerMobile: customer?.mobile,
          address: order.shipping_address,
          amount: order.total_amount,
          paymentMethod: order.payment_method
        });
        assignmentEmailSent = Boolean(emailResult?.success);
      } catch (emailError) {
        console.error("Delivery assignment email failed:", emailError.message);
      }
    }

    return res.json({
      success: true,
      delivery_staff_id: staffId,
      assignment_email_sent: assignmentEmailSent
    });

  } catch (error) {
    if (connection) await connection.rollback();

    console.error("Assign delivery staff error:", error);

    return res.status(500).json({
      message: "Unable to assign delivery staff"
    });
  } finally {
    if (connection) connection.release();
  }
});


// Admin: review all COD collections.
router.get("/admin/collections", requireAdmin, requirePermission("payments_cod", "view"), async (req, res) => {
  try {
    const status = ["submitted", "verified", "rejected"].includes(req.query.status)
      ? req.query.status
      : null;
    const where = status ? "WHERE cc.collection_status = ?" : "";
    const params = status ? [status] : [];

    const [collections] = await db.query(
      `SELECT cc.*, qr.merchant_upi_id, qr.merchant_name,
              qr.request_status AS qr_request_status,
              qr.created_at AS qr_generated_at,
              o.order_number, o.total_amount, o.payment_status,
              o.order_status, o.shipping_status, o.shipping_address,
              o.delivery_payment_received, o.delivery_payment_note,
              c.full_name AS customer_name, c.email AS customer_email,
              c.mobile AS customer_mobile,
              ds.full_name AS delivery_staff_name,
              ds.username AS delivery_staff_username
       FROM cod_collections cc
       INNER JOIN orders o ON o.id = cc.order_id
       LEFT JOIN cod_upi_qr_requests qr ON qr.id = cc.upi_qr_request_id
       LEFT JOIN customers c ON c.id = o.customer_id
       LEFT JOIN delivery_staff ds ON ds.id = cc.delivery_staff_id
       ${where}
       ORDER BY cc.id DESC`,
      params
    );

    return res.json({ success: true, collections });
  } catch (error) {
    console.error("List COD collections error:", error);

    return res.status(500).json({
      message: "Unable to load COD collections"
    });
  }
});

// Admin verifies or rejects a submitted COD collection.
async function reviewCollection(req, res, action) {
  const collectionId = validId(req.params.id);
  const note =
    String(req.body.verification_note || "").trim().slice(0, 2000) || null;

  if (!collectionId) {
    return res.status(400).json({ message: "Invalid collection ID" });
  }
  if (action === "rejected" && !note) {
    return res.status(400).json({ message: "A rejection reason is required" });
  }

  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    // Lock order first, consistent with COD submission and refund workflows.
    const [ids] = await connection.query("SELECT order_id FROM cod_collections WHERE id = ?", [collectionId]);
    if (!ids.length) { await connection.rollback(); return res.status(404).json({ message: "Collection record not found" }); }
    await connection.query("SELECT id FROM orders WHERE id = ? FOR UPDATE", [ids[0].order_id]);

    const [rows] = await connection.query(
      `SELECT cc.*, o.payment_method, o.payment_status, o.total_amount,
              o.order_status, o.shipping_status,
              o.delivery_staff_id AS current_delivery_staff_id,
              o.delivery_payment_received
       FROM cod_collections cc
       INNER JOIN orders o ON o.id = cc.order_id
       WHERE cc.id = ?
       FOR UPDATE`,
      [collectionId]
    );

    const item = rows[0];

    if (!item) {
      await connection.rollback();
      return res.status(404).json({
        message: "Collection record not found"
      });
    }

    if (item.collection_status !== "submitted") {
      await connection.rollback();
      return res.status(409).json({
        message: "This collection has already been reviewed"
      });
    }

    if (action === "verified") {
      const expected = returnsFlow.paise(item.total_amount);
      const collected = returnsFlow.paise(item.amount);

      if (
        item.payment_method !== "cod" ||
        item.payment_status !== "pending" ||
        item.order_status !== "delivered" ||
        item.shipping_status !== "delivered" ||
        Number(item.delivery_payment_received) !== 1 ||
        String(item.delivery_staff_id) !==
          String(item.current_delivery_staff_id) ||
        expected === null || expected <= 0 || collected !== expected ||
        !["cash", "upi"].includes(item.collection_method) ||
        (item.collection_method === "upi" && !String(item.transaction_reference || "").trim())
      ) {
        await connection.rollback();

        return res.status(409).json({
          message:
            "Order state, assignment or collection amount no longer matches. Review the order before verifying."
        });
      }

      // Reject legacy duplicates or amount mismatches before any status changes.
      const [activeCollections] = await connection.query(
        `SELECT id FROM cod_collections
         WHERE order_id = ? AND collection_status IN ('submitted', 'verified') FOR UPDATE`,
        [item.order_id]
      );
      const [pendingPayments] = await connection.query(
        `SELECT id, amount, payment_method, payment_status FROM payments WHERE order_id = ? FOR UPDATE`,
        [item.order_id]
      );
      if (!codVerificationMatches(expected, item.id, activeCollections, pendingPayments)) {
        await connection.rollback();
        return res.status(409).json({
          message: "COD reconciliation mismatch: expected exactly one matching pending payment and collection. Review the order and payment records before verifying."
        });
      }

      if (item.collection_method === "upi") {
        const [reused] = await connection.query(
          `SELECT id FROM cod_collections WHERE collection_method = 'upi' AND collection_status = 'verified'
             AND transaction_reference = ? AND id <> ? LIMIT 1 FOR UPDATE`,
          [String(item.transaction_reference).trim(), collectionId]
        );
        if (reused.length) {
          await connection.rollback();
          return res.status(409).json({ message: "This UPI reference has already been verified on another COD collection. Review the actual bank credit." });
        }
      }

      // Update both matching records within the same transaction.
      const [orderPaymentUpdate] = await connection.query(
        `UPDATE orders SET payment_status = 'paid' WHERE id = ? AND payment_status = 'pending'`,
        [item.order_id]
      );
      if (orderPaymentUpdate.affectedRows !== 1) throw new Error("Unable to update order payment status");

      const [paymentUpdate] = await connection.query(
        `UPDATE payments
         SET payment_status = 'paid'
         WHERE id = ? AND payment_status = 'pending'`,
        [pendingPayments[0].id]
      );

      if (paymentUpdate.affectedRows !== 1) {
        throw new Error("COD payment record was not updated exactly once");
      }

      // 3. Mark the collection as verified.
      const [collectionUpdate] = await connection.query(
        `UPDATE cod_collections
         SET collection_status = 'verified',
             verified_by = ?,
             verified_at = NOW(),
             verification_note = ?
         WHERE id = ? AND collection_status = 'submitted'`,
        [req.admin.id, note, collectionId]
      );

      if (collectionUpdate.affectedRows !== 1) {
        throw new Error("Unable to verify COD collection");
      }

      if (item.upi_qr_request_id) {
        await connection.query(
          `UPDATE cod_upi_qr_requests
           SET request_status = 'verified',
               verified_at = NOW()
           WHERE id = ? AND request_status = 'submitted'`,
          [item.upi_qr_request_id]
        );
      }
    } else {
      // Reject collection without changing the order payment status.
      const [collectionUpdate] = await connection.query(
        `UPDATE cod_collections
         SET collection_status = 'rejected',
             rejected_by = ?,
             rejected_at = NOW(),
             verification_note = ?
         WHERE id = ? AND collection_status = 'submitted'`,
        [req.admin.id, note, collectionId]
      );

      if (collectionUpdate.affectedRows !== 1) {
        throw new Error("Unable to reject COD collection");
      }

      if (item.upi_qr_request_id) {
        await connection.query(
          `UPDATE cod_upi_qr_requests
           SET request_status = 'rejected',
               rejected_at = NOW()
           WHERE id = ? AND request_status = 'submitted'`,
          [item.upi_qr_request_id]
        );
      }
    }

    await connection.commit();

    return res.json({
      success: true,
      message:
        action === "verified"
          ? "Collection verified. Order payment marked as paid."
          : "Collection rejected. Order payment remains pending."
    });
  } catch (error) {
    if (connection) await connection.rollback();

    console.error(`COD collection ${action} error:`, error);

    return res.status(500).json({
      message: "Unable to review COD collection"
    });
  } finally {
    if (connection) connection.release();
  }
}

router.patch("/admin/collections/:id/verify", requireAdmin, requirePermission("payments_cod", "edit"), (req, res) =>
  reviewCollection(req, res, "verified")
);

router.patch("/admin/collections/:id/reject", requireAdmin, requirePermission("payments_cod", "edit"), (req, res) =>
  reviewCollection(req, res, "rejected")
);

// ================= ADMIN MANUAL REFUNDS =================

// Load the refund record for an order.
router.get("/admin/orders/:id/refund", requireAdmin, requireAnyPermission([["refunds", "view"], ["refunds", "create"], ["refunds", "edit"]]), async (req, res) => {
  const orderId = validId(req.params.id);

  if (!orderId) {
    return res.status(400).json({ message: "Invalid order ID" });
  }

  try {
    const [rows] = await db.query(
      `SELECT r.*, a.username AS initiated_by_username
       FROM refunds r
       LEFT JOIN admins a ON a.id = r.initiated_by
       WHERE r.order_id = ?
       LIMIT 1`,
      [orderId]
    );

    return res.json({ success: true, refund: rows[0] || null });
  } catch (error) {
    console.error("Get refund error:", error);
    return res.status(500).json({ message: "Unable to load refund details" });
  }
});

// Record a full manual refund. The refund remains processing until confirmed.
router.post("/admin/orders/:id/refund", requireAdmin, requirePermission("refunds", "create"), async (req, res) => {
  const orderId = validId(req.params.id);
  const method = String(req.body.refund_method || "").toLowerCase();
  const reference =
    String(req.body.transaction_reference || "").trim().slice(0, 150) || null;
  const note = String(req.body.admin_note || "").trim().slice(0, 2000) || null;
  const allowedMethods = ["bank_transfer", "upi"];

  if (!orderId || !allowedMethods.includes(method)) {
    return res.status(400).json({
      message: "Valid order ID and refund method are required"
    });
  }

  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [orders] = await connection.query(
      `SELECT id, total_amount, payment_status, order_status
       FROM orders WHERE id = ? FOR UPDATE`,
      [orderId]
    );
    const order = orders[0];

    if (!order) {
      await connection.rollback();
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.payment_status !== "paid") {
      await connection.rollback();
      return res.status(409).json({ message: "Only paid orders can be refunded" });
    }

    const [returnRows] = await connection.query(
      "SELECT id, request_type, return_status, inspection_result, refund_payment_method, refund_destination_encrypted FROM product_returns WHERE order_id = ? LIMIT 1 FOR UPDATE",
      [orderId]
    );
    const returnRecord = returnRows[0] || null;
    if (!returnsFlow.validRefundOrder(order, returnRecord)) {
      await connection.rollback();
      return res.status(409).json({ message: "A refund requires a paid cancelled order or an inspected, approved product return." });
    }
    let returnAmount = null;
    if (returnRecord) {
      if (!returnsFlow.validRefundDestination(returnRecord.refund_destination_encrypted, returnRecord.refund_payment_method)) {
        await connection.rollback();
        return res.status(409).json({ message: "Customer refund destination is missing or cannot be decrypted and validated. Contact support before processing." });
      }
      if (method !== returnRecord.refund_payment_method) {
        await connection.rollback();
        return res.status(409).json({ message: "Use the customer's selected refund method." });
      }
      const quote = await returnsFlow.loadReturnItems(connection, returnRecord.id, orderId);
      returnAmount = returnsFlow.paise(quote.amount);
      if (returnAmount === null || returnAmount <= 0) {
        await connection.rollback();
        return res.status(409).json({ message: "Cannot calculate the returned items from the original order. Review the order." });
      }
    }

    const [existing] = await connection.query(
      "SELECT id FROM refunds WHERE order_id = ? LIMIT 1 FOR UPDATE",
      [orderId]
    );
    if (existing.length) {
      await connection.rollback();
      return res.status(409).json({ message: "A refund record already exists for this order" });
    }

    const [payments] = await connection.query(
      `SELECT id, amount
       FROM payments
       WHERE order_id = ? AND payment_status = 'paid'
       ORDER BY id DESC LIMIT 2 FOR UPDATE`,
      [orderId]
    );
    if (payments.length !== 1) {
      await connection.rollback();
      return res.status(409).json({
        message: "Expected exactly one paid payment record for this order. Review the order payments."
      });
    }

    const paidPaise = returnsFlow.paise(payments[0].amount);
    const orderPaise = returnsFlow.paise(order.total_amount);
    const amount = returnRecord ? returnAmount : orderPaise;
    if (paidPaise === null || paidPaise !== orderPaise || amount === null ||
        amount <= 0 || amount > paidPaise) {
      await connection.rollback();
      return res.status(409).json({ message: "Refund amount does not match the verified payment. Review the payment record." });
    }

    const [result] = await connection.query(
      `INSERT INTO refunds
       (order_id, payment_id, refund_amount, refund_method,
        transaction_reference, refund_status, initiated_by, admin_note)
       VALUES (?, ?, ?, ?, ?, 'processing', ?, ?)`,
      [orderId, payments[0].id, returnsFlow.rupees(amount), method, reference, req.admin.id, note]
    );
    if (returnRows.length) {
      await connection.query("UPDATE product_returns SET return_status = 'refund_processing' WHERE id = ?", [returnRows[0].id]);
      await addReturnHistory(connection, returnRows[0].id, "refund_pending", "refund_processing", "admin", req.admin.id, "Refund recorded and processing");
    }

    await connection.commit();
    return res.status(201).json({
      success: true,
      refund_id: result.insertId,
      message: "Refund recorded and marked as processing"
    });
  } catch (error) {
    if (connection) await connection.rollback();
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "A refund record already exists for this order" });
    }
    console.error("Create refund error:", error);
    return res.status(500).json({ message: "Unable to create refund record" });
  } finally {
    if (connection) connection.release();
  }
});

// Read the order ID, then lock the order before the refund record, consistent
// with refund creation and online payment reconciliation.
async function lockRefundContext(connection, refundId) {
  const [ids] = await connection.query("SELECT order_id FROM refunds WHERE id = ? LIMIT 1", [refundId]);
  if (!ids.length) return null;
  const orderId = ids[0].order_id;
  const [orders] = await connection.query(
    "SELECT id, order_status, total_amount, payment_status FROM orders WHERE id = ? FOR UPDATE", [orderId]
  );
  const [refunds] = await connection.query(
    "SELECT * FROM refunds WHERE id = ? AND order_id = ? FOR UPDATE", [refundId, orderId]
  );
  if (!orders.length || !refunds.length) return null;
  const [items] = await connection.query(
    "SELECT id, request_type, return_status, inspection_result FROM product_returns WHERE order_id = ? LIMIT 1 FOR UPDATE",
    [orderId]
  );
  return { order: orders[0], refund: refunds[0], item: items[0] || null };
}

router.patch("/admin/refunds/:id/retry", requireAdmin, requirePermission("refunds", "edit"), async (req, res) => {
  const refundId = validId(req.params.id);
  const reference = String(req.body.transaction_reference || "").trim().slice(0, 150) || null;
  const note = String(req.body.admin_note || "").trim().slice(0, 2000) || null;
  if (!refundId) return res.status(400).json({ message: "Invalid refund ID" });
  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const ctx = await lockRefundContext(connection, refundId);
    if (!ctx) { await connection.rollback(); return res.status(404).json({ message: "Refund record not found" }); }
    const { order, refund, item } = ctx;
    if (refund.refund_status !== "failed" || !returnsFlow.validRefundOrder(order, item)) {
      await connection.rollback();
      return res.status(409).json({ message: "Only eligible failed refunds can be retried." });
    }
    if (reference && reference === refund.transaction_reference) {
      await connection.rollback();
      return res.status(400).json({ message: "Use a new transfer reference, not the failed attempt's reference." });
    }
    // Clear the failed transfer reference. Record the actual new transfer
    // reference on completion; this route does not transfer money.
    await connection.query(
      `UPDATE refunds SET refund_status = 'processing', transaction_reference = ?, admin_note = COALESCE(?, admin_note),
          initiated_at = NOW(), completed_at = NULL WHERE id = ? AND refund_status = 'failed'`,
      [reference, note, refundId]
    );
    if (item) {
      await connection.query("UPDATE product_returns SET return_status = 'refund_processing' WHERE id = ?", [item.id]);
      await addReturnHistory(connection, item.id, "refund_pending", "refund_processing", "admin", req.admin.id, "Manual refund retry started");
    }
    await connection.commit();
    return res.json({ success: true, message: "Refund retry marked as processing. No money has been transferred by this system." });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Retry refund error:", error);
    return res.status(500).json({ message: "Unable to retry refund" });
  } finally { if (connection) connection.release(); }
});

router.patch("/admin/refunds/:id/status", requireAdmin, requirePermission("refunds", "edit"), async (req, res) => {
  const refundId = validId(req.params.id);
  const status = String(req.body.refund_status || "").toLowerCase();
  const note = String(req.body.admin_note || "").trim().slice(0, 2000) || null;
  const reference = String(req.body.transaction_reference || "").trim().slice(0, 150) || null;

  if (!refundId || !["refunded", "failed"].includes(status)) {
    return res.status(400).json({ message: "Invalid refund ID or status" });
  }
  if (status === "failed" && !note) {
    return res.status(400).json({ message: "Enter the reason the manual refund attempt failed." });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const ctx = await lockRefundContext(connection, refundId);
    if (!ctx) { await connection.rollback(); return res.status(404).json({ message: "Refund record not found" }); }
    const { order, refund, item } = ctx;
    if (refund.refund_status === status) {
      await connection.rollback();
      return res.json({ success: true, message: "Refund status is already up to date." });
    }
    if (refund.refund_status !== "processing" || order.payment_status !== "paid" ||
        (item ? order.order_status !== "delivered" || item.request_type !== "refund" ||
          item.inspection_result !== "passed" || item.return_status !== "refund_processing"
          : order.order_status !== "cancelled")) {
      await connection.rollback();
      return res.status(409).json({ message: "This refund is not eligible for review in its current state." });
    }

    const actualReference = reference || refund.transaction_reference || null;
    let fullRefund = false;
    if (status === "refunded") {
      if (!actualReference) {
        await connection.rollback();
        return res.status(400).json({ message: "Enter the confirmed bank/UPI transfer reference after verifying the money was returned." });
      }
      const [payments] = await connection.query(
        "SELECT amount, payment_status FROM payments WHERE id = ? AND order_id = ? LIMIT 1 FOR UPDATE",
        [refund.payment_id, refund.order_id]
      );
      const paid = returnsFlow.paise(payments[0]?.amount);
      const refunded = returnsFlow.paise(refund.refund_amount);
      const expected = item
        ? returnsFlow.paise((await returnsFlow.loadReturnItems(connection, item.id, order.id)).amount)
        : returnsFlow.paise(order.total_amount);
      if (paid === null || paid !== returnsFlow.paise(order.total_amount) || refunded === null ||
          refunded <= 0 || refunded > paid || refunded !== expected || payments[0]?.payment_status !== "paid") {
        await connection.rollback();
        return res.status(409).json({ message: "Refund amount or original payment does not match the order. Review the record before confirming." });
      }
      fullRefund = refunded === paid;
      if (fullRefund) {
        const [orderUpdate] = await connection.query(
          "UPDATE orders SET payment_status = 'refunded' WHERE id = ? AND payment_status = 'paid'", [order.id]
        );
        const [paymentUpdate] = await connection.query(
          "UPDATE payments SET payment_status = 'refunded' WHERE id = ? AND order_id = ? AND payment_status = 'paid'",
          [refund.payment_id, order.id]
        );
        if (orderUpdate.affectedRows !== 1 || paymentUpdate.affectedRows !== 1) throw new Error("Payment status update failed");
      }
    }

    const [updated] = await connection.query(
      `UPDATE refunds SET refund_status = ?, transaction_reference = ?, admin_note = COALESCE(?, admin_note),
          completed_at = NOW() WHERE id = ? AND refund_status = 'processing'`,
      [status, actualReference, note, refundId]
    );
    if (updated.affectedRows !== 1) throw new Error("Refund status update failed");

    if (item) {
      const next = status === "refunded" ? "completed" : "refund_pending";
      await connection.query(
        "UPDATE product_returns SET return_status = ?, completed_at = CASE WHEN ? = 'completed' THEN NOW() ELSE NULL END WHERE id = ?",
        [next, next, item.id]
      );
      await addReturnHistory(connection, item.id, item.return_status, next, "admin", req.admin.id,
        status === "refunded" ? "Manual refund confirmed completed" : "Refund failed; admin review required");
    }

    await connection.commit();
    connection.release();
    connection = null;
    if (status === "refunded" && item) {
      try {
        const [rows] = await db.query(
          `SELECT c.full_name, c.email, o.order_number
           FROM orders o LEFT JOIN customers c ON c.id = o.customer_id WHERE o.id = ? LIMIT 1`, [order.id]
        );
        const customer = rows[0];
        if (customer?.email) await sendEmail({
          to: customer.email,
          subject: `Return Completed - Order ${customer.order_number}`,
          text: `Hi ${customer.full_name || "Customer"},\n\nYour manual refund for order ${customer.order_number} has been confirmed completed.\n\nThank you.`
        });
      } catch (emailError) { console.error("Return completion email failed:", emailError.message); }
    }
    return res.json({
      success: true,
      message: status === "refunded"
        ? (fullRefund ? "Full refund marked completed. Payment status is Refunded." : "Partial refund marked completed. Original payment remains Paid.")
        : "Refund marked failed. Order payment remains paid."
    });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Update refund status error:", error);
    return res.status(500).json({ message: "Unable to update refund status" });
  } finally { if (connection) connection.release(); }
});

// Delivery staff forgot password
router.post("/forgot-password", async (req, res) => {
  try {
    const email = req.body?.email;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required"
      });
    }

    await requestPasswordReset({
      accountType: "delivery",
      email
    });

    return res.json({
      success: true,
      message: "If an active account exists for that email, a password reset link has been sent."
    });

  } catch (error) {
    console.error("Delivery forgot password error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process password reset request"
    });
  }
});

// Delivery staff reset password
router.post("/reset-password", async (req, res) => {
  try {
    const { token, password } = req.body || {};

    const result = await resetPassword({
      accountType: "delivery",
      token,
      password
    });

    if (!result.ok) {
      return res.status(400).json({
        success: false,
        message: result.message
      });
    }

    return res.json({
      success: true,
      message: "Password reset successfully"
    });

  } catch (error) {
    console.error("Delivery reset password error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to reset password"
    });
  }
});






module.exports = router;