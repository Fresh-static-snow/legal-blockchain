"use server";

import { sendEmailNotification } from "../lib/email";
import { sendTelegramNotification } from "../lib/telegram";

export async function sendEmail(formData: FormData): Promise<void> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const message = formData.get("message") as string;

  try {
    await Promise.all([
      sendEmailNotification({ email, name, phone, message }),
      sendTelegramNotification({ email, name, phone, message }),
    ]);
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
}

