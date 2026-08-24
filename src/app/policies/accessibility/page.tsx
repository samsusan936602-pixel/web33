import PolicyLayout, { generatePolicyMetadata } from "@/components/layout/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata = generatePolicyMetadata("Accessibility Statement");

export default function AccessibilityPage() {
  return (
    <PolicyLayout title="Accessibility Statement">
      <h2>Our Commitment to Accessibility</h2>
      <p>{siteConfig.companyName} is committed to making our website accessible to everyone, including individuals with disabilities. We strive to comply with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA to ensure an inclusive online experience.</p>

      <h2>Accessibility Features</h2>
      <ul>
        <li>Semantic HTML structure for screen reader compatibility</li>
        <li>Keyboard navigation support throughout the site</li>
        <li>Alt text for all product images</li>
        <li>Sufficient color contrast ratios (minimum 4.5:1 for text)</li>
        <li>Scalable text that remains readable at 200% zoom</li>
        <li>Descriptive link text and button labels</li>
        <li>Focus indicators for all interactive elements</li>
      </ul>

      <h2>Ongoing Improvements</h2>
      <p>We continuously work to improve our website&apos;s accessibility. We conduct regular audits and welcome feedback from users to identify areas for improvement.</p>

      <h2>Third-Party Content</h2>
      <p>While we strive to ensure all content on our site is accessible, some third-party content (e.g., embedded videos, payment widgets) may not fully comply with WCAG 2.1 AA. We work with our partners to encourage accessibility improvements.</p>

      <h2>Assistive Technology Compatibility</h2>
      <p>Our site is designed to be compatible with commonly used assistive technologies, including:</p>
      <ul>
        <li>Screen readers (NVDA, JAWS, VoiceOver)</li>
        <li>Voice recognition software</li>
        <li>Screen magnifiers</li>
        <li>Keyboard-only navigation</li>
      </ul>

      <h2>Reporting Accessibility Issues</h2>
      <p>If you encounter any accessibility barriers on our website, please contact us at {siteConfig.email} or {siteConfig.phone}. We will make every reasonable effort to address the issue promptly.</p>

      <h2>Accessibility Contact</h2>
      <p>Designated accessibility contact: {siteConfig.email}</p>
    </PolicyLayout>
  );
}
