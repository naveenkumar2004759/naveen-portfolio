import nodemailer from "nodemailer";
import { getDatabase } from "@/lib/mongodb";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method not allowed." });
  }

  const name = cleanText(req.body?.name, 100);
  const email = cleanText(req.body?.email, 150);
  const mobile = cleanText(req.body?.mobile, 30);
  const topic = cleanText(req.body?.topic, 60) || "General Inquiry";
  const message = cleanText(req.body?.message, 500);

  if (!name || !email || !mobile || !message) {
    return res.status(400).json({ error: "Please fill in all required fields." });
  }

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  let savedToDb = false;

  // 1. Save inquiry to MongoDB Atlas
  try {
    const db = await getDatabase();
    await db.collection("contacts").insertOne({
      name,
      email,
      mobile,
      topic,
      message,
      createdAt: new Date(),
    });
    savedToDb = true;
  } catch (err) {
    console.error("MongoDB save error:", err.message);
    return res.status(500).json({
      error: "Could not save your message right now. Please try again later.",
    });
  }

  // 2. Send notification email via Nodemailer
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  const adminEmail = process.env.ADMIN_EMAIL || emailUser;

  if (!emailUser || !emailPass || !adminEmail) {
    console.error("Missing EMAIL_USER / EMAIL_PASS / ADMIN_EMAIL configuration.");
    return res.status(500).json({
      error: "Message was saved, but email notification is not configured.",
      savedToDb,
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMobile = escapeHtml(mobile);
    const safeTopic = escapeHtml(topic);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

    await transporter.sendMail({
      from: `"Portfolio Contact" <${emailUser}>`,
      to: adminEmail,
      replyTo: email,
      subject: `[Portfolio] ${topic} — ${name}`,
      text: [
        `New portfolio inquiry`,
        `Topic: ${topic}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Mobile: ${mobile}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #FFFBF5; border: 1px solid #E6D0B5; border-radius: 16px; overflow: hidden;">
          <div style="background: #181410; color: #FFFBF5; padding: 20px 24px;">
            <p style="margin: 0; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #86C884;">New Portfolio Inquiry</p>
            <h2 style="margin: 6px 0 0; font-size: 22px;">${safeTopic}</h2>
          </div>
          <div style="padding: 24px; color: #181410; font-size: 15px; line-height: 1.6;">
            <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
            <p style="margin: 0 0 8px;"><strong>Email:</strong> ${safeEmail}</p>
            <p style="margin: 0 0 16px;"><strong>Mobile:</strong> ${safeMobile}</p>
            <div style="background: #FFF0DE; border-left: 3px solid #508D4E; padding: 14px 16px; border-radius: 8px;">
              ${safeMessage}
            </div>
            <p style="margin: 18px 0 0; font-size: 12px; color: #6D5F50;">Saved to MongoDB Atlas (contacts collection). Hit reply to respond directly to ${safeName}.</p>
          </div>
        </div>
      `,
    });

    return res.status(200).json({
      success: true,
      savedToDb,
      message: "Message sent successfully! I'll get back to you soon.",
    });
  } catch (err) {
    console.error("Email send error:", err.message);
    return res.status(500).json({
      error: "Message was saved, but failed to send email notification.",
      savedToDb,
    });
  }
}
