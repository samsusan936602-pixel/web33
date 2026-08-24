import PolicyLayout, { generatePolicyMetadata } from "@/components/layout/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata = generatePolicyMetadata("Privacy Policy");

export default function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy">
      <h2>Introduction</h2>
      <p>{siteConfig.companyName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and share your information in accordance with the California Consumer Privacy Act (CCPA) and other applicable laws.</p>

      <h2>Information We Collect</h2>
      <h3>Personal Information</h3>
      <ul>
        <li>Name, email address, phone number</li>
        <li>Shipping and billing address</li>
        <li>Payment information (processed securely by our payment providers — we do not store full card numbers)</li>
        <li>Order history and preferences</li>
      </ul>
      <h3>Non-Personal Information</h3>
      <ul>
        <li>IP address, browser type, and device information</li>
        <li>Pages visited and time spent on our site</li>
        <li>Cookies and similar tracking technologies</li>
      </ul>

      <h2>How We Use Your Information</h2>
      <ul>
        <li>To process and fulfill your orders</li>
        <li>To communicate with you about your orders and account</li>
        <li>To provide customer support</li>
        <li>To improve our website and products</li>
        <li>To send marketing emails (you may opt out at any time)</li>
        <li>To prevent fraud and protect our business</li>
      </ul>

      <h2>Information Sharing</h2>
      <p>We do not sell your personal information. We may share your information with:</p>
      <ul>
        <li>Service providers (payment processors, shipping carriers, email providers)</li>
        <li>Legal authorities when required by law</li>
        <li>Business partners with your consent</li>
      </ul>

      <h2>Your CCPA Rights</h2>
      <p>California residents have the following rights under the CCPA:</p>
      <ul>
        <li><strong>Right to Know</strong>: Request disclosure of the personal information we collect, use, or share.</li>
        <li><strong>Right to Delete</strong>: Request deletion of your personal information.</li>
        <li><strong>Right to Opt-Out of Sale</strong>: We do not sell your personal information. You may still exercise this right by contacting us.</li>
        <li><strong>Right to Non-Discrimination</strong>: We will not discriminate against you for exercising your rights.</li>
      </ul>
      <p>To exercise any of these rights, contact us at {siteConfig.email} or use our &ldquo;Do Not Sell My Info&rdquo; link in the footer.</p>

      <h2>Data Retention</h2>
      <p>We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements.</p>

      <h2>Data Security</h2>
      <p>We implement industry-standard security measures including SSL encryption, secure payment processing, and access controls to protect your personal information. However, no method of transmission over the internet is 100% secure.</p>

      <h2>Children&apos;s Privacy</h2>
      <p>Our website is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected such information, please contact us.</p>

      <h2>Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.</p>

      <h2>Contact Us</h2>
      <p>If you have questions about this Privacy Policy, contact us at {siteConfig.email} or {siteConfig.phone}.</p>
    </PolicyLayout>
  );
}
