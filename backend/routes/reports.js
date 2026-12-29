const express = require("express");
const db = require("../db");
const { requireAdmin, requireAnyPermission, requirePermission } = require("../middleware/adminAuth");
const report = require("../services/reportReconciliation");

const router = express.Router();
const invalidRange = res => res.status(400).json({
  message: "Select a valid IST date range of no more than 366 days, ending today or earlier."
});

router.get("/summary", requireAdmin, requireAnyPermission([["reports", "view"], ["dashboard", "view"]]), async (req, res) => {
  const range = report.dateRange(req.query);
  if (!range) return invalidRange(res);
  try {
    const summary = await report.withSnapshot(db, async connection => {
      const t = report.createAggregate();
      let after = "0";
      while (true) {
        const batch = await report.readBatch(connection, range, after);
        for (const item of batch) report.addOrder(t, item);
        if (batch.length < report.BATCH_SIZE) break;
        after = String(batch[batch.length - 1].order.id);
      }
      const [[productSummary]] = await connection.query(
        `SELECT COUNT(*) AS total_products,
           SUM(CASE WHEN is_published = 1 THEN 1 ELSE 0 END) AS published_products,
           SUM(CASE WHEN is_published = 0 THEN 1 ELSE 0 END) AS unpublished_products,
           SUM(CASE WHEN COALESCE(stock_quantity, 0) <= 0 THEN 1 ELSE 0 END) AS out_of_stock,
           SUM(CASE WHEN COALESCE(stock_quantity, 0) BETWEEN 1 AND 5 THEN 1 ELSE 0 END) AS low_stock
         FROM products`);
      const params = [range.from, range.to];
      const [topProducts] = await connection.query(
        `SELECT oi.product_id, oi.product_name, SUM(oi.quantity) AS units_sold, SUM(oi.line_total) AS sales_value
         FROM order_items oi INNER JOIN orders o ON o.id = oi.order_id
         WHERE o.created_at >= ? AND o.created_at < DATE_ADD(?, INTERVAL 1 DAY)
           AND o.order_status <> 'cancelled' AND COALESCE(o.is_replacement, 0) = 0
         GROUP BY oi.product_id, oi.product_name ORDER BY units_sold DESC, sales_value DESC LIMIT 5`, params);
      const [delivery] = await connection.query(
        `SELECT ds.id AS staff_id, ds.full_name, ds.username,
           COUNT(o.id) AS assigned_orders,
           SUM(CASE WHEN o.order_status <> 'cancelled' AND (o.shipping_status = 'delivered' OR o.order_status = 'delivered') THEN 1 ELSE 0 END) AS delivered_orders,
           SUM(CASE WHEN o.id IS NOT NULL AND o.order_status NOT IN ('delivered','cancelled')
                     AND COALESCE(o.shipping_status,'') NOT IN ('delivered','returned') THEN 1 ELSE 0 END) AS active_orders
         FROM delivery_staff ds LEFT JOIN orders o ON o.delivery_staff_id = ds.id
           AND o.created_at >= ? AND o.created_at < DATE_ADD(?, INTERVAL 1 DAY)
         GROUP BY ds.id, ds.full_name, ds.username
         ORDER BY assigned_orders DESC, ds.full_name ASC`, params);
      return {
        success: true, filters: range, generated_at: new Date().toISOString(), basis: "order_created_ist_current_ledger",
        ...report.finishAggregate(t),
        products: {
          total: Number(productSummary.total_products || 0), published: Number(productSummary.published_products || 0),
          unpublished: Number(productSummary.unpublished_products || 0), low_stock: Number(productSummary.low_stock || 0),
          out_of_stock: Number(productSummary.out_of_stock || 0)
        },
        top_products: topProducts.map(p => ({
          product_id: p.product_id, product_name: p.product_name,
          units_sold: Number(p.units_sold || 0), sales_value: Number(p.sales_value || 0)
        })),
        delivery: delivery.map(d => ({
          staff_id: d.staff_id, full_name: d.full_name, username: d.username,
          assigned_orders: Number(d.assigned_orders || 0), delivered_orders: Number(d.delivered_orders || 0),
          active_orders: Number(d.active_orders || 0)
        }))
      };
    });
    res.set("Cache-Control", "no-store");
    return res.json(summary);
  } catch (error) {
    console.error("Admin reports summary error:", error);
    return res.status(500).json({ message: "Unable to load reports. Check the backend log and existing payment, refund and order schema." });
  }
});

// Detailed ledger only for users with reports permission, not dashboard-only users.
// Cursor pagination; read-only and no customer bank/UPI destination or PII.
router.get("/reconciliation", requireAdmin, requirePermission("reports", "view"), async (req, res) => {
  const range = report.dateRange(req.query);
  if (!range) return invalidRange(res);
  const after = req.query.after ?? "0";
  const review = req.query.review ?? "all";
  const rawLimit = req.query.limit ?? "100";
  if (typeof after !== "string" || !/^\d{1,20}$/.test(after) || BigInt(after) > 18446744073709551615n ||
      typeof rawLimit !== "string" || !/^\d{1,3}$/.test(rawLimit) ||
      Number(rawLimit) < 1 || Number(rawLimit) > 100 || !["all", "issues"].includes(review)) {
    return res.status(400).json({ message: "Invalid reconciliation page parameters." });
  }
  const limit = Number(rawLimit);
  try {
    const result = await report.withSnapshot(db, async connection => {
      const rows = [];
      let cursor = after;
      // Review mode scans the same range until the next page of flagged orders
      // is full or the range is exhausted; it never paginates only a subset.
      const batchSize = review === "all" ? limit + 1 : report.BATCH_SIZE;
      while (rows.length <= limit) {
        const batch = await report.readBatch(connection, range, cursor, batchSize);
        for (const row of batch) {
          if (review === "all" || row.issues.length) rows.push(report.publicRow(row));
          if (rows.length > limit) break;
        }
        if (rows.length > limit || batch.length < batchSize) break;
        cursor = String(batch[batch.length - 1].order.id);
      }
      const items = rows.slice(0, limit);
      return { success: true, filters: range, review, rows: items,
        next_cursor: rows.length > limit ? items[items.length - 1].order_id : null };
    });
    res.set("Cache-Control", "no-store");
    return res.json(result);
  } catch (error) {
    console.error("Financial reconciliation error:", error);
    return res.status(500).json({ message: "Unable to load reconciliation details. Check the backend log." });
  }
});

module.exports = router;