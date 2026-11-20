"use client";

import { type FormEvent } from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";

export default function EnquiryPanel({ subject }: { subject: string }) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const body = [
      `Name: ${values.get("name")}`,
      `Email: ${values.get("email")}`,
      `Phone: ${values.get("phone") || "Not provided"}`,
      `Travel date: ${values.get("date") || "Flexible"}`,
      "",
      `Message: ${values.get("message") || "Please contact me with more information."}`,
    ].join("\n");
    window.location.href = `mailto:hello@royalrajasthantours.com?subject=${encodeURIComponent(`Enquiry: ${subject}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="border-t-2 border-gold bg-cream p-5 sm:p-6">
      <p className="eyebrow">Talk to a local</p>
      <h2 className="mt-2 font-display text-2xl text-desert">Plan your Rajasthan trip</h2>
      <p className="mt-2 text-xs leading-6 text-desert/65">Share a few details and we will help you shape the right route.</p>
      <form onSubmit={handleSubmit} className="mt-5 space-y-3">
        <label className="sr-only" htmlFor="enquiry-name">Your name</label>
        <input id="enquiry-name" name="name" required placeholder="Your name (required)" className="w-full border border-desert/15 bg-white px-3 py-3 text-xs text-desert outline-none transition focus:border-royal" />
        <label className="sr-only" htmlFor="enquiry-email">Email address</label>
        <input id="enquiry-email" name="email" type="email" required placeholder="Email address (required)" className="w-full border border-desert/15 bg-white px-3 py-3 text-xs text-desert outline-none transition focus:border-royal" />
        <label className="sr-only" htmlFor="enquiry-phone">Phone number</label>
        <input id="enquiry-phone" name="phone" type="tel" placeholder="Phone number (optional)" className="w-full border border-desert/15 bg-white px-3 py-3 text-xs text-desert outline-none transition focus:border-royal" />
        <label className="sr-only" htmlFor="enquiry-date">Preferred travel date</label>
        <input id="enquiry-date" name="date" type="date" className="w-full border border-desert/15 bg-white px-3 py-3 text-xs text-desert outline-none transition focus:border-royal" />
        <label className="sr-only" htmlFor="enquiry-message">Tell us what you have in mind</label>
        <textarea id="enquiry-message" name="message" rows={3} placeholder="Tell us what you have in mind" className="w-full resize-y border border-desert/15 bg-white px-3 py-3 text-xs text-desert outline-none transition focus:border-royal" />
        <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 bg-royal px-5 text-[10px] font-bold uppercase tracking-[.15em] text-white transition-colors hover:bg-desert">Send enquiry <ArrowRight size={14} /></button>
      </form>
      <div className="mt-5 space-y-3 border-t border-desert/10 pt-4 text-xs text-desert/65">
        <a href="tel:+911414000000" className="flex items-center gap-2 hover:text-royal"><Phone size={14} /> +91 141 400 0000</a>
        <a href="mailto:hello@royalrajasthantours.com" className="flex items-center gap-2 hover:text-royal"><Mail size={14} /> Email our Jaipur team</a>
      </div>
    </div>
  );
}