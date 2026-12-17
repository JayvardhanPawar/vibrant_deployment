
const nodemailer = require("nodemailer");

const smtpPort = Number(process.env.SMTP_PORT || 587);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: smtpPort,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS?.replace(/\s+/g, "")
  },
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000
});

async function verifySmtpConnection() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error("SMTP credentials are missing from .env");
  }

  return transporter.verify();
}

async function sendEmail({ to, subject, text, html }) {
  if (!to || !subject || (!text && !html)) {
    throw new Error("Recipient, subject and email content are required");
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error("SMTP credentials are not configured");
  }

  const testMode = process.env.EMAIL_TEST_MODE === "true";
  const testRecipient = process.env.EMAIL_TEST_TO?.trim();

  if (testMode && !testRecipient) {
    throw new Error("EMAIL_TEST_TO is required when email test mode is enabled");
  }

  const recipient = testMode ? testRecipient : to;

  const fromEmail =
    process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER;

  const fromName =
    process.env.SMTP_FROM_NAME || "Ecommerce Support";

  try {
    const info = await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: recipient,
      subject,
      text,
      html
    });

    console.log(
      `Email sent successfully to ${recipient}:`,
      info.messageId
    );

    return {
      success: true,
      messageId: info.messageId
    };
  } catch (error) {
    console.error("Email sending failed:", error.message);
    throw error;
  }
}

module.exports = {
  sendEmail,
  verifySmtpConnection
};
