const jwt = require("jsonwebtoken");
const db = require("../db");

function readToken(req) {
  const bearer = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.slice(7)
    : null;
  const cookiePart = (req.headers.cookie || "")
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith("admin_session="));

  let cookieToken = null;
  try {
    cookieToken = cookiePart
      ? decodeURIComponent(cookiePart.slice("admin_session=".length))
      : null;
  } catch {
    return null;
  }
  return cookieToken || bearer;
}

async function requireAdmin(req, res, next) {
  const token = readToken(req);
  if (!token) return res.status(401).json({ message: "Admin authentication required" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.id || !decoded.username) {
      return res.status(401).json({ message: "Invalid admin session" });
    }

    // Always read current account status and permissions from the database.
    // This makes deactivation and permission changes effective immediately,
    // without waiting for an old JWT to expire.
    const [admins] = await db.query(
      "SELECT id, username, role, is_active FROM admins WHERE id = ? LIMIT 1",
      [decoded.id]
    );
    if (!admins.length || Number(admins[0].is_active) !== 1) {
      return res.status(401).json({ message: "Admin account is inactive or no longer exists" });
    }

    const admin = admins[0];
    const [rows] = await db.query(
      `SELECT m.module_key, p.can_view, p.can_create, p.can_edit, p.can_delete
       FROM admin_permissions p
       INNER JOIN admin_modules m ON m.id = p.module_id
       WHERE p.admin_id = ? AND m.is_active = 1`,
      [admin.id]
    );
    const permissions = {};
    for (const row of rows) {
      permissions[row.module_key] = {
        view: Number(row.can_view) === 1,
        create: Number(row.can_create) === 1,
        edit: Number(row.can_edit) === 1,
        delete: Number(row.can_delete) === 1
      };
    }

    req.admin = {
      id: admin.id,
      username: admin.username,
      role: admin.role,
      permissions
    };
    return next();
  } catch (error) {
    if (error?.name === "JsonWebTokenError" || error?.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Invalid or expired admin session" });
    }
    console.error("Admin authentication failed:", error.message);
    return res.status(500).json({ message: "Unable to verify admin access" });
  }
}

function requirePermission(moduleKey, action = "view") {
  const allowedActions = new Set(["view", "create", "edit", "delete"]);
  if (!moduleKey || !allowedActions.has(action)) {
    throw new Error(`Invalid permission rule: ${moduleKey}.${action}`);
  }

  return (req, res, next) => {
    if (req.admin?.role === "master") return next();
    if (req.admin?.permissions?.[moduleKey]?.[action] === true) return next();
    return res.status(403).json({
      message: `You do not have ${action} permission for ${moduleKey.replace(/_/g, " ")}.`,
      code: "ADMIN_PERMISSION_DENIED",
      module: moduleKey,
      action
    });
  };
}


function requireAnyPermission(rules) {
  if (!Array.isArray(rules) || !rules.length) throw new Error("requireAnyPermission needs at least one permission rule");
  return (req, res, next) => {
    if (req.admin?.role === "master") return next();
    const allowed = rules.some(([moduleKey, action = "view"]) => req.admin?.permissions?.[moduleKey]?.[action] === true);
    if (allowed) return next();
    return res.status(403).json({ message: "You do not have permission to access this report.", code: "ADMIN_PERMISSION_DENIED" });
  };
}

function requireMasterAdmin(req, res, next) {
  if (req.admin?.role === "master") return next();
  return res.status(403).json({ message: "Only a Master Admin can manage administrator accounts." });
}

module.exports = { requireAdmin, requirePermission, requireAnyPermission, requireMasterAdmin };
