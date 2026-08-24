import PolicyLayout, { generatePolicyMetadata } from "@/components/layout/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata = generatePolicyMetadata("Refund Policy");

export default function RefundPolicy() {
  return (
    <PolicyLayout title="Refund Policy">
      <h2>Refund Eligibility</h2>
      <p>Refunds are issued for items returned within {siteConfig.returnWindowDays} days of delivery that meet our Returns Policy criteria. Refunds are processed to the original payment method used at checkout.</p>

      <h2>Refund Process</h2>
      <ol>
        <li>We receive your returned item and inspect it for eligibility.</li>
        <li>You receive an email notification confirming your refund approval or denial.</li>
        <li>If approved, the refund is processed within <strong>3-5 business days</strong> to your original payment method.</li>
        <li>Your bank or credit card company may take an additional 3-10 business days to post the refund to your account.</li>
      </ol>

      <h2>Partial Refunds</h2>
      <p>Partial refunds may be issued in the following circumstances:</p>
      <ul>
        <li>Items returned with missing parts or accessories not due to our error.</li>
        <li>Items returned in a condition other than their original state (at our discretion).</li>
      </ul>

      <h2>Non-Refundable Items</h2>
      <ul>
        <li>Original shipping charges (unless the return is due to our error).</li>
        <li>Return shipping costs paid by the customer.</li>
        <li>Items returned after the {siteConfig.returnWindowDays}-day window.</li>
      </ul>

      <h2>Damaged or Defective Items</h2>
      <p>If you receive a damaged or defective item, contact us at {siteConfig.email} within 7 days of delivery with photos of the damage. We will arrange a replacement or full refund, including shipping costs, at no charge to you.</p>

      <h2>Order Cancellations</h2>
      <p>Orders can be cancelled free of charge if they have not yet shipped. Contact us immediately at {siteConfig.email} to request a cancellation. If your order has already shipped, you will need to follow the return process once you receive the item.</p>
    </PolicyLayout>
  );
}
