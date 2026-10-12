import Link from "next/link";
import { siteConfig, footerLinks } from "@/config/site";
import PaymentIcons from "@/components/payment/PaymentIcons";

const complianceLabels = new Set(["Cookie Policy", "Prop 65 Warning", "Accessibility Statement"]);

const footerLinkClass = "text-sm leading-6 text-white/65 transition-colors hover:text-[var(--color-accent)]";

export default function Footer() {
  const policyLinks = footerLinks.policies.filter((link) => !complianceLabels.has(link.label));

  return (
    <footer className="bg-[var(--color-primary-dark)] text-white">
      <div aria-hidden="true" className="footer-section-break h-8 bg-[var(--color-background)]" />
      <div className="container-custom py-10 sm:py-12">
        <div className="footer-primary-grid grid gap-x-8 gap-y-9 md:grid-cols-2 xl:grid-cols-12">
          <div className="xl:col-span-3">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold tracking-[-0.05em]" style={{ fontFamily: "var(--font-display)" }}>
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-3 max-w-[17rem] text-sm leading-6 text-white/60">
              Purposeful tools for a cleaner, calmer detailing routine.
            </p>
            <address className="mt-3 text-xs leading-5 text-white/60 not-italic">{siteConfig.companyName}<br />{siteConfig.address}<br /><a href={`mailto:${siteConfig.email}`} className="hover:underline">{siteConfig.email}</a></address>
          </div>

          <div className="xl:col-span-2">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">Shop</h2>
            <ul className="space-y-1.5">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="xl:col-span-2">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">Company</h2>
            <ul className="space-y-1.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="xl:col-span-3">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">Policies</h2>
            <ul className="footer-policy-grid grid grid-cols-2 gap-x-5 gap-y-1.5">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="xl:col-span-2">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">Privacy choices</h2>
            <ul className="space-y-1.5">
              {footerLinks.compliance.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-legal-row mt-9 flex flex-col gap-4 border-t border-white/10 pt-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-xs leading-5 text-white/45">
            &copy; {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
          </p>
          <div><PaymentIcons /><p className="mt-2 text-xs text-white/60">Payment options preview · Online payments opening soon</p></div>
        </div>
      </div>
    </footer>
  );
}
