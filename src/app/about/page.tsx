import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — our mission, values, and commitment to professional-grade car detailing tools.`,
};

export default function AboutPage() {
  return (
    <div className="container-custom max-w-4xl py-16 sm:py-20">
      <h1 className="mb-4 text-4xl font-bold md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
        About {siteConfig.name}
      </h1>
      <p className="mb-10 text-lg text-[var(--color-text-muted)]">
        {siteConfig.tagline}
      </p>

      <div className="rich-content mb-12">
        <h2>Our Mission</h2>
        <p>
          {siteConfig.name} is a focused collection of car detailing tools and kits. The catalog is organised around the practical work of washing, drying, refining, and protecting a vehicle&apos;s finish.
        </p>
        <p>
          Clear categories, product details, and practical kits help enthusiasts and professionals find a suitable tool without navigating chemical cleaners or unrelated products.
        </p>

        <h2>Our Values</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
            <h3 className="font-bold text-lg mb-2">Quality First</h3>
            <p className="text-sm text-[var(--color-text-muted)]">A concise, tool-only collection for the details that matter.</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
            <h3 className="font-bold text-lg mb-2">Fair Pricing</h3>
            <p className="text-sm text-[var(--color-text-muted)]">Prices and variants are shown directly on every product page.</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
            <h3 className="font-bold text-lg mb-2">Customer Care</h3>
            <p className="text-sm text-[var(--color-text-muted)]">Policies and support contact details stay easy to find.</p>
          </div>
        </div>

        <h2>Our Products</h2>
        <p>
          We specialize in car detailing tools — not chemicals. From precision brushes for hard-to-reach areas to complete care kits, the collection is built around the tools used during a complete detail.
        </p>

        <h2>Contact Us</h2>
        <p>
          Have questions? We&apos;d love to hear from you. Visit our <Link href="/contact" className="text-[var(--color-primary)] font-semibold hover:underline">Contact page</Link> or check our <Link href="/faq" className="text-[var(--color-primary)] font-semibold hover:underline">FAQ</Link> for quick answers.
        </p>
      </div>

      <div className="mt-12 border-t border-[var(--color-border)] pt-8 text-sm text-[var(--color-text-muted)]">
        <p>{siteConfig.companyName}</p>
        <p>{siteConfig.address}</p>
        <p>Email: {siteConfig.email} | Phone: {siteConfig.phone}</p>
      </div>
    </div>
  );
}
