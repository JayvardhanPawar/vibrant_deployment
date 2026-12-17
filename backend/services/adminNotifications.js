// Persist one notification per admin. Call inside the business transaction.
// The unique dedupe key prevents repeat alerts when an operation is retried.
async function createAdminNotification(connection, notification) {
  const { eventType, title, message, referenceType, referenceId, dedupeKey } = notification;
  if (!eventType || !title || !message || !referenceType || !referenceId || !dedupeKey) {
    throw new Error("Incomplete admin notification payload");
  }
  const [admins] = await connection.query("SELECT id FROM admins");
  for (const admin of admins) {
    await connection.query(
      `INSERT IGNORE INTO admin_notifications
        (admin_id, event_type, title, message, reference_type, reference_id, dedupe_key)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [admin.id, eventType, title, message, referenceType, referenceId, dedupeKey]
    );
  }
}
module.exports = { createAdminNotification };