import PolicyLayout, { generatePolicyMetadata } from "@/components/layout/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata = generatePolicyMetadata("Terms of Service");

export default function TermsPage() {
  return (
    <PolicyLayout title="Terms of Service">
      <h2>Agreement to Terms</h2>
      <p>By accessing and using {siteConfig.name} (the &ldquo;Site&rdquo;), you agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;). If you do not agree to these Terms, please do not use our Site.</p>

      <h2>Use of the Site</h2>
      <p>You may use our Site for lawful purposes only. You agree not to:</p>
      <ul>
        <li>Use the Site in any way that violates applicable laws or regulations</li>
        <li>Attempt to gain unauthorized access to our systems or data</li>
        <li>Interfere with or disrupt the Site&apos;s operation</li>
        <li>Use automated tools in ways that disrupt site availability</li>
        <li>Make false or misleading orders</li>
      </ul>

      <h2>Products and Pricing</h2>
      <p>We strive to display accurate product information and pricing. However, errors may occur. We reserve the right to correct errors and update product information at any time without prior notice. If you place an order at an incorrect price, we may cancel the order and notify you.</p>

      <h2>Orders and Payment</h2>
      <p>Online payments are not currently open. You may browse products, add items to your cart, and review checkout, but no order is submitted and no charge is made. Payment logos show planned options only. Shipping and tax figures are estimates until payment processing becomes available.</p>

      <h2>Intellectual Property</h2>
      <p>All content on this Site, including text, graphics, logos, images, and software, is the property of {siteConfig.companyName} or its licensors and is protected by copyright and trademark laws. You may not use, reproduce, or distribute our content without written permission.</p>

      <h2>Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, {siteConfig.companyName} shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your use of our Site or products. Our total liability for any claim shall not exceed the amount you paid for the product(s) giving rise to the claim.</p>

      <h2>Indemnification</h2>
      <p>You agree to indemnify and hold harmless {siteConfig.companyName}, its officers, directors, and employees from any claims, damages, or expenses arising from your use of the Site or violation of these Terms.</p>

      <h2>Dispute Resolution — Binding Arbitration</h2>
      <p>Any dispute or claim arising out of or relating to these Terms or your use of our Site shall be resolved by <strong>binding arbitration</strong> administered by <strong>JAMS</strong> in accordance with its Streamlined Arbitration Rules and Procedures. The arbitration shall be conducted in Delaware. Judgment on the award may be entered in any court having jurisdiction.</p>

      <h2>Class Action Waiver</h2>
      <p>You and {siteConfig.companyName} agree that any arbitration or court proceeding shall be conducted on an individual basis — not as a class action or representative action. You waive any right to participate in a class action.</p>

      <h2>Governing Law</h2>
      <p>These Terms shall be governed by and construed in accordance with the laws of the <strong>State of Delaware</strong>, without regard to its conflict of law provisions.</p>

      <h2>Changes to Terms</h2>
      <p>We may update these Terms at any time. Changes will be posted on this page with an updated revision date. Your continued use of the Site constitutes acceptance of the updated Terms.</p>

      <h2>Contact</h2>
      <p>For questions about these Terms, contact us at {siteConfig.email}.</p>
    </PolicyLayout>
  );
}
