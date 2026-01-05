import { NextRequest, NextResponse } from "next/server";
import { sendEmailNotification } from "../../lib/email";

export async function POST(req: NextRequest) {
  try {
    const { email, name, phone, message } = await req.json();

    await sendEmailNotification({ email, name, phone, message });

    return NextResponse.json({ message: "Success" }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { message: "Failed to send email" },
      { status: 500 }
    );
  }
}
