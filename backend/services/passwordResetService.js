
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const db = require("../db");
const { sendEmail } = require("./emailService");

const TOKEN_TTL_MINUTES = 30;

const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

function getFrontendUrl() {
  const value = process.env.FRONTEND_URL || process.env.APP_URL;
  if (!value) throw new Error("FRONTEND_URL is not configured");
  return value.replace(/\/$/, "");
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[char]);
}

async function requestPasswordReset({ accountType, email }) {
  if (!["customer", "delivery"].includes(accountType)) {
    throw new Error("Invalid account type");
  }

  const normalizedEmail = String(email || "").trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
      normalizedEmail.length > 255) return;

  const table = accountType === "customer"
    ? "customers"
    : "delivery_staff";

  const [users] = await db.query(
    `SELECT id, full_name, email FROM ${table}
     WHERE LOWER(email) = ? AND is_active = 1
       AND email IS NOT NULL LIMIT 1`,
    [normalizedEmail]
  );

  if (!users.length) return;

  const user = users[0];
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);

  const expiresAt = new Date(
    Date.now() + TOKEN_TTL_MINUTES * 60 * 1000
  );

  // Invalidate previous reset links.
  await db.query(
    `UPDATE password_reset_tokens
     SET used_at = NOW()
     WHERE account_type = ? AND account_id = ?
       AND used_at IS NULL`,
    [accountType, user.id]
  );

  await db.query(
    `INSERT INTO password_reset_tokens
     (account_type, account_id, token_hash, expires_at)
     VALUES (?, ?, ?, ?)`,
    [accountType, user.id, tokenHash, expiresAt]
  );

  const path = accountType === "customer"
    ? "/reset-password"
    : "/delivery/reset-password";

  const link = `${getFrontendUrl()}${path}?token=${encodeURIComponent(rawToken)}`;

  const name = escapeHtml(user.full_name || "there");

  try {
    await sendEmail({
      to: user.email,
      subject: "Reset your password",

      text: `Hello ${user.full_name || "there"},

Use this link to reset your password.
It expires in 30 minutes and can only be used once:

${link}

If you did not request this, ignore this email.`,

      html: `
        <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#222">
          <h2>Password reset</h2>
          <p>Hello ${name},</p>
          <p>We received a request to reset your password.</p>
          <p>
            <a href="${link}"
               style="display:inline-block;padding:12px 20px;
               background:#b91c1c;color:#fff;text-decoration:none;
               border-radius:6px">
              Reset password
            </a>
          </p>
          <p>This link expires in 30 minutes and works only once.</p>
          <p>If you did not request this, ignore this email.</p>
        </div>`
    });
  } catch (error) {
    await db.query(
      `UPDATE password_reset_tokens SET used_at = NOW()
       WHERE account_type = ? AND account_id = ?
       AND token_hash = ? AND used_at IS NULL`,
      [accountType, user.id, tokenHash]
    );
    throw error;
  }
}

async function resetPassword({ accountType, token, password }) {
  if (!["customer", "delivery"].includes(accountType)) {
    return { ok: false, message: "Invalid reset request." };
  }

  if (typeof token !== "string" ||
      !/^[a-f0-9]{64}$/i.test(token)) {
    return {
      ok: false,
      message: "This reset link is invalid or has expired."
    };
  }

  if (typeof password !== "string" ||
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72) {
    return {
      ok: false,
      message: "Password must be at least 8 characters and no more than 72 bytes."
    };
  }

  const table = accountType === "customer"
    ? "customers"
    : "delivery_staff";

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [tokens] = await connection.query(
      `SELECT id, account_id FROM password_reset_tokens
       WHERE account_type = ?
       AND token_hash = ?
       AND used_at IS NULL
       AND expires_at > NOW()
       LIMIT 1 FOR UPDATE`,
      [accountType, hashToken(token)]
    );

    if (!tokens.length) {
      await connection.rollback();
      return {
        ok: false,
        message: "This reset link is invalid, expired or already used. Request a new one."
      };
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const [updated] = await connection.query(
      `UPDATE ${table}
       SET password_hash = ?
       WHERE id = ? AND is_active = 1`,
      [passwordHash, tokens[0].account_id]
    );

    if (!updated.affectedRows) {
      await connection.rollback();
      return {
        ok: false,
        message: "This account is unavailable. Contact support."
      };
    }

    // Consume all outstanding reset links for this account.
    await connection.query(
      `UPDATE password_reset_tokens
       SET used_at = NOW()
       WHERE account_type = ?
       AND account_id = ?
       AND used_at IS NULL`,
      [accountType, tokens[0].account_id]
    );

    await connection.commit();
    return { ok: true };

  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

module.exports = {
  requestPasswordReset,
  resetPassword
};
