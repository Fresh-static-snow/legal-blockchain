"use client";

import { sendEmail } from "../actions/email";
import { useState, useRef } from "react";

export default function ContactForm() {
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<boolean>(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;

    if (!phone?.trim() && !email?.trim()) {
      setError("Please provide either phone number or email");
      return;
    }

    setError("");
    try {
      await sendEmail(formData);
      setSuccess(true);
      formRef.current?.reset();

      setTimeout(() => {
        setSuccess(false);
      }, 1000);
    } catch (error) {
      setError("Failed to send message. Please try again.");
    }
  }

  return (
    <form
      ref={formRef}
      action={handleSubmit}
      className="flex flex-col gap-1 w-full"
    >
      <input
        type="text"
        name="name"
        placeholder="Your name"
        className="w-full rounded-2xl border border-[#242C3F] bg-[#444C6133] px-5 py-5 text-base leading-[100%] placeholder:text-[#778299] focus:outline-none focus:ring-2 focus:ring-[#242C3F]"
        style={{ fontSize: "16px", padding: "20px" }}
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone number"
        className="w-full rounded-2xl border border-[#242C3F] bg-[#444C6133] px-5 py-5 text-base leading-[100%] placeholder:text-[#778299] focus:outline-none focus:ring-2 focus:ring-[#242C3F]"
        style={{ fontSize: "16px", padding: "20px" }}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        className="w-full rounded-2xl border border-[#242C3F] bg-[#444C6133] px-5 py-5 text-base leading-[100%] placeholder:text-[#778299] focus:outline-none focus:ring-2 focus:ring-[#242C3F]"
        style={{ fontSize: "16px", padding: "20px" }}
      />
      <textarea
        name="message"
        placeholder="Your question"
        rows={4}
        className="w-full rounded-2xl border border-[#242C3F] bg-[#444C6133] px-5 py-5 text-base leading-[100%] placeholder:text-[#778299] focus:outline-none focus:ring-2 focus:ring-[#242C3F] resize-none"
        style={{ fontSize: "16px", padding: "20px" }}
      />
      {error && <p className="text-red-500 text-sm mt-1 px-5">{error}</p>}
      {success ? (
        <div
          className="mt-2 text-[#5B6977] w-full px-5 py-[10px] text-[18px] font-[Helvetica] font-bold leading-[100%] rounded-2xl text-center"
          style={{
            background: "linear-gradient(90deg, #FFFFFF 0%, #BDBFC3 100%)",
            boxShadow: "0px 0px 30px 0px #B8C9E9CC",
          }}
        >
          Success
        </div>
      ) : (
        <button
          type="submit"
          className="mt-2 text-[#5B6977] w-full px-5 py-[10px] text-[18px] font-[Helvetica] font-bold leading-[100%] rounded-2xl transition-opacity hover:opacity-90"
          style={{
            background: "linear-gradient(90deg, #FFFFFF 0%, #BDBFC3 100%)",
            boxShadow: "0px 0px 30px 0px #B8C9E9CC",
          }}
        >
          Send
        </button>
      )}
    </form>
  );
}
