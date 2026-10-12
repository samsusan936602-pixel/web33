"use client";
import { useState } from "react";
import { siteConfig } from "@/config/site";
export default function ContactForm() {
  const [opened, setOpened] = useState(false);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(String(data.get("subject")))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  const field = "mt-2 w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]";
  return <form onSubmit={submit} className="space-y-4">
    <label className="block text-sm font-semibold">Your name<input name="name" autoComplete="name" required maxLength={100} className={field} /></label>
    <label className="block text-sm font-semibold">Email address<input name="email" autoComplete="email" type="email" required className={field} /></label>
    <label className="block text-sm font-semibold">Subject<input name="subject" required maxLength={150} className={field} /></label>
    <label className="block text-sm font-semibold">Your message<textarea name="message" required rows={5} maxLength={3000} className={field} /></label>
    <p className="text-sm text-[var(--color-text-muted)]">This opens your email app. Review and send the message there, or email <a className="underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> directly.</p>
    <button type="submit" className="btn-primary w-full">Open Email App</button>
    {opened && <p role="status" className="text-sm">Your email app was requested. If it did not open, contact {siteConfig.email} directly. This form has not sent a message.</p>}
  </form>;
}
