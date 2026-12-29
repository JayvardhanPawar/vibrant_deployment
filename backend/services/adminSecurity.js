const crypto = require("node:crypto");
const jwt = require("jsonwebtoken");

const ISSUER = "vib-ecom";
const AUDIENCE = "vib-admin";
const SESSION_SECONDS = 8 * 60 * 60;
const COOKIE_NAME = "admin_session";
const ACTIONS = Object.freeze(["view", "create", "edit", "delete"]);
const ROLES = new Set(["master", "admin"]);
const USERNAME = /^[a-zA-Z0-9._@-]{3,80}$/;

function sessionSecret() {
  const value = process.env.ADMIN_JWT_SECRET || process.env.JWT_SECRET || "";
  if (Buffer.byteLength(value, "utf8") < 32) {
    throw new Error("Configure a random ADMIN_JWT_SECRET of at least 32 bytes.");
  }
  return value;
}
function validId(value) {
  return /^\d{1,20}$/.test(String(value ?? "")) && BigInt(value) > 0n && BigInt(value) <= 18446744073709551615n;
}
function validUsername(value) { return typeof value === "string" && USERNAME.test(value.trim()); }
function validPassword(value, creating = false) {
  return typeof value === "string" && value.length >= (creating ? 12 : 1) &&
    Buffer.byteLength(value, "utf8") <= 72;
}
function cookieOptions() {
  const secure = process.env.NODE_ENV === "production" || process.env.COOKIE_SECURE === "true";
  const configured = String(process.env.COOKIE_SAME_SITE || "lax").toLowerCase();
  const sameSite = ["lax", "strict", "none"].includes(configured) ? configured : "lax";
  if (sameSite === "none" && !secure) throw new Error("SameSite=None requires a Secure admin cookie.");
  return { httpOnly: true, secure, sameSite, path: "/" };
}
function readCookie(req) {
  const matches = String(req.headers?.cookie || "").split(";").map(x => x.trim())
    .filter(x => x.startsWith(COOKIE_NAME + "="));
  if (matches.length !== 1) return null;
  try {
    const token = decodeURIComponent(matches[0].slice(COOKIE_NAME.length + 1));
    return token && token.length <= 4096 ? token : null;
  } catch { return null; }
}
function activeAdmin(admin) {
  return !!admin && Number(admin.is_active) === 1 && ROLES.has(admin.role) && validId(admin.id) &&
    typeof admin.password_hash === "string" && admin.password_hash.length > 0;
}
function fingerprint(admin, secret) {
  return crypto.createHmac("sha256", secret)
    .update(JSON.stringify(["admin-session-v1", String(admin.id), admin.username, admin.role,
      admin.password_hash, admin.session_updated_at ?? null]))
    .digest("hex");
}
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
// Stateless signed cookies plus process-local replay revocation. Password,
// username/account updates are checked against the live database every request.
const revoked = new Map();
const accountCutoffs = new Map();
function pruneRevoked(now = Math.floor(Date.now() / 1000)) {
  for (const [id, expiry] of revoked) if (expiry <= now) revoked.delete(id);
  for (const [id, cutoff] of accountCutoffs) if (cutoff + SESSION_SECONDS * 1000 <= now * 1000) accountCutoffs.delete(id);
}
function issueSession(admin) {
  if (!activeAdmin(admin)) throw new Error("Cannot issue an inactive or invalid admin session");
  const secret = sessionSecret();
  const issuedMs = Date.now();
  return jwt.sign({ type: "admin", sv: fingerprint(admin, secret), issued_ms: issuedMs, iat: Math.floor(issuedMs/1000) }, secret, {
    algorithm: "HS256", issuer: ISSUER, audience: AUDIENCE, subject: String(admin.id),
    jwtid: crypto.randomUUID(), expiresIn: SESSION_SECONDS
  });
}
function verifySession(token) {
  if (!token) return null;
  const secret = sessionSecret(); // config failures propagate, invalid tokens do not
  try {
    const decoded = jwt.verify(token, secret, { algorithms: ["HS256"], issuer: ISSUER, audience: AUDIENCE });
    if (decoded.type !== "admin" || !validId(decoded.sub) || typeof decoded.jti !== "string" ||
        !/^[a-f0-9-]{36}$/i.test(decoded.jti) || !/^[a-f0-9]{64}$/.test(decoded.sv || "") ||
        !Number.isInteger(decoded.exp) || !Number.isInteger(decoded.iat) || !Number.isSafeInteger(decoded.issued_ms) ||
        Math.floor(decoded.issued_ms/1000) !== decoded.iat || decoded.issued_ms > Date.now()+1000 ||
        decoded.exp - decoded.iat > SESSION_SECONDS || decoded.exp <= decoded.iat) return null;
    pruneRevoked();
    return revoked.has(decoded.jti) || decoded.issued_ms <= (accountCutoffs.get(decoded.sub) || 0) ? null : decoded;
  } catch { return null; }
}
function sessionMatches(decoded, admin) {
  return !!decoded && activeAdmin(admin) && String(admin.id) === decoded.sub &&
    safeEqual(decoded.sv, fingerprint(admin, sessionSecret()));
}
function revokeSession(decoded) {
  if (decoded?.jti && Number.isInteger(decoded.exp)) {
    pruneRevoked();
    // Do not evict an unexpired revocation. If the store is full, report it.
    if (revoked.size >= 50000 && !revoked.has(decoded.jti)) return false;
    revoked.set(decoded.jti, decoded.exp);
  }
  return true;
}
function invalidateAdminSessions(adminId) {
  pruneRevoked();
  accountCutoffs.set(String(adminId),Date.now());
}
function permissionMap(rows) {
  const permissions = Object.create(null), seen = new Set();
  for (const row of rows) {
    if (!/^[a-z][a-z0-9_]{0,59}$/.test(String(row.module_key || "")) ||
        ["constructor", "prototype", "__proto__", "admin_management"].includes(row.module_key)) continue;
    if(seen.has(row.module_key)){delete permissions[row.module_key];continue;}
    seen.add(row.module_key);
    // An edit/create/delete grant implies view. The master-only module cannot
    // be assigned to a normal admin, even if legacy rows contain it.
    const current = { view: Number(row.can_view) === 1, create: Number(row.can_create) === 1,
      edit: Number(row.can_edit) === 1, delete: Number(row.can_delete) === 1 };
    current.view ||= current.create || current.edit || current.delete;
    permissions[row.module_key] = current;
  }
  return permissions;
}
function can(admin, module, action = "view") {
  if (!admin || !ROLES.has(admin.role) || !ACTIONS.includes(action)) return false;
  if (admin.role === "master") return true;
  if (module === "admin_management") return false;
  return Object.hasOwn(admin.permissions || {}, module) && admin.permissions[module]?.[action] === true;
}
function normalizePermissionRows(input) {
  if (!Array.isArray(input) || input.length > 100) return null;
  const seen = new Set(), result = [];
  for (const item of input) {
    if (!item || typeof item !== "object" || Array.isArray(item) ||
        typeof item.module_key !== "string" || !/^[a-z][a-z0-9_]{0,59}$/.test(item.module_key) ||
        ["admin_management", "constructor", "prototype", "__proto__"].includes(item.module_key)) return null;
    if (seen.has(item.module_key)) return null;
    seen.add(item.module_key);
    const row = { module_key: item.module_key };
    for (const action of ACTIONS) {
      const field = "can_" + action;
      if (![true, false, 0, 1, undefined].includes(item[field])) return null;
      row[field] = item[field] === true || item[field] === 1;
    }
    row.can_view ||= row.can_create || row.can_edit || row.can_delete;
    result.push(row);
  }
  return result;
}
function canonicalOrigin(value) {
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return null;
    return url.origin;
  } catch { return null; }
}
function allowedOrigins() {
  const values = [...String(process.env.CORS_ORIGIN || "http://localhost:5173,http://127.0.0.1:5173").split(","), process.env.APP_URL || ""];
  return [...new Set(values.map(v => canonicalOrigin(v.trim())).filter(Boolean))];
}
function trustedOrigin(req) {
  const origin = req.headers?.origin;
  const referer = req.headers?.referer;
  // A browser Origin must be an origin, not an arbitrary URL or a null origin.
  if (origin !== undefined) {
    const normalized = canonicalOrigin(origin);
    return !!normalized && origin === normalized && allowedOrigins().includes(normalized);
  }
  const normalized = canonicalOrigin(referer);
  return !!normalized && allowedOrigins().includes(normalized);
}
function requireTrustedOrigin(req, res, next) {
  if (["GET", "HEAD", "OPTIONS"].includes(String(req.method).toUpperCase()) || trustedOrigin(req)) return next();
  req.auditReason = "origin_denied";
  return res.status(403).json({ message: "Admin request origin is not allowed. Open the configured website and try again.", code: "ADMIN_ORIGIN_DENIED" });
}
function clientIp(req) {
  // Express req.ip respects explicitly configured trust proxy, not arbitrary XFF.
  return String(req.ip || req.socket?.remoteAddress || "unknown").slice(0, 45);
}
function createLimiter({ windowMs = 15 * 60 * 1000, maxKeys = 20000 } = {}) {
  const entries = new Map();
  let lastPrune = 0;
  function prune(now) {
    if (now - lastPrune < 60000 && entries.size < maxKeys) return;
    for (const [key, item] of entries) if (item.until <= now) entries.delete(key);
    lastPrune = now;
  }
  return {
    consume(rules, now = Date.now()) {
      prune(now);
      let retry = 0;
      for (const { key, limit } of rules) {
        const item = entries.get(key);
        if (item && item.until > now && item.count >= limit) retry = Math.max(retry, item.until - now);
      }
      if (retry) return { allowed: false, retryAfter: Math.max(1, Math.ceil(retry / 1000)) };
      if (entries.size + rules.filter(({key}) => !entries.has(key)).length > maxKeys) return { allowed: false, retryAfter: Math.ceil(windowMs / 1000) };
      for (const {key} of rules) {
        const item = entries.get(key);
        if (!item || item.until <= now) entries.set(key, { count: 1, until: now + windowMs });
        else item.count++;
      }
      return { allowed: true };
    },
    clear(key) { entries.delete(key); }
  };
}
const loginLimiter = createLimiter();
function loginAttempt(req, username) {
  const ip = clientIp(req);
  const normalized = validUsername(username) ? username.trim().toLowerCase() : "<invalid>";
  const account = crypto.createHash("sha256").update(normalized).digest("hex");
  return loginLimiter.consume([{ key: "ip:" + ip, limit: 30 }, { key: "pair:" + ip + ":" + account, limit: 5 },
    { key: "account:" + account, limit: 20 }]);
}

module.exports = { COOKIE_NAME, SESSION_SECONDS, ACTIONS, sessionSecret, validId, validUsername, validPassword,
  cookieOptions, readCookie, activeAdmin, issueSession, verifySession, sessionMatches, revokeSession, invalidateAdminSessions,
  permissionMap, can, normalizePermissionRows, allowedOrigins, canonicalOrigin, trustedOrigin,
  requireTrustedOrigin, clientIp, createLimiter, loginAttempt };
