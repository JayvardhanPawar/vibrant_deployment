const db = require("../db");
const security = require("../services/adminSecurity");

async function currentAdmin(decoded) {
  const [rows] = await db.query(
    `SELECT id, username, role, is_active, password_hash, CAST(updated_at AS CHAR) AS session_updated_at
     FROM admins WHERE id = ? LIMIT 1`, [decoded.sub]
  );
  const admin = rows[0];
  if (!security.sessionMatches(decoded, admin)) return null;
  let permissions = {};
  if (admin.role !== "master") {
    const [rows] = await db.query(
      `SELECT m.module_key, p.can_view, p.can_create, p.can_edit, p.can_delete
       FROM admin_permissions p INNER JOIN admin_modules m ON m.id = p.module_id
       WHERE p.admin_id = ? AND m.is_active = 1`, [admin.id]
    );
    permissions = security.permissionMap(rows);
  }
  return { id: String(admin.id), username: admin.username, role: admin.role, permissions };
}
async function requireAdmin(req, res, next) {
  res.set("Cache-Control", "no-store");
  try {
    const decoded = security.verifySession(security.readCookie(req));
    if (!decoded) {
      req.auditReason = "invalid_session";
      return res.status(401).json({ message: "Admin session expired or invalid. Please log in again.", code: "ADMIN_SESSION_INVALID" });
    }
    const admin = await currentAdmin(decoded);
    if (!admin) {
      req.auditReason = "session_revoked";
      return res.status(401).json({ message: "Admin session is no longer active. Please log in again.", code: "ADMIN_SESSION_INVALID" });
    }
    req.admin = admin;
    req.adminSession = decoded;
    // Only cookie-based admin sessions from configured website origins may mutate.
    return security.requireTrustedOrigin(req, res, next);
  } catch (error) {
    req.auditReason = "auth_unavailable";
    console.error("Admin authentication failed:", error.code || error.name);
    return res.status(503).json({ message: "Unable to verify admin access. Check server configuration or try again." });
  }
}
async function allow(req, res, next) {
  req.adminAuthorized = true;
  // The audit middleware may take a narrow before-snapshot only after the
  // route's authentication AND permission checks succeeded.
  try { if (typeof req.captureAuthorizedAudit === "function") await req.captureAuthorizedAudit(); }
  catch { /* audit snapshot failure must not change route authorization */ }
  return next();
}
function deny(req, res, module, action) {
  req.auditReason = "permission_denied";
  req.auditPermission = { module, action };
  return res.status(403).json({ message: "You do not have permission for this action.", code: "ADMIN_PERMISSION_DENIED", module, action });
}
function requirePermission(moduleKey, action = "view") {
  if (typeof moduleKey !== "string" || !moduleKey || !security.ACTIONS.includes(action)) throw new Error("Invalid admin permission rule");
  return (req,res,next) => security.can(req.admin, moduleKey, action)
    ? allow(req,res,next) : deny(req,res,moduleKey,action);
}
function requireAnyPermission(rules) {
  if (!Array.isArray(rules) || !rules.length || rules.some(rule => !Array.isArray(rule) || typeof rule[0] !== "string" ||
      !security.ACTIONS.includes(rule[1] ?? "view"))) throw new Error("Invalid admin permission rules");
  return (req,res,next) => rules.some(([module,action="view"]) => security.can(req.admin,module,action))
    ? allow(req,res,next) : deny(req,res,"one_of","view");
}
function requireMasterAdmin(req,res,next) {
  return req.admin?.role === "master" ? allow(req,res,next) : deny(req,res,"admin_management","master");
}
module.exports = { requireAdmin, requirePermission, requireAnyPermission, requireMasterAdmin, currentAdmin };
