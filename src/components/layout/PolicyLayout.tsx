import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface Props {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function generatePolicyMetadata(title: string, description?: string): Metadata {
  return {
    title,
    description: description ?? `${title} for ${siteConfig.name}`,
  };
}

export default function PolicyLayout({ title, children }: Props) {
  return (
    <div className="container-custom max-w-3xl py-16 sm:py-20">
      <h1 className="mb-3 text-4xl font-bold md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
        {title}
      </h1>
      <p className="mb-10 text-sm text-[var(--color-text-muted)]">Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
      <div className="policy-content">
        {children}
      </div>
      <div className="mt-12 pt-8 border-t border-[var(--color-border)] text-sm text-[var(--color-text-muted)]">
        <p>{siteConfig.companyName}</p>
        <p>{siteConfig.address}</p>
        <p>Email: {siteConfig.email} | Phone: {siteConfig.phone}</p>
      </div>
    </div>
  );
}
