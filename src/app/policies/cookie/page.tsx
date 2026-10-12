import PolicyLayout, { generatePolicyMetadata } from "@/components/layout/PolicyLayout";
import { siteConfig } from "@/config/site";
export const metadata = generatePolicyMetadata("Cookie Policy");
export default function CookiePolicy() {
  return <PolicyLayout title="Cookie Policy">
    <h2>Browser Storage</h2><p>We use local storage to remember your cart, local account email and salted password verifier, sign-in status, and acknowledgment of this notice. This data stays in the current browser. We do not currently install analytics or advertising cookies.</p>
    <h2>Your Controls</h2><p>You can sign out or delete your local account on the account page. Clear this site&apos;s data in your browser settings to remove all saved accounts, cart contents, and preferences. Blocking browser storage prevents local account persistence; your cart can still work during the current page session.</p>
    <h2>Service Providers</h2><p>Infrastructure providers may use essential security mechanisms to deliver and protect the site. Payment providers are not currently integrated. We will update this policy before introducing additional tracking or payment features.</p>
    <h2>Contact</h2><p>Contact {siteConfig.email} with questions.</p>
  </PolicyLayout>;
}
