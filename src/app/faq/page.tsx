import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Frequently asked questions about ${siteConfig.name} products, shipping, returns, and more.`,
};

const faqs = [
  { q: "Can I pay for an order now?", a: "You can browse all products, build a cart, and review checkout. Online payments are not open yet. Payment logos are a preview; no charge or order is created." },
  { q: "Where is my account stored?", a: "Your account is saved only in this browser on this device. It does not sync to other devices. Clearing site data removes it, and email password recovery is unavailable." },
  {
    q: "How long does shipping take?",
    a: "Standard shipping takes 3-5 business days within the continental US. Express shipping (2-3 business days) and Overnight (1 business day) are also available. Orders are processed within 1-2 business days.",
  },
  {
    q: "Do you offer free shipping?",
    a: `Yes! We offer free standard shipping on all orders over $${siteConfig.freeShippingThreshold} within the continental United States.`,
  },
  {
    q: "What is your return policy?",
    a: `We offer a ${siteConfig.returnWindowDays}-day return window from the delivery date. Items must be in their original, unused condition with original packaging. See our Returns Policy for full details.`,
  },
  {
    q: "How do I track my order?",
    a: "Once your order ships, you will receive an email with a tracking number. You can track your package directly through the carrier's website.",
  },
  {
    q: "What is your warranty policy?",
    a: `Electronic products (polishers, dryers, vacuums) come with a ${siteConfig.warrantyElectronics}-month warranty. Non-electronic products (brushes, mitts, towels, pads) come with a ${siteConfig.warrantyNonElectronics}-day warranty against manufacturing defects.`,
  },
  {
    q: "Do you ship internationally?",
    a: "We currently ship to all 50 US states, US Territories, and Canada. Additional duties and taxes may apply for international orders.",
  },
  {
    q: "How can I contact customer support?",
    a: `You can reach us by email at ${siteConfig.email}. Our support hours are Monday through Friday, 9 AM to 5 PM EST.`,
  },
  {
    q: "What kinds of products do you carry?",
    a: "We carry car detailing tools and tool kits, including brushes, mitts, towels, wheel tools, polishing pads, interior tools, and practical kits. We do not sell chemical cleaners.",
  },
  {
    q: "Can I cancel my order?",
    a: "Orders can be cancelled if they have not yet shipped. Contact us immediately at our email to request a cancellation. If your order has already shipped, you will need to follow the return process.",
  },
  {
    q: "Do you sell chemicals or cleaning solutions?",
    a: "No, we specialize in tools and tool kits only. We do not sell chemical cleaners, waxes, polishes, or other liquid products.",
  },
];

export default function FAQPage() {
  return (
    <div className="container-custom max-w-3xl py-16 sm:py-20">
      <h1 className="mb-3 text-4xl font-bold md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>Frequently Asked Questions</h1>
      <p className="mb-10 text-[var(--color-text-muted)]">Find quick answers to common questions.</p>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <details key={i} className="bg-white rounded-xl border border-[var(--color-border)] p-4 group">
            <summary className="font-semibold cursor-pointer list-none flex items-center justify-between">
              {faq.q}
              <span className="text-[var(--color-accent)] group-open:rotate-180 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-sm text-[var(--color-text-muted)] leading-relaxed">{faq.a}</p>
          </details>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-[var(--color-text-muted)] mb-4">Still have questions?</p>
        <Link href="/contact" className="btn-primary">Contact Us</Link>
      </div>
    </div>
  );
}
