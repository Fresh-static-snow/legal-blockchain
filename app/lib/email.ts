import nodemailer from "nodemailer";

export async function sendEmailNotification({
  email,
  name,
  phone,
  message,
}: {
  email: string;
  name: string;
  phone: string;
  message: string;
}) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    port: 587,
    secure: true,
    auth: {
      user: process.env.NEXT_PUBLIC_GMAIL,
      pass: process.env.NEXT_PUBLIC_GMAIL_PASSWORD,
    },
  });

  const title = `New message from: ${email}`;

  await transporter.sendMail({
    from: process.env.NEXT_PUBLIC_GMAIL,
    to: process.env.NEXT_PUBLIC_GMAIL,
    subject: title,
    text: `Email: ${email}; Name: ${name}; Phone: ${phone} Message: ${message};`,
  });
}


