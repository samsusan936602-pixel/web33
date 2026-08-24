"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
        <h2 className="text-lg font-bold text-green-800 mb-2">Message Sent!</h2>
        <p className="text-sm text-green-700">We&apos;ll get back to you within 24-48 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="text" placeholder="Your name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]" />
      <input type="email" placeholder="Email address" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]" />
      <input type="text" placeholder="Subject" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]" />
      <textarea placeholder="Your message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)] resize-none" />
      <button type="submit" className="btn-primary w-full">Send Message</button>
    </form>
  );
}
