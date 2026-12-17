const express = require("express");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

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

function requireAdmin(req, res, next) {
  const bearer = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.slice(7)
    : null;
  const token = readCookie(req, "admin_session") || bearer;

  if (!token) {
    return res.status(401).json({ message: "Admin authentication required" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.id || !decoded.username) {
      return res.status(401).json({ message: "Invalid admin session" });
    }

    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired admin session" });
  }
}

function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

router.get("/summary", requireAdmin, async (req, res) => {
  const today = new Date();
  const defaultTo = today.toISOString().slice(0, 10);
  const defaultFromDate = new Date(today);
  defaultFromDate.setUTCDate(defaultFromDate.getUTCDate() - 29);
  const defaultFrom = defaultFromDate.toISOString().slice(0, 10);

  const from = req.query.from || defaultFrom;
  const to = req.query.to || defaultTo;

  if (!validDate(from) || !validDate(to) || from > to) {
    return res.status(400).json({
      message: "Enter a valid date range. Start date must be before end date."
    });
  }

  const rangeWhere = "o.created_at >= ? AND o.created_at < DATE_ADD(?, INTERVAL 1 DAY)";
  const rangeParams = [from, to];

  try {
    const [[sales]] = await db.query(
      `SELECT
         COUNT(*) AS total_orders,
         COALESCE(SUM(CASE WHEN o.order_status <> 'cancelled'
                           THEN COALESCE(o.total_amount, o.subtotal, 0) ELSE 0 END), 0) AS order_value,
         COALESCE(SUM(CASE WHEN o.order_status <> 'cancelled' AND o.payment_status = 'paid'
                           THEN COALESCE(o.total_amount, o.subtotal, 0) ELSE 0 END), 0) AS collected_revenue,
         COALESCE(AVG(CASE WHEN o.order_status <> 'cancelled'
                           THEN COALESCE(o.total_amount, o.subtotal, 0) END), 0) AS average_order_value,
         SUM(CASE WHEN o.order_status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled_orders
       FROM orders o
       WHERE ${rangeWhere}`,
      rangeParams
    );

    const [orderStatuses] = await db.query(
      `SELECT o.order_status AS status, COUNT(*) AS total
       FROM orders o
       WHERE ${rangeWhere}
       GROUP BY o.order_status
       ORDER BY total DESC`,
      rangeParams
    );

    const [paymentSummary] = await db.query(
      `SELECT
         o.payment_method,
         o.payment_status,
         COUNT(*) AS total_orders,
         COALESCE(SUM(COALESCE(o.total_amount, o.subtotal, 0)), 0) AS amount
       FROM orders o
       WHERE ${rangeWhere}
       GROUP BY o.payment_method, o.payment_status
       ORDER BY o.payment_method, o.payment_status`,
      rangeParams
    );

    const [dailySales] = await db.query(
      `SELECT DATE(o.created_at) AS report_date,
              COUNT(*) AS total_orders,
              COALESCE(SUM(CASE WHEN o.order_status <> 'cancelled'
                                THEN COALESCE(o.total_amount, o.subtotal, 0) ELSE 0 END), 0) AS order_value,
              COALESCE(SUM(CASE WHEN o.order_status <> 'cancelled' AND o.payment_status = 'paid'
                                THEN COALESCE(o.total_amount, o.subtotal, 0) ELSE 0 END), 0) AS collected_revenue
       FROM orders o
       WHERE ${rangeWhere}
       GROUP BY DATE(o.created_at)
       ORDER BY report_date ASC`,
      rangeParams
    );

    const [[productSummary]] = await db.query(
      `SELECT COUNT(*) AS total_products,
              SUM(CASE WHEN is_published = 1 THEN 1 ELSE 0 END) AS published_products,
              SUM(CASE WHEN is_published = 0 THEN 1 ELSE 0 END) AS unpublished_products,
              SUM(CASE WHEN COALESCE(stock_quantity, 0) <= 0 THEN 1 ELSE 0 END) AS out_of_stock,
              SUM(CASE WHEN COALESCE(stock_quantity, 0) > 0 AND COALESCE(stock_quantity, 0) <= 5 THEN 1 ELSE 0 END) AS low_stock
       FROM products`
    );

    const [topProducts] = await db.query(
      `SELECT oi.product_id, oi.product_name,
              SUM(oi.quantity) AS units_sold,
              SUM(oi.line_total) AS sales_value
       FROM order_items oi
       INNER JOIN orders o ON o.id = oi.order_id
       WHERE ${rangeWhere} AND o.order_status <> 'cancelled'
       GROUP BY oi.product_id, oi.product_name
       ORDER BY units_sold DESC, sales_value DESC
       LIMIT 5`,
      rangeParams
    );

    const [deliveryPerformance] = await db.query(
      `SELECT ds.id AS staff_id, ds.full_name, ds.username,
              COUNT(o.id) AS assigned_orders,
              SUM(CASE WHEN o.shipping_status = 'delivered' OR o.order_status = 'delivered'
                       THEN 1 ELSE 0 END) AS delivered_orders,
              SUM(CASE WHEN o.delivery_staff_id IS NOT NULL
                         AND o.order_status NOT IN ('delivered', 'cancelled')
                       THEN 1 ELSE 0 END) AS active_orders
       FROM delivery_staff ds
       LEFT JOIN orders o
         ON o.delivery_staff_id = ds.id
        AND ${rangeWhere}
       GROUP BY ds.id, ds.full_name, ds.username
       ORDER BY assigned_orders DESC, ds.full_name ASC`,
      rangeParams
    );

    const [[codSummary]] = await db.query(
      `SELECT
         COUNT(*) AS collection_count,
         COALESCE(SUM(CASE WHEN cc.collection_status = 'verified' THEN cc.amount ELSE 0 END), 0) AS verified_amount,
         COALESCE(SUM(CASE WHEN cc.collection_status = 'submitted' THEN cc.amount ELSE 0 END), 0) AS pending_amount,
         SUM(CASE WHEN cc.collection_status = 'submitted' THEN 1 ELSE 0 END) AS pending_verifications
       FROM cod_collections cc
       INNER JOIN orders o ON o.id = cc.order_id
       WHERE ${rangeWhere}`,
      rangeParams
    );

    return res.json({
      success: true,
      filters: { from, to },
      sales: {
        total_orders: Number(sales.total_orders || 0),
        order_value: Number(sales.order_value || 0),
        collected_revenue: Number(sales.collected_revenue || 0),
        average_order_value: Number(sales.average_order_value || 0),
        cancelled_orders: Number(sales.cancelled_orders || 0)
      },
      order_statuses: orderStatuses.map((row) => ({
        status: row.status,
        total: Number(row.total || 0)
      })),
      payments: paymentSummary.map((row) => ({
        payment_method: row.payment_method,
        payment_status: row.payment_status,
        total_orders: Number(row.total_orders || 0),
        amount: Number(row.amount || 0)
      })),
      daily_sales: dailySales.map((row) => ({
        date: row.report_date,
        total_orders: Number(row.total_orders || 0),
        order_value: Number(row.order_value || 0),
        collected_revenue: Number(row.collected_revenue || 0)
      })),
      products: {
        total: Number(productSummary.total_products || 0),
        published: Number(productSummary.published_products || 0),
        unpublished: Number(productSummary.unpublished_products || 0),
        low_stock: Number(productSummary.low_stock || 0),
        out_of_stock: Number(productSummary.out_of_stock || 0)
      },
      top_products: topProducts.map((row) => ({
        product_id: row.product_id,
        product_name: row.product_name,
        units_sold: Number(row.units_sold || 0),
        sales_value: Number(row.sales_value || 0)
      })),
      delivery: deliveryPerformance.map((row) => ({
        staff_id: row.staff_id,
        full_name: row.full_name,
        username: row.username,
        assigned_orders: Number(row.assigned_orders || 0),
        delivered_orders: Number(row.delivered_orders || 0),
        active_orders: Number(row.active_orders || 0)
      })),
      cod_collections: {
        total: Number(codSummary.collection_count || 0),
        verified_amount: Number(codSummary.verified_amount || 0),
        pending_amount: Number(codSummary.pending_amount || 0),
        pending_verifications: Number(codSummary.pending_verifications || 0)
      }
    });
  } catch (error) {
    console.error("Admin reports summary error:", error);
    return res.status(500).json({
      message: "Unable to load reports. Check that the current database migrations are applied."
    });
  }
});

module.exports = router;
