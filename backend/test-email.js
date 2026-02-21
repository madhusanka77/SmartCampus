require('dotenv').config();
const nodemailer = require('nodemailer');

async function main() {
  console.log("--- 1. Checking Credentials ---");
  console.log("Email User:", process.env.EMAIL_USER ? process.env.EMAIL_USER : "❌ MISSING (හිස්)");
  console.log("Email Pass:", process.env.EMAIL_PASS ? "✅ LOADED (තියෙනවා)" : "❌ MISSING (හිස්)");

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log("❌ ERROR: .env ෆයිල් එක හරියට කියවන්නේ නෑ. ෆයිල් එක තියෙන්නේ backend ෆෝල්ඩර් එකේමද බලන්න.");
    return;
  }

  console.log("\n--- 2. Trying to Send Email ---");
  
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER, 
    subject: 'Test Email from SmartCampus',
    text: 'If you see this, email sending is working perfectly! 🚀'
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ SUCCESS! Email sent: " + info.response);
  } catch (error) {
    console.log("❌ ERROR SENDING EMAIL:");
    console.error(error);
  }
}

main();