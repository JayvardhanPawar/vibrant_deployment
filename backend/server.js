const path = require("path");

// Load backend/.env before importing modules that read database or auth settings.
require("dotenv").config({
  path: path.resolve(__dirname, ".env")
});

process.env.TZ = process.env.TZ || "Asia/Kolkata";

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db");
const { requireAdmin, requirePermission, requireMasterAdmin } = require("./middleware/adminAuth");

const app = express();

// Allow credentialed requests only from configured frontend origins.
const allowedOrigins = [
  ...(process.env.CORS_ORIGIN || "http://localhost:5173,http://127.0.0.1:5173").split(","),
  process.env.APP_URL || ""
]
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
      return callback(null, true);
    }
    return callback(new Error(`CORS origin not allowed: ${origin}`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-CSRF-Token"],
  optionsSuccessStatus: 204
}));
app.use(express.json({ limit: "2mb" }));
// Central audit logging for successful business mutations. Customer auth routes
// are excluded inside the middleware because they already write explicit audit events.
app.use(require("./middleware/auditLogger"));
app.use("/api/customer", require("./routes/customerAuth"));
app.use("/api/orders", require("./routes/orders"));
app.use("/api/delivery", require("./routes/delivery"));
app.use("/api/reports", require("./routes/reports"));


// ================= ADMIN LOGIN =================

app.post("/api/admin/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password required"
      });
    }

    const [admins] = await db.query(
      "SELECT id, username, password_hash, role, is_active FROM admins WHERE username = ? LIMIT 1",
      [String(username).trim()]
    );

    if (!admins.length) {
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }

    if (Number(admins[0].is_active) !== 1) {
      return res.status(403).json({ message: "This admin account is inactive. Contact a Master Admin." });
    }

    const valid = await bcrypt.compare(password, admins[0].password_hash);

    if (!valid) {
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }

    const token = jwt.sign(
      { id: admins[0].id, username: admins[0].username },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.COOKIE_SAME_SITE || "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/"
    });

    res.json({
      success: true,
      admin: { id: admins[0].id, username: admins[0].username, role: admins[0].role }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login failed" });
  }
});

// Admin session status and logout
app.get("/api/admin/me", requireAdmin, (req, res) => {
  res.json({ success: true, admin: req.admin });
});

app.post("/api/admin/logout", (req, res) => {
  res.clearCookie("admin_session", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.COOKIE_SAME_SITE || "lax",
    path: "/"
  });
  res.json({ success: true, message: "Admin logged out" });
});

// ================= MASTER ADMIN: ADMINISTRATOR MANAGEMENT =================

const ADMIN_PERMISSION_ACTIONS = ["can_view", "can_create", "can_edit", "can_delete"];

function normalizePermissionRows(input) {
  if (!Array.isArray(input)) return null;
  const seen = new Set();
  const rows = [];
  for (const item of input) {
    const moduleKey = String(item?.module_key || "").trim();
    if (!moduleKey || seen.has(moduleKey)) return null;
    seen.add(moduleKey);
    const row = { module_key: moduleKey };
    for (const action of ADMIN_PERMISSION_ACTIONS) row[action] = item[action] === true || item[action] === 1 || item[action] === "1";
    // A user who can mutate a module must also be able to open it.
    if (row.can_create || row.can_edit || row.can_delete) row.can_view = true;
    rows.push(row);
  }
  return rows;
}

async function saveAdminPermissions(connection, adminId, input) {
  const rows = normalizePermissionRows(input);
  if (!rows) throw Object.assign(new Error("Invalid or duplicate module permissions"), { status: 400 });
  const [modules] = await connection.query("SELECT id, module_key FROM admin_modules WHERE is_active = 1");
  const moduleIds = new Map(modules.map((module) => [module.module_key, module.id]));
  for (const row of rows) {
    if (!moduleIds.has(row.module_key)) throw Object.assign(new Error(`Unknown module: ${row.module_key}`), { status: 400 });
  }
  await connection.query("DELETE FROM admin_permissions WHERE admin_id = ?", [adminId]);
  for (const row of rows) {
    const hasAccess = ADMIN_PERMISSION_ACTIONS.some((action) => row[action]);
    if (!hasAccess) continue;
    await connection.query(
      `INSERT INTO admin_permissions (admin_id, module_id, can_view, can_create, can_edit, can_delete)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [adminId, moduleIds.get(row.module_key), ...ADMIN_PERMISSION_ACTIONS.map((action) => row[action] ? 1 : 0)]
    );
  }
}

async function writeAdminManagementAudit(req, action, target, description, details = null) {
  try {
    await db.query(
      `INSERT INTO audit_logs
       (module, entity_type, entity_id, entity_label, action, actor_type, actor_id, actor_name, description, new_values, metadata, ip_address, user_agent)
       VALUES ('admin_management', 'admin', ?, ?, ?, 'admin', ?, ?, ?, ?, ?, ?, ?)`,
      [String(target.id), target.username || null, action, String(req.admin.id), req.admin.username,
       description, details ? JSON.stringify(details) : null, JSON.stringify({ role: target.role || "admin" }),
       String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "").split(",")[0].slice(0, 45) || null,
       String(req.headers["user-agent"] || "").slice(0, 500) || null]
    );
  } catch (error) {
    console.error("Admin management audit failed:", error.message);
  }
}

app.get("/api/admin/modules", requireAdmin, requireMasterAdmin, async (req, res) => {
  try {
    const [modules] = await db.query(
      "SELECT module_key, module_name FROM admin_modules WHERE is_active = 1 ORDER BY id ASC"
    );
    return res.json({ success: true, modules });
  } catch (error) {
    console.error("Load admin modules error:", error);
    return res.status(500).json({ message: "Unable to load admin modules" });
  }
});

app.get("/api/admin/admins", requireAdmin, requireMasterAdmin, async (req, res) => {
  try {
    const [admins] = await db.query(
      "SELECT id, username, role, is_active, created_by, created_at, updated_at FROM admins ORDER BY id ASC"
    );
    const [permissionRows] = await db.query(
      `SELECT p.admin_id, m.module_key, p.can_view, p.can_create, p.can_edit, p.can_delete
       FROM admin_permissions p INNER JOIN admin_modules m ON m.id = p.module_id
       ORDER BY m.id ASC`
    );
    const grouped = {};
    for (const row of permissionRows) {
      grouped[row.admin_id] ||= [];
      grouped[row.admin_id].push({
        module_key: row.module_key,
        can_view: Number(row.can_view) === 1,
        can_create: Number(row.can_create) === 1,
        can_edit: Number(row.can_edit) === 1,
        can_delete: Number(row.can_delete) === 1
      });
    }
    return res.json({ success: true, admins: admins.map((admin) => ({ ...admin, is_active: Number(admin.is_active) === 1, permissions: grouped[admin.id] || [] })) });
  } catch (error) {
    console.error("Load administrators error:", error);
    return res.status(500).json({ message: "Unable to load administrators" });
  }
});

app.post("/api/admin/admins", requireAdmin, requireMasterAdmin, async (req, res) => {
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");
  if (!/^[a-zA-Z0-9._@-]{3,80}$/.test(username)) return res.status(400).json({ message: "Username must be 3–80 characters and may contain letters, numbers, dot, underscore, @ or hyphen." });
  if (password.length < 12) return res.status(400).json({ message: "Password must contain at least 12 characters." });
  if (!Array.isArray(req.body.permissions)) return res.status(400).json({ message: "Select module permissions for this admin." });

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const passwordHash = await bcrypt.hash(password, 12);
    const [result] = await connection.query(
      "INSERT INTO admins (username, password_hash, role, created_by, is_active) VALUES (?, ?, 'admin', ?, 1)",
      [username, passwordHash, req.admin.id]
    );
    await saveAdminPermissions(connection, result.insertId, req.body.permissions);
    await connection.commit();
    await writeAdminManagementAudit(req, "created", { id: result.insertId, username, role: "admin" }, `Created Normal Admin ${username}`, { permissions: normalizePermissionRows(req.body.permissions) });
    return res.status(201).json({ success: true, admin: { id: result.insertId, username, role: "admin", is_active: true }, message: "Normal Admin created successfully." });
  } catch (error) {
    await connection.rollback();
    if (error.code === "ER_DUP_ENTRY") return res.status(409).json({ message: "This username already exists." });
    console.error("Create administrator error:", error);
    return res.status(error.status || 500).json({ message: error.message || "Unable to create administrator" });
  } finally {
    connection.release();
  }
});

app.patch("/api/admin/admins/:id", requireAdmin, requireMasterAdmin, async (req, res) => {
  const targetId = Number(req.params.id);
  if (!Number.isSafeInteger(targetId) || targetId <= 0) return res.status(400).json({ message: "Invalid admin ID" });
  if (targetId === Number(req.admin.id)) return res.status(400).json({ message: "You cannot change your own administrator account here." });
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.query("SELECT id, username, role, is_active FROM admins WHERE id = ? FOR UPDATE", [targetId]);
    if (!rows.length) { await connection.rollback(); return res.status(404).json({ message: "Admin not found" }); }
    const target = rows[0];
    if (target.role === "master") { await connection.rollback(); return res.status(403).json({ message: "Master Admin accounts cannot be changed through this screen." }); }

    const updates = [];
    const values = [];
    if (req.body.username !== undefined) {
      const username = String(req.body.username || "").trim();
      if (!/^[a-zA-Z0-9._@-]{3,80}$/.test(username)) { await connection.rollback(); return res.status(400).json({ message: "Invalid username." }); }
      updates.push("username = ?"); values.push(username); target.username = username;
    }
    if (req.body.password !== undefined && String(req.body.password)) {
      const password = String(req.body.password);
      if (password.length < 12) { await connection.rollback(); return res.status(400).json({ message: "Password must contain at least 12 characters." }); }
      updates.push("password_hash = ?"); values.push(await bcrypt.hash(password, 12));
    }
    if (req.body.is_active !== undefined) {
      if (![true, false, 0, 1].includes(req.body.is_active)) {
        await connection.rollback();
        return res.status(400).json({ message: "Invalid active status." });
      }
      updates.push("is_active = ?"); values.push(req.body.is_active ? 1 : 0);
      target.is_active = req.body.is_active ? 1 : 0;
    }
    if (updates.length) await connection.query(`UPDATE admins SET ${updates.join(", ")} WHERE id = ?`, [...values, targetId]);
    if (req.body.permissions !== undefined) await saveAdminPermissions(connection, targetId, req.body.permissions);
    await connection.commit();
    await writeAdminManagementAudit(req, "updated", target, `Updated Normal Admin ${target.username}`, {
      is_active: target.is_active === undefined ? undefined : Number(target.is_active) === 1,
      permissions: req.body.permissions === undefined ? undefined : normalizePermissionRows(req.body.permissions),
      username_changed: req.body.username !== undefined,
      password_changed: Boolean(req.body.password)
    });
    return res.json({ success: true, message: "Admin updated successfully." });
  } catch (error) {
    await connection.rollback();
    if (error.code === "ER_DUP_ENTRY") return res.status(409).json({ message: "This username already exists." });
    console.error("Update administrator error:", error);
    return res.status(error.status || 500).json({ message: error.message || "Unable to update administrator" });
  } finally {
    connection.release();
  }
});

app.delete("/api/admin/admins/:id", requireAdmin, requireMasterAdmin, async (req, res) => {
  const targetId = Number(req.params.id);
  if (!Number.isSafeInteger(targetId) || targetId <= 0) return res.status(400).json({ message: "Invalid admin ID" });
  if (targetId === Number(req.admin.id)) return res.status(400).json({ message: "You cannot deactivate your own account." });
  try {
    const [rows] = await db.query("SELECT id, username, role FROM admins WHERE id = ? LIMIT 1", [targetId]);
    if (!rows.length) return res.status(404).json({ message: "Admin not found" });
    if (rows[0].role === "master") return res.status(403).json({ message: "Master Admin accounts cannot be deactivated." });
    await db.query("UPDATE admins SET is_active = 0 WHERE id = ?", [targetId]);
    await writeAdminManagementAudit(req, "deactivated", rows[0], `Deactivated Normal Admin ${rows[0].username}`, { is_active: false });
    return res.json({ success: true, message: "Admin deactivated. Their active sessions will stop working immediately." });
  } catch (error) {
    console.error("Deactivate administrator error:", error);
    return res.status(500).json({ message: "Unable to deactivate administrator" });
  }
});

// ================= IMAGE UPLOAD =================

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 4 },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];

    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Only JPG, PNG and WebP images are allowed"));
    }

    cb(null, true);
  }
});

// ================= CENTRAL AUDIT LOGS =================
// Supports module, action, actor/actor_type, date range and free-text filters.
app.get("/api/admin/audit-logs", requireAdmin, requirePermission("audit_logs", "view"), async (req, res) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 25));
    const offset = (page - 1) * limit;

    const moduleFilter = String(req.query.module || "").trim();
    const actionFilter = String(req.query.action || "").trim();
    const actorFilter = String(req.query.actor_type || req.query.actor || "").trim().toLowerCase();
    const from = String(req.query.from || "").trim();
    const to = String(req.query.to || "").trim();
    const search = String(req.query.search || "").trim().slice(0, 150);
    const entityTypeFilter = String(req.query.entity_type || "").trim().slice(0, 80);
    const entityIdFilter = String(req.query.entity_id || "").trim().slice(0, 100);

    const validDate = (value) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
      const date = new Date(`${value}T00:00:00Z`);
      return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
    };
    if (from && !validDate(from)) return res.status(400).json({ message: "Invalid start date" });
    if (to && !validDate(to)) return res.status(400).json({ message: "Invalid end date" });
    if (from && to && from > to) return res.status(400).json({ message: "Start date must be before or equal to end date" });

    const where = [];
    const values = [];
    if (moduleFilter && moduleFilter.toLowerCase() !== "all") {
      where.push("module = ?"); values.push(moduleFilter);
    }
    if (actionFilter && actionFilter.toLowerCase() !== "all") {
      where.push("action = ?"); values.push(actionFilter);
    }
    if (actorFilter && !["all", "everyone"].includes(actorFilter)) {
      where.push("actor_type = ?"); values.push(actorFilter);
    }
    if (entityTypeFilter) { where.push("entity_type = ?"); values.push(entityTypeFilter); }
    if (entityIdFilter) { where.push("entity_id = ?"); values.push(entityIdFilter); }
    if (from) { where.push("created_at >= ?"); values.push(`${from} 00:00:00`); }
    if (to) { where.push("created_at < DATE_ADD(?, INTERVAL 1 DAY)"); values.push(`${to} 00:00:00`); }
    if (search) {
      where.push("(entity_id LIKE ? OR entity_label LIKE ? OR actor_name LIKE ? OR description LIKE ? OR action LIKE ? OR module LIKE ? OR entity_type LIKE ?)");
      const term = `%${search}%`; values.push(term, term, term, term, term, term, term);
    }

    const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const [[countRow]] = await db.query(`SELECT COUNT(*) AS total FROM audit_logs ${clause}`, values);
    const [logs] = await db.query(
      `SELECT id, module, entity_type, entity_id, entity_label, action, actor_type, actor_id, actor_name, description, old_values, new_values, metadata, ip_address, request_id, created_at
       FROM audit_logs ${clause} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`,
      [...values, limit, offset]
    );

    // Filter choices are loaded independently of the active filters, so changing
    // one filter never removes the other available choices from its dropdown.
    const [moduleRows] = await db.query("SELECT DISTINCT module FROM audit_logs WHERE module IS NOT NULL AND module <> '' ORDER BY module ASC");
    const [actionRows] = await db.query("SELECT DISTINCT action FROM audit_logs WHERE action IS NOT NULL AND action <> '' ORDER BY action ASC");

    const total = Number(countRow?.total || 0);
    const pages = Math.max(1, Math.ceil(total / limit));
    const parsedLogs = logs.map((log) => ({
      ...log,
      old_values: parseJson(log.old_values, log.old_values),
      new_values: parseJson(log.new_values, log.new_values),
      metadata: parseJson(log.metadata, log.metadata)
    }));

    return res.json({
      success: true,
      logs: parsedLogs,
      total,
      page,
      limit,
      pages,
      modules: moduleRows.map((row) => row.module),
      actions: actionRows.map((row) => row.action),
      // Keep the nested shape too for compatibility with clients already using it.
      pagination: { page, limit, total, totalPages: pages }
    });
  } catch (error) {
    console.error("Load audit logs error:", error);
    return res.status(500).json({ message: "Unable to load audit logs. Check the audit_logs table and database migration." });
  }
});














// ================= ADMIN NOTIFICATIONS =================

app.get("/api/admin/notifications", requireAdmin, requirePermission("notifications", "view"), async (req, res) => {
  try {
    const [notifications] = await db.query(
      `SELECT id, event_type, title, message, reference_type, reference_id,
              is_read, created_at
       FROM admin_notifications
       WHERE admin_id = ?
       ORDER BY id DESC
       LIMIT 40`,
      [req.admin.id]
    );
    const [counts] = await db.query(
      `SELECT COUNT(*) AS unread_count
       FROM admin_notifications
       WHERE admin_id = ? AND is_read = 0`,
      [req.admin.id]
    );
    return res.json({ success: true, notifications, unread_count: Number(counts[0]?.unread_count || 0) });
  } catch (error) {
    console.error("Load admin notifications error:", error);
    return res.status(500).json({ message: "Unable to load notifications. Run the admin notifications migration first." });
  }
});

app.patch("/api/admin/notifications/:id/read", requireAdmin, requirePermission("notifications", "view"), async (req, res) => {
  const notificationId = Number(req.params.id);
  if (!Number.isSafeInteger(notificationId) || notificationId <= 0) {
    return res.status(400).json({ message: "Invalid notification ID" });
  }
  try {
    const [result] = await db.query(
      `UPDATE admin_notifications
       SET is_read = 1, read_at = COALESCE(read_at, NOW())
       WHERE id = ? AND admin_id = ?`,
      [notificationId, req.admin.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Notification not found" });
    return res.json({ success: true });
  } catch (error) {
    console.error("Mark admin notification read error:", error);
    return res.status(500).json({ message: "Unable to update notification" });
  }
});

app.patch("/api/admin/notifications/read-all", requireAdmin, requirePermission("notifications", "view"), async (req, res) => {
  try {
    await db.query(
      `UPDATE admin_notifications
       SET is_read = 1, read_at = COALESCE(read_at, NOW())
       WHERE admin_id = ? AND is_read = 0`,
      [req.admin.id]
    );
    return res.json({ success: true });
  } catch (error) {
    console.error("Mark all admin notifications read error:", error);
    return res.status(500).json({ message: "Unable to update notifications" });
  }
});

// ================= JSON HELPERS =================

function parseJson(value, fallback = null) {
  if (value == null || value === "") return fallback;
  if (typeof value === "object") return value;

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function normalizeSections(value) {
  const sections = parseJson(value, []);

  if (!Array.isArray(sections)) return null;

  return sections.map((section, sectionIndex) => ({
    title: String(
      section.title || `Section ${sectionIndex + 1}`
    ).trim().slice(0, 180),

    fields: Array.isArray(section.fields)
      ? section.fields.map((field, fieldIndex) => ({
          label: String(
            field.label || `Field ${fieldIndex + 1}`
          ).trim().slice(0, 180),

          type: [
            "text",
            "number",
            "textarea",
            "select",
            "multiselect",
            "checkbox"
          ].includes(field.type)
            ? field.type
            : "text",

          options: Array.isArray(field.options)
            ? field.options.map(String).slice(0, 100)
            : [],

          required: Boolean(field.required),

          value: field.value == null ? "" : field.value
        }))
      : []
  }));
}

// ================= DATABASE TEST =================

app.get("/api/test-db", requireAdmin, requirePermission("settings", "view"), async (req, res) => {
  try {
    const [rows] = await db.query("SELECT DATABASE() AS db");

    res.json({
      success: true,
      database: rows[0].db
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

// ================= SPECIFICATION TEMPLATES =================

// Get all templates
app.get("/api/spec-templates", async (req, res) => {
  try {
    const [templates] = await db.query(
      `SELECT id, name, category, description,
       template_json, created_at
       FROM product_spec_templates
       ORDER BY name ASC`
    );

    res.json({
      templates: templates.map((item) => ({
        ...item,
        template_json: parseJson(
          item.template_json,
          { sections: [] }
        )
      }))
    });
  } catch (error) {
    console.error("Load templates error:", error);

    res.status(500).json({
      message: "Unable to load specification templates. Run the database migration first."
    });
  }
});

// Save template
app.post("/api/spec-templates", requireAdmin, requirePermission("products", "create"), async (req, res) => {
  try {
    const { name, category, description } = req.body;
    const sections = normalizeSections(req.body.sections);

    if (!name?.trim()) {
      return res.status(400).json({
        message: "Template name is required"
      });
    }

    if (!sections || !sections.length) {
      return res.status(400).json({
        message: "Add at least one section before saving a template"
      });
    }

    const [result] = await db.query(
      `INSERT INTO product_spec_templates
       (name, category, description, template_json)
       VALUES (?, ?, ?, ?)`,
      [
        name.trim(),
        category || null,
        description || "",
        JSON.stringify({ sections })
      ]
    );

    res.status(201).json({
      success: true,
      id: result.insertId,
      message: "Template saved"
    });
  } catch (error) {
    console.error("Save template error:", error);

    res.status(500).json({
      message: "Unable to save template"
    });
  }
});

// Delete template
app.delete("/api/spec-templates/:id", requireAdmin, requirePermission("products", "delete"), async (req, res) => {
  try {
    const [result] = await db.query(
      "DELETE FROM product_spec_templates WHERE id = ?",
      [req.params.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        message: "Template not found"
      });
    }

    res.json({
      success: true,
      message: "Template deleted"
    });
  } catch (error) {
    console.error("Delete template error:", error);

    res.status(500).json({
      message: "Unable to delete template"
    });
  }
});

// ================= PRODUCTS =================

// Public product catalogue: unpublished products are hidden from customers.
app.get("/api/products", async (req, res) => {
  try {
    const [products] = await db.query(`
      SELECT id, name, description, price, image_type, created_at,
             category, brand, model, sku, hsn_code, gst_rate, price_includes_gst, mrp, stock_quantity, delivery_charge,
             warranty, specifications, refund_enabled, replacement_enabled,
             refund_days, replacement_days, payment_availability
      FROM products
      WHERE is_published = 1
      ORDER BY id DESC
    `);

    res.json({
      products: products.map((product) => ({
        ...product,
        specifications: parseJson(product.specifications, { sections: [] })
      }))
    });
  } catch (error) {
    console.error("Fetch products error:", error);
    res.status(500).json({ message: "Unable to fetch products" });
  }
});

// Admin catalogue: includes both published and unpublished products.
app.get("/api/admin/products", requireAdmin, requirePermission("products", "view"), async (req, res) => {
  try {
    const [products] = await db.query(`
      SELECT id, name, description, price, image_type, created_at,
             category, brand, model, sku, hsn_code, gst_rate, price_includes_gst, mrp, stock_quantity, delivery_charge,
             warranty, specifications, refund_enabled, replacement_enabled,
             refund_days, replacement_days, payment_availability, is_published
      FROM products
      ORDER BY id DESC
    `);

    res.json({
      products: products.map((product) => ({
        ...product,
        specifications: parseJson(product.specifications, { sections: [] })
      }))
    });
  } catch (error) {
    console.error("Admin fetch products error:", error);
    res.status(500).json({ message: "Unable to load admin products" });
  }
});

// Get one product
app.get("/api/products/:id", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, name, description, price, image_type, created_at,
              category, brand, model, sku, hsn_code, gst_rate, price_includes_gst, mrp, stock_quantity, delivery_charge,
              warranty, specifications, refund_enabled, replacement_enabled,
              refund_days, replacement_days, payment_availability
       FROM products
       WHERE id = ? AND is_published = 1`,
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({
      product: {
        ...rows[0],
        specifications: parseJson(
          rows[0].specifications,
          { sections: [] }
        )
      }
    });
  } catch (error) {
    console.error("Fetch product error:", error);

    res.status(500).json({
      message: "Unable to fetch product"
    });
  }
});

// Public product image: available only while the product is published.
app.get("/api/products/:id/image", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT image_data, image_type FROM products WHERE id = ? AND is_published = 1",
      [req.params.id]
    );
    if (!rows.length || !rows[0].image_data) {
      return res.status(404).send("Image not found");
    }
    res.setHeader("Content-Type", rows[0].image_type);
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.send(rows[0].image_data);
  } catch (error) {
    console.error(error);
    res.status(500).send("Image loading failed");
  }
});

// Admin product image: allows administrators to preview unpublished products.
app.get("/api/admin/products/:id/image", requireAdmin, requirePermission("products", "view"), async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT image_data, image_type FROM products WHERE id = ?",
      [req.params.id]
    );
    if (!rows.length || !rows[0].image_data) {
      return res.status(404).send("Image not found");
    }
    res.setHeader("Content-Type", rows[0].image_type);
    res.setHeader("Cache-Control", "private, max-age=3600");
    res.send(rows[0].image_data);
  } catch (error) {
    console.error("Admin product image error:", error);
    res.status(500).send("Image loading failed");
  }
});

// Product image gallery. Public access is limited to published products.
app.get("/api/products/:id/images", async (req, res) => {
  try {
    const [products] = await db.query(
      "SELECT id, image_data, image_type FROM products WHERE id = ? AND is_published = 1",
      [req.params.id]
    );
    if (!products.length) return res.status(404).json({ message: "Product not found" });

    const [images] = await db.query(
      "SELECT id, display_order FROM product_images WHERE product_id = ? ORDER BY display_order ASC",
      [req.params.id]
    );

    // Compatibility for older products whose image has not yet been migrated.
    if (!images.length && products[0].image_data) {
      return res.json({ images: [{ id: "legacy", display_order: 1, legacy: true }] });
    }
    return res.json({ images });
  } catch (error) {
    console.error("Product gallery error:", error);
    return res.status(500).json({ message: "Unable to load product images" });
  }
});

app.get("/api/products/:id/images/:imageId", async (req, res) => {
  try {
    if (req.params.imageId === "legacy") {
      const [rows] = await db.query(
        "SELECT image_data, image_type FROM products WHERE id = ? AND is_published = 1",
        [req.params.id]
      );
      if (!rows.length || !rows[0].image_data) return res.status(404).send("Image not found");
      res.setHeader("Content-Type", rows[0].image_type);
      res.setHeader("Cache-Control", "public, max-age=86400");
      return res.send(rows[0].image_data);
    }

    const [rows] = await db.query(
      `SELECT pi.image_data, pi.image_type
       FROM product_images pi
       INNER JOIN products p ON p.id = pi.product_id
       WHERE pi.id = ? AND pi.product_id = ? AND p.is_published = 1`,
      [req.params.imageId, req.params.id]
    );
    if (!rows.length) return res.status(404).send("Image not found");
    res.setHeader("Content-Type", rows[0].image_type);
    res.setHeader("Cache-Control", "public, max-age=86400");
    return res.send(rows[0].image_data);
  } catch (error) {
    console.error("Product gallery image error:", error);
    return res.status(500).send("Image loading failed");
  }
});

// Admin can preview gallery images for drafts too.
app.get("/api/admin/products/:id/images", requireAdmin, requirePermission("products", "view"), async (req, res) => {
  try {
    const [products] = await db.query(
      "SELECT id, image_data FROM products WHERE id = ?",
      [req.params.id]
    );
    if (!products.length) return res.status(404).json({ message: "Product not found" });
    const [images] = await db.query(
      "SELECT id, display_order FROM product_images WHERE product_id = ? ORDER BY display_order ASC",
      [req.params.id]
    );
    if (!images.length && products[0].image_data) {
      return res.json({ images: [{ id: "legacy", display_order: 1, legacy: true }] });
    }
    return res.json({ images });
  } catch (error) {
    console.error("Admin product gallery error:", error);
    return res.status(500).json({ message: "Unable to load product images" });
  }
});

app.get("/api/admin/products/:id/images/:imageId", requireAdmin, requirePermission("products", "view"), async (req, res) => {
  try {
    if (req.params.imageId === "legacy") {
      const [rows] = await db.query(
        "SELECT image_data, image_type FROM products WHERE id = ?",
        [req.params.id]
      );
      if (!rows.length || !rows[0].image_data) return res.status(404).send("Image not found");
      res.setHeader("Content-Type", rows[0].image_type);
      return res.send(rows[0].image_data);
    }
    const [rows] = await db.query(
      "SELECT image_data, image_type FROM product_images WHERE id = ? AND product_id = ?",
      [req.params.imageId, req.params.id]
    );
    if (!rows.length) return res.status(404).send("Image not found");
    res.setHeader("Content-Type", rows[0].image_type);
    return res.send(rows[0].image_data);
  } catch (error) {
    console.error("Admin gallery image error:", error);
    return res.status(500).send("Image loading failed");
  }
});

// Append images without replacing the existing gallery.
app.post("/api/products/:id/images", requireAdmin, requirePermission("products", "edit"), upload.array("images", 4), async (req, res) => {
  const productId = Number(req.params.id);
  const images = req.files || [];
  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({ message: "Invalid product ID" });
  }
  if (!images.length) return res.status(400).json({ message: "Select at least one image" });

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [products] = await connection.query(
      "SELECT id, image_data FROM products WHERE id = ? FOR UPDATE",
      [productId]
    );
    if (!products.length) {
      await connection.rollback();
      return res.status(404).json({ message: "Product not found" });
    }

    const [countRows] = await connection.query(
      "SELECT COUNT(*) AS total, COALESCE(MAX(display_order), 0) AS max_order FROM product_images WHERE product_id = ?",
      [productId]
    );
    const existingCount = Number(countRows[0].total);
    const legacyCount = existingCount === 0 && products[0].image_data ? 1 : 0;
    if (existingCount + legacyCount + images.length > 4) {
      await connection.rollback();
      return res.status(400).json({
        message: `Maximum four images allowed. You can add ${Math.max(0, 4 - existingCount - legacyCount)} more.`
      });
    }

    let order = Number(countRows[0].max_order) + 1;
    for (const file of images) {
      await connection.query(
        "INSERT INTO product_images (product_id, image_data, image_type, display_order) VALUES (?, ?, ?, ?)",
        [productId, file.buffer, file.mimetype, order++]
      );
    }

    // If the product had no legacy primary image, keep the first new image as the
    // compatibility image used by existing product cards and older clients.
    if (!products[0].image_data && existingCount === 0) {
      await connection.query(
        "UPDATE products SET image_data = ?, image_type = ? WHERE id = ?",
        [images[0].buffer, images[0].mimetype, productId]
      );
    }

    await connection.commit();
    return res.json({ success: true, message: "Images added successfully" });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Add product gallery images error:", error);
    return res.status(500).json({ message: "Unable to add product images" });
  } finally {
    if (connection) connection.release();
  }
});

// Add product
app.post("/api/products", requireAdmin, requirePermission("products", "create"), upload.array("images", 4), async (req, res) => {
  try {
    const {
      name, description, price, category, brand, model, sku,
      mrp, stock_quantity, warranty, delivery_charge, hsn_code, gst_rate, price_includes_gst,
      refund_enabled, replacement_enabled, refund_days, replacement_days, payment_availability
    } = req.body;

    const paymentAvailabilityValue = payment_availability || "both";
    if (!["cod", "online", "both"].includes(paymentAvailabilityValue)) {
      return res.status(400).json({ message: "Payment availability must be cod, online, or both." });
    }

    if (
      !name?.trim() ||
      price === undefined ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0
    ) {
      return res.status(400).json({
        message: "Valid product name and price are required"
      });
    }

    const sections = normalizeSections(req.body.specifications || "[]");

    if (!sections) {
      return res.status(400).json({
        message: "Invalid product specifications"
      });
    }

    const mrpValue = mrp === "" || mrp == null ? null : Number(mrp);

    const stockValue =
      stock_quantity === "" || stock_quantity == null
        ? 0
        : Number.parseInt(stock_quantity, 10);

    if (mrpValue !== null && (!Number.isFinite(mrpValue) || mrpValue < 0)) {
      return res.status(400).json({
        message: "Enter a valid MRP"
      });
    }

    if (!Number.isInteger(stockValue) || stockValue < 0) {
      return res.status(400).json({
        message: "Stock quantity must be a non-negative whole number"
      });
    }

    const deliveryChargeValue = delivery_charge === "" || delivery_charge == null
      ? 0
      : Number(delivery_charge);

    if (!Number.isFinite(deliveryChargeValue) || deliveryChargeValue < 0 || deliveryChargeValue > 1000000) {
      return res.status(400).json({
        message: "Delivery charge must be a valid non-negative amount"
      });
    }

    const gstRateValue = gst_rate === "" || gst_rate == null ? null : Number(gst_rate);
    if (gstRateValue !== null && (!Number.isFinite(gstRateValue) || gstRateValue < 0 || gstRateValue > 40)) {
      return res.status(400).json({ message: "GST rate must be between 0 and 40." });
    }
    const hsnCodeValue = String(hsn_code || "").trim() || null;
    const priceIncludesGstValue = ["0", "false", "no"].includes(String(price_includes_gst).toLowerCase()) ? 0 : 1;

    const refundEnabledValue = ["1", "true", "on"].includes(String(refund_enabled).toLowerCase()) ? 1 : 0;
    const replacementEnabledValue = ["1", "true", "on"].includes(String(replacement_enabled).toLowerCase()) ? 1 : 0;
    const refundDaysValue = Number.parseInt(refund_days || "7", 10);
    const replacementDaysValue = Number.parseInt(replacement_days || "7", 10);
    if (!Number.isInteger(refundDaysValue) || refundDaysValue < 0 || refundDaysValue > 365 ||
        !Number.isInteger(replacementDaysValue) || replacementDaysValue < 0 || replacementDaysValue > 365) {
      return res.status(400).json({ message: "Refund and replacement periods must be between 0 and 365 days." });
    }

    const images = req.files || [];
    const isJsonBulkImport = req.body.import_mode === "json_bulk";

    // Manual product creation requires at least one image.
    // JSON bulk imports may create image-less Draft products for later completion.
    if (!isJsonBulkImport && images.length < 1) {
      return res.status(400).json({
        message: "Please upload at least one product image when creating a product manually."
      });
    }
    if (images.length > 4) {
      return res.status(400).json({ message: "Maximum four product images are allowed" });
    }
    const firstImage = images[0] || null;
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();
      const [result] = await connection.query(
        `INSERT INTO products
         (name, description, price, image_data, image_type,
          category, brand, model, sku, hsn_code, gst_rate, price_includes_gst,
          mrp, stock_quantity, delivery_charge, warranty, specifications,
          refund_enabled, replacement_enabled, refund_days, replacement_days, payment_availability, is_published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`,
        [
          name.trim(), description || "", Number(price),
          firstImage ? firstImage.buffer : null,
          firstImage ? firstImage.mimetype : null,
          category || null, brand || null, model || null, sku || null,
          hsnCodeValue, gstRateValue, priceIncludesGstValue,
          mrpValue, stockValue, deliveryChargeValue, warranty || null,
          JSON.stringify({ sections }), refundEnabledValue, replacementEnabledValue,
          refundDaysValue, replacementDaysValue, paymentAvailabilityValue
        ]
      );

      for (let index = 0; index < images.length; index++) {
        await connection.query(
          "INSERT INTO product_images (product_id, image_data, image_type, display_order) VALUES (?, ?, ?, ?)",
          [result.insertId, images[index].buffer, images[index].mimetype, index + 1]
        );
      }
      await connection.commit();
      return res.status(201).json({
        success: true,
        message: "Product saved as Draft",
        id: result.insertId,
        is_published: 0,
        image_count: images.length
      });
    } catch (transactionError) {
      await connection.rollback();
      throw transactionError;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error("Add product error:", error);

    res.status(500).json({
      message: "Unable to add product. Confirm the database migration has been run."
    });
  }
});

// ================= EDIT PRODUCT =================

// Image is optional. If no new image is uploaded,
// the existing product image remains unchanged.
app.put("/api/products/:id", requireAdmin, requirePermission("products", "edit"), upload.single("image"), async (req, res) => {
  try {
    const {
      name, description, price, category, brand, model, sku,
      mrp, stock_quantity, warranty, delivery_charge, hsn_code, gst_rate, price_includes_gst,
      refund_enabled, replacement_enabled, refund_days, replacement_days, payment_availability
    } = req.body;

    const paymentAvailabilityValue = payment_availability || "both";
    if (!["cod", "online", "both"].includes(paymentAvailabilityValue)) {
      return res.status(400).json({ message: "Payment availability must be cod, online, or both." });
    }

    if (
      !name?.trim() ||
      price === undefined ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0
    ) {
      return res.status(400).json({
        message: "Valid product name and price are required"
      });
    }

    const sections = normalizeSections(req.body.specifications || "[]");

    if (!sections) {
      return res.status(400).json({
        message: "Invalid product specifications"
      });
    }

    const mrpValue = mrp === "" || mrp == null ? null : Number(mrp);

    const stockValue =
      stock_quantity === "" || stock_quantity == null
        ? 0
        : Number.parseInt(stock_quantity, 10);

    if (mrpValue !== null && (!Number.isFinite(mrpValue) || mrpValue < 0)) {
      return res.status(400).json({
        message: "Enter a valid MRP"
      });
    }

    if (!Number.isInteger(stockValue) || stockValue < 0) {
      return res.status(400).json({
        message: "Stock quantity must be a non-negative whole number"
      });
    }

    const deliveryChargeValue = delivery_charge === "" || delivery_charge == null
      ? 0
      : Number(delivery_charge);

    if (!Number.isFinite(deliveryChargeValue) || deliveryChargeValue < 0 || deliveryChargeValue > 1000000) {
      return res.status(400).json({
        message: "Delivery charge must be a valid non-negative amount"
      });
    }

    const gstRateValue = gst_rate === "" || gst_rate == null ? null : Number(gst_rate);
    if (gstRateValue !== null && (!Number.isFinite(gstRateValue) || gstRateValue < 0 || gstRateValue > 40)) {
      return res.status(400).json({ message: "GST rate must be between 0 and 40." });
    }
    const hsnCodeValue = String(hsn_code || "").trim() || null;
    const priceIncludesGstValue = ["0", "false", "no"].includes(String(price_includes_gst).toLowerCase()) ? 0 : 1;

    const refundEnabledValue = ["1", "true", "on"].includes(String(refund_enabled).toLowerCase()) ? 1 : 0;
    const replacementEnabledValue = ["1", "true", "on"].includes(String(replacement_enabled).toLowerCase()) ? 1 : 0;
    const refundDaysValue = Number.parseInt(refund_days || "7", 10);
    const replacementDaysValue = Number.parseInt(replacement_days || "7", 10);
    if (!Number.isInteger(refundDaysValue) || refundDaysValue < 0 || refundDaysValue > 365 ||
        !Number.isInteger(replacementDaysValue) || replacementDaysValue < 0 || replacementDaysValue > 365) {
      return res.status(400).json({ message: "Refund and replacement periods must be between 0 and 365 days." });
    }

    const [existing] = await db.query(
      "SELECT id FROM products WHERE id = ?",
      [req.params.id]
    );

    if (!existing.length) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    const values = [
      name.trim(),
      description || "",
      Number(price),
      category || null,
      brand || null,
      model || null,
      sku || null,
      hsnCodeValue,
      gstRateValue,
      priceIncludesGstValue,
      mrpValue,
      stockValue,
      deliveryChargeValue,
      warranty || null,
      JSON.stringify({ sections }),
      refundEnabledValue,
      replacementEnabledValue,
      refundDaysValue,
      replacementDaysValue,
      paymentAvailabilityValue
    ];

    let sql = `UPDATE products SET
      name = ?,
      description = ?,
      price = ?,
      category = ?,
      brand = ?,
      model = ?,
      sku = ?,
      hsn_code = ?,
      gst_rate = ?,
      price_includes_gst = ?,
      mrp = ?,
      stock_quantity = ?,
      delivery_charge = ?,
      warranty = ?,
      specifications = ?,
      refund_enabled = ?,
      replacement_enabled = ?,
      refund_days = ?,
      replacement_days = ?,
      payment_availability = ?`;

    if (req.file) {
      sql += ", image_data = ?, image_type = ?";
      values.push(req.file.buffer, req.file.mimetype);
    }

    sql += " WHERE id = ?";
    values.push(req.params.id);

    await db.query(sql, values);

    res.json({
      success: true,
      message: "Product updated successfully"
    });
  } catch (error) {
    console.error("Update product error:", error);

    res.status(500).json({
      message: "Unable to update product"
    });
  }
});

// ================= PUBLISH / UNPUBLISH PRODUCT =================

app.patch("/api/products/:id/publish", requireAdmin, requirePermission("products", "edit"), async (req, res) => {
  const rawStatus = req.body.is_published;
  if (![true, false, 0, 1].includes(rawStatus)) {
    return res.status(400).json({ message: "Invalid publish status" });
  }

  try {
    const [rows] = await db.query(
      "SELECT id, name, description, price, category, brand, image_data, specifications FROM products WHERE id = ?",
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: "Product not found" });

    if (rawStatus === true || rawStatus === 1) {
      const product = rows[0];
      const [counts] = await db.query(
        "SELECT COUNT(*) AS total FROM product_images WHERE product_id = ?",
        [req.params.id]
      );
      const hasImage = Number(counts[0].total) > 0 || Boolean(product.image_data);
      const missingFields = [];
      if (!String(product.name || "").trim()) missingFields.push("Name");
      if (!String(product.description || "").trim()) missingFields.push("Description");
      if (!String(product.category || "").trim()) missingFields.push("Category");
      if (!String(product.brand || "").trim()) missingFields.push("Brand");
      if (!Number.isFinite(Number(product.price)) || Number(product.price) <= 0) missingFields.push("Price");
      const specificationData = parseJson(product.specifications, { sections: [] });
      const specificationSections = Array.isArray(specificationData)
        ? specificationData
        : (specificationData.sections || []);
      const hasSpecifications = specificationSections.some((section) =>
        String(section.title || "").trim() &&
        Array.isArray(section.fields) &&
        section.fields.some((field) => String(field.label || "").trim() && String(field.value ?? "").trim())
      );
      if (!hasSpecifications) missingFields.push("Product specifications");
      if (!hasImage) missingFields.push("At least one product image");

      if (missingFields.length) {
        return res.status(400).json({
          message: "Complete the required product details before publishing.",
          missingFields
        });
      }
    }

    await db.query("UPDATE products SET is_published = ? WHERE id = ?", [
      rawStatus ? 1 : 0, req.params.id
    ]);
    return res.json({
      success: true,
      is_published: rawStatus ? 1 : 0,
      message: rawStatus ? "Product published successfully" : "Product unpublished successfully"
    });
  } catch (error) {
    console.error("Publish product error:", error);
    return res.status(500).json({ message: "Unable to update product visibility" });
  }
});

// ================= DELETE PRODUCT =================

app.delete("/api/products/:id", requireAdmin, requirePermission("products", "delete"), async (req, res) => {
  try {
    const [result] = await db.query(
      "DELETE FROM products WHERE id = ?",
      [req.params.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({
      success: true,
      message: "Product deleted successfully"
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Unable to delete product"
    });
  }
});

// ================= FRONTEND HOSTING =================

const frontendPath = "/home/u839095960/domains/peppy-sienna-eel-87.hostingersite.com/public_html";

app.use(express.static(frontendPath));

app.use("/api", (req, res) => {
  res.status(404).json({
    message: "API endpoint not found"
  });
});

app.get(/.*/, (req, res, next) => {
  res.sendFile(
    path.join(frontendPath, "index.html"),
    (error) => {
      if (error) next(error);
    }
  );
});
// ================= ERROR HANDLER =================

app.use((err, req, res, next) => {
  console.error("Application error:", err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = Number.isInteger(err.status) ? err.status : 500;
  const message = process.env.NODE_ENV === "production"
    ? "Request failed"
    : (err.message || "Request failed");

  return res.status(statusCode).json({ message });
});

// ================= START SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Application running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});