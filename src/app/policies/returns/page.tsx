import PolicyLayout, { generatePolicyMetadata } from "@/components/layout/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata = generatePolicyMetadata("Returns Policy");

export default function ReturnsPolicy() {
  return (
    <PolicyLayout title="Returns Policy">
      <h2>7-Day Return Window</h2>
      <p>We want you to be satisfied with your purchase. If you are not completely happy with your order, you may return it within <strong>{siteConfig.returnWindowDays} days</strong> of the delivery date for a full refund or exchange.</p>

      <h2>Return Eligibility</h2>
      <p>To be eligible for a return, your item must be:</p>
      <ul>
        <li>In its original, unused condition</li>
        <li>In the original packaging with all accessories included</li>
        <li>Accompanied by your order number or proof of purchase</li>
      </ul>

      <h2>Non-Returnable Items</h2>
      <p>The following items cannot be returned:</p>
      <ul>
        <li>Items that have been used, washed, or altered</li>
        <li>Items damaged due to misuse or improper care</li>
        <li>Clearance or final-sale items (if any)</li>
        <li>Gift cards</li>
      </ul>

      <h2>How to Initiate a Return</h2>
      <ol>
        <li>Contact us at {siteConfig.email} with your order number and reason for return.</li>
        <li>We will provide you with a Return Authorization (RA) number and return shipping address.</li>
        <li>Package your item securely with the RA number clearly marked on the outside.</li>
        <li>Ship the item back using a trackable shipping method.</li>
      </ol>

      <h2>Return Shipping Costs</h2>
      <p>Customers are responsible for return shipping costs unless the return is due to our error (e.g., wrong or defective item shipped). Original shipping charges are non-refundable.</p>

      <h2>Refund Processing</h2>
      <p>Once we receive and inspect your returned item, we will process your refund within 3-5 business days. Refunds are issued to the original payment method. Please see our Refund Policy for more details.</p>

      <h2>Exchanges</h2>
      <p>To exchange an item, follow the return process above and place a new order for the desired item. This ensures faster processing and availability.</p>
    </PolicyLayout>
  );
}
