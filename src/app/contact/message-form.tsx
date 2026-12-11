"use client";

import { ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";

export default function MessageForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const body = `From: ${name}\nReply to: ${email}\n\n${message}`;
    const mailto = `mailto:moutialaarfaoui@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    event.currentTarget.reset();
    setNotice("Your email app should open with the message ready. Press Send there to deliver it.");
    window.location.href = mailto;
  }

  const fieldClass = "mt-2 w-full rounded-sm border border-white/10 bg-white/[.035] px-4 py-3 text-sm text-paper outline-none transition placeholder:text-white/25 focus:border-electric/70 focus:ring-2 focus:ring-electric/15";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-xs text-white/65" htmlFor="contact-name">
          Your name
          <input className={fieldClass} id="contact-name" name="name" autoComplete="name" placeholder="Jane Smith" required maxLength={100} />
        </label>
        <label className="block text-xs text-white/65" htmlFor="contact-email">
          Your email
          <input className={fieldClass} id="contact-email" name="email" type="email" autoComplete="email" placeholder="jane@example.com" required maxLength={254} />
        </label>
      </div>
      <label className="block text-xs text-white/65" htmlFor="contact-subject">
        Subject
        <input className={fieldClass} id="contact-subject" name="subject" placeholder="Project inquiry" required maxLength={120} />
      </label>
      <label className="block text-xs text-white/65" htmlFor="contact-message">
        Message
        <textarea className={`${fieldClass} min-h-36 resize-y`} id="contact-message" name="message" placeholder="A few details about what you have in mind..." required maxLength={5000} />
      </label>
      <button type="submit" className="group inline-flex items-center gap-5 rounded-full bg-electric px-6 py-3.5 text-xs font-semibold text-ink transition hover:bg-[#8bc5ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric">
        Open email to send <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
      <p aria-live="polite" className="min-h-5 text-xs leading-5 text-white/45">{notice || "The form opens your email app with the message filled in."}</p>
    </form>
  );
}
