
require("dotenv").config();

const {
  verifySmtpConnection,
  sendEmail
} = require("./services/emailService");

async function testSMTP() {
  try {
    console.log("Checking Gmail SMTP connection...");

    await verifySmtpConnection();

    console.log("SMTP connection successful!");

    const result = await sendEmail({
      to: process.env.SMTP_USER,
      subject: "Ecommerce SMTP Test",
      text: "Your Gmail SMTP integration is working successfully.",
      html: `
        <h2>SMTP Test Successful</h2>
        <p>Your ecommerce website can now send emails.</p>
      `
    });

    console.log("Test email sent:", result.messageId);

  } catch (error) {
    console.error("SMTP test failed:", error.message);
    process.exitCode = 1;
  }
}

testSMTP();
