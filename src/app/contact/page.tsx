import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name}. We're here to help with your orders, questions, and feedback.`,
};

export default function ContactPage() {
  return (
    <div className="container-custom flex min-h-[41.25rem] max-w-5xl flex-col justify-center py-14 sm:py-16">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">Customer care</p>
      <h1 className="mb-3 text-4xl font-bold md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>Contact Us</h1>
      <p className="mb-10 max-w-xl text-[var(--color-text-muted)]">We&apos;d love to hear from you. Fill out the form below or reach us directly.</p>

      <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)]">
        <ContactForm />

        <aside className="h-full border border-[var(--color-border)] bg-white p-6 sm:p-8">
          <h2 className="mb-6 text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Contact Information</h2>
          <div className="space-y-5 text-sm leading-6">
            <div>
              <p className="font-semibold text-[var(--color-text-muted)]">Email</p>
              <p>{siteConfig.email}</p>
            </div>
            <div>
              <p className="font-semibold text-[var(--color-text-muted)]">Phone</p>
              <p>{siteConfig.phone}</p>
            </div>
            <div>
              <p className="font-semibold text-[var(--color-text-muted)]">Address</p>
              <p>{siteConfig.companyName}</p>
              <p>{siteConfig.address}</p>
            </div>
            <div>
              <p className="font-semibold text-[var(--color-text-muted)]">Hours</p>
              <p>Monday - Friday: 9 AM - 5 PM EST</p>
              <p>Saturday - Sunday: Closed</p>
            </div>
          </div>
          <div className="mt-8 border-t border-[var(--color-border)] pt-5 text-sm leading-6 text-[var(--color-text-muted)]">
            For product, shipping, return, or warranty questions, include your order number when available.
          </div>
        </aside>
      </div>
    </div>
  );
}
