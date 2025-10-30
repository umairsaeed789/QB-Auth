import nodemailer from "nodemailer";

/**
 * Sends an email with OTP based on the email type
 * @param {string} to - Recipient email address
 * @param {string} type - Type of email ("signUp", "reset", "resend")
 * @param {string} firstName - User’s first name
 * @param {string} otp - OTP code
 * @returns {Promise<object>} - Nodemailer response
 */
async function sendEmail(to, type, firstName, otp) {
  try {
    const templates = {
      signUp: {
        subject: "Verify Your Email - QB Auth",
        message: "Welcome to QB Auth! Please verify your email address to complete your signup.",
      },
      reset: {
        subject: "Reset Your Password - QB Auth",
        message: "We received a request to reset your password. Use the code below to proceed.",
      },
      resend: {
        subject: "Your OTP Code (Resent) - QB Auth",
        message: "Here’s your new OTP code. Use it to verify your account.",
      },
      default: {
        subject: "Your OTP Code - QB Auth",
        message: "Here’s your OTP code.",
      },
    };

    const template = templates[type] || templates.default;

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>Hi ${firstName},</h2>
        <p>${template.message}</p>
        <p>Your verification code is:</p>
        <h1 style="color:#007bff; letter-spacing:2px;">${otp}</h1>
        <p style="margin-top:15px;">This code will expire in 1 minute.</p>
        <hr style="margin-top:20px;">
        <p style="font-size:12px; color:#666;">If you didn’t request this, please ignore this email.</p>
      </div>
    `;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"QB Auth" <${process.env.EMAIL_USER}>`,
      to,
      subject: template.subject,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.response);

    return info;
  } catch (error) {
    console.error("❌ Error sending email:", error.message);
    throw new Error("Email sending failed");
  }
}

export default sendEmail;
