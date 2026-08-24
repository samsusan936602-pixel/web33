import PolicyLayout, { generatePolicyMetadata } from "@/components/layout/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata = generatePolicyMetadata("Shipping Policy");

export default function ShippingPolicy() {
  return (
    <PolicyLayout title="Shipping Policy">
      <h2>Order Processing</h2>
      <p>Orders are processed within 1-2 business days (Monday through Friday, excluding holidays). You will receive a confirmation email with tracking information once your order has shipped.</p>

      <h2>Shipping Rates</h2>
      <ul>
        <li><strong>Free Standard Shipping</strong> on orders over ${siteConfig.freeShippingThreshold} within the continental United States.</li>
        <li><strong>Standard Shipping (3-5 business days)</strong>: $7.99 for orders under ${siteConfig.freeShippingThreshold}.</li>
        <li><strong>Express Shipping (2-3 business days)</strong>: $14.99.</li>
        <li><strong>Overnight Shipping (1 business day)</strong>: $29.99 (orders must be placed before 12 PM EST).</li>
      </ul>

      <h2>Shipping Destinations</h2>
      <p>We currently ship to all 50 United States, Washington D.C., and U.S. Territories. We also ship to Canada — additional duties and taxes may apply at checkout or upon delivery.</p>

      <h2>Transit Times</h2>
      <p>Estimated transit times begin after your order has been processed and shipped, not from the time of order placement. Please note that delivery delays may occur during peak seasons, holidays, or due to weather conditions.</p>

      <h2>Order Tracking</h2>
      <p>Once your order ships, you will receive an email with a tracking number. You can track your package through the carrier&apos;s website.</p>

      <h2>Incorrect Address</h2>
      <p>Please ensure your shipping address is correct at checkout. {siteConfig.companyName} is not responsible for orders shipped to incorrect addresses provided by the customer. If you need to update your address, contact us immediately at {siteConfig.email}.</p>

      <h2>Lost or Stolen Packages</h2>
      <p>If your package is lost or stolen, please contact the shipping carrier first with your tracking number. If you need further assistance, contact us at {siteConfig.email} within 14 days of the delivery date.</p>
    </PolicyLayout>
  );
}
