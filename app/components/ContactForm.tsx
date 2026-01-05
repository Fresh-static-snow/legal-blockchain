import { sendEmail } from "../actions/email";

export default function ContactForm() {
  return (
    <form action={sendEmail} className="flex flex-col gap-1 w-full">
      <input
        type="text"
        name="name"
        placeholder="Your name*"
        required
        className="w-full rounded-2xl border border-[#242C3F] bg-[#444C6133] px-5 py-5 text-base leading-[100%] placeholder:text-[#778299] focus:outline-none focus:ring-2 focus:ring-[#242C3F]"
        style={{ fontSize: "16px", padding: "20px" }}
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone number*"
        required
        className="w-full rounded-2xl border border-[#242C3F] bg-[#444C6133] px-5 py-5 text-base leading-[100%] placeholder:text-[#778299] focus:outline-none focus:ring-2 focus:ring-[#242C3F]"
        style={{ fontSize: "16px", padding: "20px" }}
      />
      <input
        type="email"
        name="email"
        placeholder="Email*"
        required
        className="w-full rounded-2xl border border-[#242C3F] bg-[#444C6133] px-5 py-5 text-base leading-[100%] placeholder:text-[#778299] focus:outline-none focus:ring-2 focus:ring-[#242C3F]"
        style={{ fontSize: "16px", padding: "20px" }}
      />
      <textarea
        name="message"
        placeholder="Your question*"
        required
        rows={4}
        className="w-full rounded-2xl border border-[#242C3F] bg-[#444C6133] px-5 py-5 text-base leading-[100%] placeholder:text-[#778299] focus:outline-none focus:ring-2 focus:ring-[#242C3F] resize-none"
        style={{ fontSize: "16px", padding: "20px" }}
      />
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
    </form>
  );
}

