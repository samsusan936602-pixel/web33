import PolicyLayout, { generatePolicyMetadata } from "@/components/layout/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata = generatePolicyMetadata("Warranty Policy");

export default function WarrantyPolicy() {
  return (
    <PolicyLayout title="Warranty Policy">
      <h2>Warranty Coverage</h2>
      <p>{siteConfig.companyName} offers warranty coverage on all products against defects in materials and workmanship under normal use. Warranty periods vary by product type:</p>

      <h2>Electronics — {siteConfig.warrantyElectronics} Months ({siteConfig.warrantyElectronics / 12} Year)</h2>
      <p>Electronic products (e.g., polishers, dryers, vacuums, pressure washers) are covered for <strong>{siteConfig.warrantyElectronics} months</strong> from the date of purchase. This covers manufacturing defects in motors, electronics, and internal components.</p>

      <h2>Non-Electronics — 90 Days</h2>
      <p>Non-electronic products (e.g., brushes, mitts, towels, pads, kits, storage) are covered for <strong>90 days</strong> from the date of purchase. This covers manufacturing defects in materials and construction.</p>

      <h2>What This Warranty Covers</h2>
      <ul>
        <li>Defects in materials or workmanship</li>
        <li>Products that fail under normal, intended use</li>
        <li>Replacement of the defective product or part</li>
      </ul>

      <h2>What This Warranty Does Not Cover</h2>
      <ul>
        <li>Damage caused by misuse, abuse, or improper care</li>
        <li>Normal wear and tear</li>
        <li>Damage from chemicals, heat, or improper storage</li>
        <li>Products modified or repaired by unauthorized parties</li>
        <li>Cosmetic damage that does not affect functionality</li>
        <li>Products purchased from unauthorized sellers</li>
      </ul>

      <h2>How to File a Warranty Claim</h2>
      <ol>
        <li>Contact us at {siteConfig.email} with your order number and a description of the defect.</li>
        <li>Provide photos or video showing the defect.</li>
        <li>If approved, we will provide a return shipping label.</li>
        <li>Upon receipt and inspection, we will send a replacement or issue a refund.</li>
      </ol>

      <h2>Warranty Limitations</h2>
      <p>This warranty is non-transferable and applies only to the original purchaser. Our liability under this warranty is limited to replacement of the product or refund of the purchase price. We are not liable for incidental or consequential damages.</p>
    </PolicyLayout>
  );
}
