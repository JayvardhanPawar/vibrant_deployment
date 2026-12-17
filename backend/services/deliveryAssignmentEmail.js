const { sendEmail } = require("./emailService");

function escapeHtml(value) {
  return String(value ?? "—").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

async function sendDeliveryAssignmentEmail({
  staff,
  assignmentType,
  reference,
  customerName,
  customerMobile,
  address,
  amount,
  paymentMethod,
  note
}) {
  if (!staff?.email) {
    console.warn(`Delivery assignment email skipped: ${staff?.full_name || "staff member"} has no email address.`);
    return { success: false, skipped: true, reason: "missing_staff_email" };
  }

  const subject = `New ${assignmentType} assigned – ${reference}`;
  const dashboardUrl = `${(process.env.FRONTEND_URL || process.env.APP_URL || "http://localhost:5173").replace(/\/$/, "")}/delivery/login`;
  const details = [
    ["Task", assignmentType],
    ["Reference", reference],
    ["Customer", customerName || "Not provided"],
    ["Customer phone", customerMobile || "Not provided"],
    ["Delivery address", address || "Please check the delivery dashboard"],
    ...(amount != null ? [["Order amount", `₹${amount}`]] : []),
    ...(paymentMethod ? [["Payment method", paymentMethod.toUpperCase()]] : []),
    ...(note ? [["Instructions", note]] : [])
  ];

  const text = [
    `Hello ${staff.full_name || "Delivery Partner"},`,
    "",
    "A new delivery task has been assigned to you.",
    ...details.map(([label, value]) => `${label}: ${value}`),
    "",
    `Please log in to your delivery dashboard: ${dashboardUrl}`,
    "",
    "Regards,",
    process.env.SMTP_FROM_NAME || "Vibrant Infotech"
  ].join("\n");

  const htmlRows = details.map(([label, value]) => `
    <tr>
      <td style="padding:10px 12px;border-bottom:1px solid #eee;color:#666;width:38%;vertical-align:top;">${escapeHtml(label)}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #eee;color:#222;font-weight:600;">${escapeHtml(value)}</td>
    </tr>`).join("");

  const html = `
    <div style="margin:0;padding:28px 12px;background:#f5f6f8;font-family:Arial,sans-serif;color:#222;">
      <div style="max-width:620px;margin:0 auto;background:#fff;border:1px solid #e8e8e8;border-radius:12px;overflow:hidden;">
        <div style="padding:22px 26px;background:#b3121f;color:#fff;">
          <h2 style="margin:0;font-size:21px;">New delivery task assigned</h2>
          <p style="margin:7px 0 0;color:#ffe6e8;">Vibrant Infotech</p>
        </div>
        <div style="padding:24px 26px;">
          <p>Hello <strong>${escapeHtml(staff.full_name || "Delivery Partner")}</strong>,</p>
          <p>A new task has been assigned to you. Please review the details below.</p>
          <table role="presentation" style="width:100%;border-collapse:collapse;margin:18px 0;">${htmlRows}</table>
          <p style="margin:22px 0;">
            <a href="${escapeHtml(dashboardUrl)}" style="display:inline-block;padding:12px 20px;background:#b3121f;color:#fff;text-decoration:none;border-radius:7px;font-weight:700;">Open Delivery Dashboard</a>
          </p>
          <p style="font-size:12px;color:#777;">Please do not reply to this automated email.</p>
        </div>
      </div>
    </div>`;

  return sendEmail({ to: staff.email, subject, text, html });
}

module.exports = { sendDeliveryAssignmentEmail };