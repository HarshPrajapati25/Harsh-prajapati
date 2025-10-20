import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return new Response(
        JSON.stringify({ success: false, error: "All fields are required" }),
        { status: 400 }
      );
    }

    // SMTP Transport (Brevo / Sendinblue Example)
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com", // SMTP host
      port: 587, // TLS
      secure: false,
      auth: {
        user: process.env.SMTP_USER, // your Brevo email
        pass: process.env.SMTP_PASS, // your Brevo SMTP key
      },
      tls:{
        rejectUnauthorized: false, // 👈 ignore self-signed certs
      }
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_TO, // your receiving email
      subject: `Portfolio Message: ${subject}`,
      text: `
        Name: ${name}
        Email: ${email}
        Subject: ${subject}
        Message: ${message}
      `,
    });

    return new Response(
      JSON.stringify({ success: true, message: "Message sent successfully!" }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Send Message Error:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to send message" }),
      { status: 500 }
    );
  }
}
