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
const adminSecurity = require("./services/adminSecurity");
const { sanitizeAuditLog } = require("./services/auditSafety");
const db = require("./db");
const { requireAdmin, requirePermission, requireMasterAdmin, currentAdmin } = require("./middleware/adminAuth");

const app = express();

app.disable("x-powered-by");
// Trust proxy hops only when the deployment topology has been verified.
const proxyHops = process.env.TRUST_PROXY_HOPS;
if (proxyHops && /^[1-5]$/.test(proxyHops)) app.set("trust proxy", Number(proxyHops));
app.use((req,res,next) => {
  res.set("X-Content-Type-Options", "nosniff");
  res.set("X-Frame-Options", "DENY");
  res.set("Referrer-Policy", "strict-origin-when-cross-origin");
  if (process.env.NODE_ENV === "production" && req.secure) res.set("Strict-Transport-Security", "max-age=31536000");
  next();
});
// Audit must see authorization failures; it never reads raw request bodies.
app.use(require("./middleware/auditLogger"));
const allowedOrigins = adminSecurity.allowedOrigins();

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(Object.assign(new Error("Request origin is not allowed"), { status: 403 }));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-CSRF-Token"],
  exposedHeaders: ["Retry-After", "X-Request-ID"],
  optionsSuccessStatus: 204
}));
// Razorpay signs the RAW webhook body, before JSON parsing.
const razorpay = require("./routes/razorpay");
app.post("/api/payments/razorpay/webhook", express.raw({ type: "application/json", limit: "256kb" }), razorpay.webhook);
app.use(express.json({ limit: "2mb" }));
app.use("/api/customer", require("./routes/customerAuth"));
app.use("/api/orders", require("./routes/orders"));
app.use("/api/payments/razorpay", razorpay.router);
app.use("/api/delivery", require("./routes/delivery"));
app.use("/api/reports", require("./routes/reports"));
app.use("/api", require("./routes/homepageBanners"));
app.use("/api", require("./routes/promotions"));
// ================= ADMIN LOGIN =================

let dummyPasswordHash;
async function compareAdminPassword(admin, password) {
  if (admin?.password_hash) return bcrypt.compare(password, admin.password_hash);
  dummyPasswordHash ||= bcrypt.hash(require("node:crypto").randomBytes(32).toString("hex"), 12);
  return bcrypt.compare(password, await dummyPasswordHash);
}

app.post("/api/admin/login", adminSecurity.requireTrustedOrigin, async (req, res) => {
  res.set("Cache-Control", "no-store");
  const { username, password } = req.body || {};
  const attempt = adminSecurity.loginAttempt(req, username);
  if (!attempt.allowed) {
    req.auditReason = "rate_limited";
    res.set("Retry-After", String(attempt.retryAfter));
    return res.status(429).json({ code: "ADMIN_LOGIN_RATE_LIMITED", message: "Too many login attempts. Try again later.", retry_after: attempt.retryAfter });
  }
  if (!adminSecurity.validUsername(username) || !adminSecurity.validPassword(password)) {
    req.auditReason = "invalid_credentials";
    return res.status(401).json({ message: "Invalid username or password" });
  }
  try {
    const [admins] = await db.query(
      `SELECT id, username, password_hash, role, is_active, CAST(updated_at AS CHAR) AS session_updated_at
       FROM admins WHERE username = ? LIMIT 1`,
      [username.trim()]
    );
    const admin = admins[0];
    const valid = await compareAdminPassword(admin, password);
    if (!adminSecurity.activeAdmin(admin) || !valid) {
      req.auditReason = "invalid_credentials";
      return res.status(401).json({ message: "Invalid username or password" });
    }
    const token = adminSecurity.issueSession(admin);
    const options = adminSecurity.cookieOptions();
    res.cookie(adminSecurity.COOKIE_NAME, token, { ...options, maxAge: adminSecurity.SESSION_SECONDS * 1000 });
    req.admin = { id: String(admin.id), username: admin.username, role: admin.role };
    return res.json({ success: true, admin: req.admin });
  } catch (error) {
    req.auditReason = "login_unavailable";
    console.error("Admin login error:", error.code || error.name);
    return res.status(503).json({ message: "Admin login unavailable. Check server authentication configuration or try again." });
  }
});
app.get("/api/admin/me", requireAdmin, (req, res) => {
  res.json({ success: true, admin: req.admin });
});
app.post("/api/admin/logout", adminSecurity.requireTrustedOrigin, async (req, res) => {
  res.set("Cache-Control", "no-store");
  try {
    const decoded = adminSecurity.verifySession(adminSecurity.readCookie(req));
    if (decoded) {
      if (!adminSecurity.revokeSession(decoded)) {
        req.auditReason = "revocation_unavailable";
        return res.status(503).json({ message: "Unable to revoke the session. Please retry." });
      }
      try { req.admin = await currentAdmin(decoded); } catch { /* cookie and replay revocation still apply */ }
    }
    res.clearCookie(adminSecurity.COOKIE_NAME, adminSecurity.cookieOptions());
    return res.json({ success: true, message: "Admin logged out" });
  } catch (error) {
    console.error("Admin logout error:", error.code || error.name);
    return res.status(503).json({ message: "Unable to log out. Check server configuration and retry." });
  }
});

// ================= MASTER ADMIN: ADMINISTRATOR MANAGEMENT =================
const ADMIN_PERMISSION_ACTIONS = adminSecurity.ACTIONS.map(action => "can_" + action);
const normalizePermissionRows = adminSecurity.normalizePermissionRows;
const expectedObject = value => !!value && typeof value === "object" && !Array.isArray(value);
const knownFields = (value, fields) => expectedObject(value) && Object.keys(value).every(key => fields.includes(key));

async function currentPermissionRows(connection, adminId) {
  const [rows] = await connection.query(
    `SELECT m.module_key, p.can_view, p.can_create, p.can_edit, p.can_delete
     FROM admin_permissions p INNER JOIN admin_modules m ON m.id = p.module_id WHERE p.admin_id = ? AND m.is_active = 1 ORDER BY m.id`, [adminId]
  );
  return Object.entries(adminSecurity.permissionMap(rows)).map(([key, actions]) => ({
    module_key: key, ...Object.fromEntries(adminSecurity.ACTIONS.map(action => ["can_" + action, actions[action]]))
  }));
}
async function saveAdminPermissions(connection, adminId, input) {
  const rows = normalizePermissionRows(input);
  if (!rows) throw Object.assign(new Error("Invalid, duplicate or master-only module permissions."), { status: 400 });
  const [modules] = await connection.query("SELECT id, module_key FROM admin_modules WHERE is_active = 1 AND module_key <> 'admin_management'");
  const moduleIds = new Map(modules.map(module => [module.module_key, module.id]));
  for (const row of rows) {
    if (!moduleIds.has(row.module_key)) throw Object.assign(new Error("Unknown or inactive module permission."), { status: 400 });
  }
  await connection.query("DELETE FROM admin_permissions WHERE admin_id = ?", [adminId]);
  for (const row of rows) {
    if (!ADMIN_PERMISSION_ACTIONS.some(action => row[action])) continue;
    await connection.query(
      `INSERT INTO admin_permissions (admin_id, module_id, can_view, can_create, can_edit, can_delete)
       VALUES (?, ?, ?, ?, ?, ?)`, [adminId, moduleIds.get(row.module_key), ...ADMIN_PERMISSION_ACTIONS.map(action => row[action] ? 1 : 0)]
    );
  }
  return rows.filter(row => ADMIN_PERMISSION_ACTIONS.some(action => row[action]));
}
function accountSnapshot(account, permissions) {
  return { id: String(account.id), username: account.username, role: account.role,
    is_active: Number(account.is_active) === 1, permissions };
}
async function writeAdminManagementAudit(connection, req, action, target, oldValues, newValues) {
  // Critical privilege changes are atomic with their audit event. If the log
  // cannot be written, the account/permission change is rolled back.
  await connection.query(
    `INSERT INTO audit_logs
     (module, entity_type, entity_id, entity_label, action, actor_type, actor_id, actor_name,
      description, old_values, new_values, metadata, ip_address, request_id)
     VALUES ('admin_management','admin',?,?,?,'admin',?,?,?,?,?,?,?,?)`,
    [String(target.id), target.username, action, String(req.admin.id), req.admin.username,
      `Admin ${action} account #${target.id}`, oldValues == null ? null : JSON.stringify(oldValues),
      newValues == null ? null : JSON.stringify(newValues),
      JSON.stringify({ method: req.method, outcome: "success", source: "admin_management" }),
      adminSecurity.clientIp(req), req.auditRequestId || null]
  );
}
app.get("/api/admin/modules", requireAdmin, requireMasterAdmin, async (req, res) => {
  try {
    const [modules] = await db.query("SELECT module_key, module_name FROM admin_modules WHERE is_active = 1 AND module_key <> 'admin_management' ORDER BY id");
    return res.json({ success: true, modules });
  } catch (error) {
    console.error("Load admin modules error:", error.code || error.name);
    return res.status(500).json({ message: "Unable to load admin modules" });
  }
});
app.get("/api/admin/admins", requireAdmin, requireMasterAdmin, async (req, res) => {
  try {
    const [admins] = await db.query("SELECT id, username, role, is_active, created_by, created_at, updated_at FROM admins ORDER BY id");
    const [permissions] = await db.query(
      `SELECT p.admin_id, m.module_key, p.can_view, p.can_create, p.can_edit, p.can_delete
       FROM admin_permissions p INNER JOIN admin_modules m ON m.id=p.module_id
       WHERE m.is_active = 1 AND m.module_key <> 'admin_management' ORDER BY m.id`);
    const groups = new Map();
    for (const row of permissions) {
      const key = String(row.admin_id);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(row);
    }
    return res.json({ success: true, admins: admins.map(admin => ({
      ...admin, id: String(admin.id), is_active: Number(admin.is_active) === 1,
      permissions: Object.entries(adminSecurity.permissionMap(groups.get(String(admin.id)) || [])).map(([key, actions]) => ({
        module_key: key, ...Object.fromEntries(adminSecurity.ACTIONS.map(action => ["can_" + action, actions[action]]))
      }))
    })) });
  } catch (error) {
    console.error("Load administrators error:", error.code || error.name);
    return res.status(500).json({ message: "Unable to load administrators" });
  }
});
app.post("/api/admin/admins", requireAdmin, requireMasterAdmin, async (req, res) => {
  const body = req.body || {};
  if (!knownFields(body, ["username","password","permissions"]) || !adminSecurity.validUsername(body.username) ||
      !adminSecurity.validPassword(body.password,true) || !normalizePermissionRows(body.permissions)) {
    return res.status(400).json({ message: "Use a valid username, a password of at least 12 characters and at most 72 UTF-8 bytes, and valid normal-admin permissions." });
  }
  let connection;
  try {
    const username = body.username.trim(), passwordHash = await bcrypt.hash(body.password,12);
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [result] = await connection.query(
      "INSERT INTO admins (username,password_hash,role,created_by,is_active) VALUES (?,?,'admin',?,1)",
      [username,passwordHash,req.admin.id]);
    const target = { id: String(result.insertId), username, role: "admin", is_active: 1 };
    const permissions = await saveAdminPermissions(connection,target.id,body.permissions);
    await writeAdminManagementAudit(connection,req,"created",target,null,{ ...accountSnapshot(target,permissions),password_changed:true });
    await connection.commit();
    req.auditExplicit = true;
    return res.status(201).json({ success:true, admin:{id:target.id,username,role:"admin",is_active:true},message:"Normal Admin created successfully." });
  } catch (error) {
    if (connection) await connection.rollback().catch(()=>{});
    if (error.code === "ER_DUP_ENTRY") return res.status(409).json({ message:"This username already exists." });
    console.error("Create administrator error:",error.code || error.name);
    return res.status(error.status === 400 ? 400 : 500).json({ message:error.status === 400 ? error.message : "Unable to create administrator. No unlogged changes were committed." });
  } finally { if (connection) connection.release(); }
});
async function updateAdministrator(req,res,deactivate = false) {
  const targetId = req.params.id, body = deactivate ? {is_active:false} : req.body || {};
  if (!adminSecurity.validId(targetId)) return res.status(400).json({ message:"Invalid admin ID" });
  if (String(targetId) === String(req.admin.id)) return res.status(400).json({ message:"You cannot modify your own administrator account here." });
  if (!knownFields(body,["username","password","permissions","is_active"]) || !Object.keys(body).length ||
    (body.username !== undefined && !adminSecurity.validUsername(body.username)) ||
    (body.password !== undefined && !adminSecurity.validPassword(body.password,true)) ||
    (body.permissions !== undefined && !normalizePermissionRows(body.permissions)) ||
    (body.is_active !== undefined && ![true,false,0,1].includes(body.is_active))) {
    return res.status(400).json({message:"Invalid admin update. Use a password of 12 characters or more (maximum 72 UTF-8 bytes) and valid permissions."});
  }
  let connection;
  try {
    const passwordHash = body.password !== undefined ? await bcrypt.hash(body.password,12) : null;
    connection = await db.getConnection(); await connection.beginTransaction();
    const [rows] = await connection.query("SELECT id,username,role,is_active FROM admins WHERE id=? FOR UPDATE",[targetId]);
    const target = rows[0];
    if (!target) { await connection.rollback(); return res.status(404).json({message:"Admin not found"}); }
    if (target.role !== "admin") { await connection.rollback(); return res.status(403).json({message:"Master Admin accounts cannot be changed through this screen."}); }
    const oldPermissions = await currentPermissionRows(connection,targetId);
    const previous = accountSnapshot(target,oldPermissions);
    const updates = [], values = [];
    if (body.username !== undefined && body.username.trim() !== target.username) {
      target.username = body.username.trim(); updates.push("username=?"); values.push(target.username);
    }
    if (passwordHash) { updates.push("password_hash=?"); values.push(passwordHash); }
    if (body.is_active !== undefined && Number(target.is_active) !== Number(Boolean(body.is_active))) {
      target.is_active = body.is_active ? 1 : 0; updates.push("is_active=?"); values.push(target.is_active);
    }
    if (updates.length) await connection.query(`UPDATE admins SET ${updates.join(",")}, updated_at=NOW() WHERE id=?`,[...values,targetId]);
    const nextPermissions = body.permissions !== undefined ? await saveAdminPermissions(connection,targetId,body.permissions) : oldPermissions;
    const action = Number(target.is_active) !== Number(previous.is_active) ? (target.is_active ? "activated" : "deactivated") : "updated";
    await writeAdminManagementAudit(connection,req,action,target,previous,{...accountSnapshot(target,nextPermissions),password_changed:!!passwordHash});
    await connection.commit(); req.auditExplicit = true;
    if (updates.length) adminSecurity.invalidateAdminSessions(targetId);
    return res.json({success:true,message:deactivate ? "Admin deactivated. Access is blocked immediately." : "Admin and permissions updated successfully."});
  } catch (error) {
    if (connection) await connection.rollback().catch(()=>{});
    if (error.code === "ER_DUP_ENTRY") return res.status(409).json({message:"This username already exists."});
    console.error("Update administrator error:",error.code || error.name);
    return res.status(error.status === 400 ? 400 : 500).json({message:error.status === 400 ? error.message : "Unable to update administrator. No unlogged changes were committed."});
  } finally { if(connection) connection.release(); }
}
app.patch("/api/admin/admins/:id",requireAdmin,requireMasterAdmin,(req,res)=>updateAdministrator(req,res));
app.delete("/api/admin/admins/:id",requireAdmin,requireMasterAdmin,(req,res)=>updateAdministrator(req,res,true));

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
app.get("/api/admin/audit-logs", requireAdmin, requirePermission("audit_logs", "view"), async (req,res) => {
  const q=req.query || {};
  const numberParam=(name,fallback,max)=>{
    const value=q[name] ?? String(fallback);
    return typeof value==="string"&&/^\d{1,7}$/.test(value)&&Number(value)>=1&&Number(value)<=max?Number(value):null;
  };
  const page=numberParam("page",1,100000),limit=numberParam("limit",25,100);
  if(!page||!limit||(page-1)*limit>1000000)return res.status(400).json({message:"Invalid audit page or limit. Narrow the date range."});
  const filter=(name,max)=>{
    const value=q[name]??"";
    if(typeof value!=="string"||value.length>max)throw Object.assign(new Error("Invalid audit filter."),{status:400});
    return value.trim();
  };
  try {
    const module=filter("module",60),action=filter("action",80),actor=filter("actor_type",20).toLowerCase(),
      from=filter("from",10),to=filter("to",10),search=filter("search",150),
      entity=filter("entity_type",80),entityId=filter("entity_id",100),requestId=filter("request_id",100),
      event=filter("event_type",20)||"all",outcome=filter("outcome",20)||"all";
    const validDate=value=>{
      if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<"1000-01-01")return false;
      const date=new Date(value+"T00:00:00Z");
      return !Number.isNaN(date.getTime())&&date.toISOString().slice(0,10)===value;
    };
    if((from&&!validDate(from))||(to&&!validDate(to))||(from&&to&&from>to))
      return res.status(400).json({message:"Invalid IST date range."});
    if(!["","all","admin","customer","delivery","system"].includes(actor)||
       !["all","activity","access","security"].includes(event)||!["all","success","failed"].includes(outcome))
      return res.status(400).json({message:"Invalid audit event filter."});
    const where=[],values=[];
    for(const [column,value] of [["module",module],["action",action],["actor_type",actor],["entity_type",entity],["entity_id",entityId],["request_id",requestId]]) {
      if(value&&value!=="all"){where.push(column+" = ?");values.push(value);}
    }
    const getClause="(COALESCE(JSON_UNQUOTE(JSON_EXTRACT(metadata,'$.method')),'') IN ('GET','HEAD') OR action REGEXP 'view|read|access|download')";
    const failedClause="(COALESCE(JSON_UNQUOTE(JSON_EXTRACT(metadata,'$.outcome')),'') = 'failed' OR action REGEXP '^failed_|permission_denied|origin_denied')";
    if(event==="access")where.push(getClause);
    if(event==="activity")where.push("NOT "+getClause);
    if(event==="security")where.push("(module IN ('authentication','admin_management') OR "+failedClause+")");
    if(outcome==="failed")where.push(failedClause);
    if(outcome==="success")where.push("NOT "+failedClause);
    if(from){where.push("created_at >= ?");values.push(from+" 00:00:00");}
    if(to){where.push("created_at < DATE_ADD(?, INTERVAL 1 DAY)");values.push(to+" 00:00:00");}
    if(search){
      // Search only identifiers and event codes. Never probe historic free text,
      // raw snapshots or customer contact data through the search endpoint.
      const term="%"+search.replace(/[!%_]/g,ch=>"!"+ch)+"%";
      where.push("(entity_id LIKE ? ESCAPE '!' OR actor_id LIKE ? ESCAPE '!' OR (actor_type='admin' AND actor_name LIKE ? ESCAPE '!') OR module LIKE ? ESCAPE '!' OR action LIKE ? ESCAPE '!' OR request_id LIKE ? ESCAPE '!')");
      values.push(term,term,term,term,term,term);
    }
    const clause=where.length?"WHERE "+where.join(" AND "):"";
    const [[countRow]]=await db.query(`SELECT COUNT(*) AS total FROM audit_logs ${clause}`,values);
    const [logs]=await db.query(
      `SELECT id,module,entity_type,entity_id,entity_label,action,actor_type,actor_id,actor_name,old_values,new_values,metadata,ip_address,request_id,created_at
       FROM audit_logs ${clause} ORDER BY created_at DESC,id DESC LIMIT ? OFFSET ?`,[...values,limit,(page-1)*limit]);
    const [moduleRows]=await db.query("SELECT DISTINCT module FROM audit_logs WHERE module IS NOT NULL AND module <> '' ORDER BY module ASC");
    const [actionRows]=await db.query("SELECT DISTINCT action FROM audit_logs WHERE action IS NOT NULL AND action <> '' ORDER BY action ASC");
    const total=Number(countRow?.total||0),pages=Math.max(1,Math.ceil(total/limit));
    const safeFilter=value=>typeof value==="string"&&/^[a-zA-Z0-9_ -]{1,80}$/.test(value);
    return res.json({success:true,logs:logs.map(log=>sanitizeAuditLog(log,req.admin.role==="master")),
      total,page,limit,pages,modules:moduleRows.map(row=>row.module).filter(safeFilter),
      actions:actionRows.map(row=>row.action).filter(safeFilter),pagination:{page,limit,total,totalPages:pages}});
  }catch(error){
    console.error("Load audit logs error:",error.code||error.name);
    return res.status(error.status===400?400:500).json({message:error.status===400?error.message:"Unable to load audit logs."});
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

app.get("/api/test-db", requireAdmin, requireMasterAdmin, async (req, res) => {
  try {
    await db.query("SELECT 1 AS ok");
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

// ================= SPECIFICATION TEMPLATES =================

// Get all templates
app.get("/api/spec-templates", requireAdmin, requirePermission("products", "view"), async (req, res) => {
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
             refund_days, replacement_days,
             is_new_arrival, is_best_offer, payment_availability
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
             refund_days, replacement_days, is_published,
             is_new_arrival, is_best_offer, payment_availability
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
              refund_days, replacement_days,
              is_new_arrival, is_best_offer, payment_availability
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

function normalizeProductOptions(body, isUpdate = false) {
  function parseFlag(value) {
    if (value === undefined) return isUpdate ? null : 0;

    const normalized = String(value).trim().toLowerCase();
    if (["1", "true", "on"].includes(normalized)) return 1;
    if (["0", "false", "off"].includes(normalized)) return 0;
    return undefined;
  }

  const newArrival = parseFlag(body.is_new_arrival);
  const bestOffer = parseFlag(body.is_best_offer);

  const paymentAvailability = body.payment_availability === undefined
    ? (isUpdate ? null : "both")
    : String(body.payment_availability).trim().toLowerCase();

  if (
    newArrival === undefined ||
    bestOffer === undefined ||
    (paymentAvailability !== null &&
      !["cod", "online", "both"].includes(paymentAvailability))
  ) {
    return null;
  }

  return { newArrival, bestOffer, paymentAvailability };
}

// Add product
app.post("/api/products", requireAdmin, requirePermission("products", "create"), upload.array("images", 4), async (req, res) => {
  try {
    const {
      name, description, price, category, brand, model, sku,
      mrp, stock_quantity, warranty, delivery_charge, hsn_code, gst_rate, price_includes_gst,
      refund_enabled, replacement_enabled, refund_days, replacement_days
    } = req.body;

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

    const productOptions = normalizeProductOptions(req.body);

    if (!productOptions) {
      return res.status(400).json({
        message: "Invalid homepage or payment settings"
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
          refund_enabled, replacement_enabled, refund_days, replacement_days,
          is_new_arrival, is_best_offer, payment_availability, is_published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`,
        [
          name.trim(), description || "", Number(price),
          firstImage ? firstImage.buffer : null,
          firstImage ? firstImage.mimetype : null,
          category || null, brand || null, model || null, sku || null,
          hsnCodeValue, gstRateValue, priceIncludesGstValue,
          mrpValue, stockValue, deliveryChargeValue, warranty || null,
          JSON.stringify({ sections }), refundEnabledValue, replacementEnabledValue,
          refundDaysValue, replacementDaysValue,
          productOptions.newArrival, productOptions.bestOffer,
          productOptions.paymentAvailability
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
      refund_enabled, replacement_enabled, refund_days, replacement_days
    } = req.body;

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

    const productOptions = normalizeProductOptions(req.body, true);

    if (!productOptions) {
      return res.status(400).json({
        message: "Invalid homepage or payment settings"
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
      productOptions.newArrival,
      productOptions.bestOffer,
      productOptions.paymentAvailability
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
      is_new_arrival = COALESCE(?, is_new_arrival),
      is_best_offer = COALESCE(?, is_best_offer),
      payment_availability = COALESCE(?, payment_availability)`;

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
  console.error("Application error:", err.code || err.name || "Error", req.auditRequestId || "");

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = Number.isInteger(err.status) && err.status >= 400 && err.status <= 599 ? err.status : 500;
  const message = statusCode >= 500 ? "Request failed" :
    err.message === "Request origin is not allowed" ? err.message :
    statusCode === 413 ? "Request is too large" : "Invalid request";

  return res.status(statusCode).json({ message });
});

// ================= START SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Application running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});