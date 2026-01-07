export type ContactPayload = {
  email: string;
  name: string;
  phone: string;
  message: string;
};

export async function sendTelegramNotification({
  email,
  name,
  phone,
  message,
}: ContactPayload): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const adminId = process.env.TELEGRAM_ADMIN_ID;

  if (!token || !adminId) {
    console.warn(
      "TELEGRAM_BOT_TOKEN or TELEGRAM_ADMIN_ID is not set. Skipping Telegram notification."
    );
    return;
  }

  const text =
    `📩 Новая заявка с сайта\n\n` +
    `👤 Имя: ${name}\n` +
    `📧 Email: ${email}\n` +
    `📱 Телефон: ${phone}\n` +
    `📝 Сообщение:\n${message}`;

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: adminId,
      text,
      parse_mode: "HTML",
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error("Failed to send Telegram message", res.status, body);
    throw new Error("Failed to send Telegram message");
  }
}


