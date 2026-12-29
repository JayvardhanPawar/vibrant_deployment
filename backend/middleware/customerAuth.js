const jwt = require("jsonwebtoken");
const db = require("../db");

// Used by both customer account routes and customer order routes.
async function requireCustomer(req, res, next) {
  const authorization = req.headers.authorization;
  const token = typeof authorization === "string"
    ? /^Bearer\s+(\S+)$/i.exec(authorization)?.[1]
    : null;

  if (!token) {
    return res.status(401).json({
      message: "Please log in to continue",
      code: "CUSTOMER_AUTH_REQUIRED"
    });
  }

  if (!process.env.CUSTOMER_JWT_SECRET) {
    return res.status(503).json({ message: "Customer authentication is unavailable" });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.CUSTOMER_JWT_SECRET, {
      algorithms: ["HS256"]
    });
  } catch {
    return res.status(401).json({
      message: "Your session has expired or is invalid. Please log in again.",
      code: "CUSTOMER_SESSION_INVALID"
    });
  }

  if (decoded.type !== "customer" ||
      !Number.isSafeInteger(decoded.id) || decoded.id <= 0) {
    return res.status(401).json({
      message: "Invalid customer session",
      code: "CUSTOMER_SESSION_INVALID"
    });
  }

  try {
    const [rows] = await db.query(
      "SELECT id, full_name, is_active FROM customers WHERE id = ? LIMIT 1",
      [decoded.id]
    );

    if (!rows.length || Number(rows[0].is_active) !== 1) {
      return res.status(401).json({
        message: "Your customer account is unavailable. Please contact support.",
        code: "CUSTOMER_ACCOUNT_INACTIVE"
      });
    }

    req.customerId = decoded.id;
    req.customer = { id: decoded.id, full_name: rows[0].full_name };
    return next();
  } catch (error) {
    console.error("Customer authentication failed:", error.message);
    return res.status(503).json({
      message: "Unable to verify your session right now. Please try again."
    });
  }
}

module.exports = { requireCustomer };