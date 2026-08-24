import PolicyLayout, { generatePolicyMetadata } from "@/components/layout/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata = generatePolicyMetadata("Cookie Policy");

export default function CookiePolicy() {
  return (
    <PolicyLayout title="Cookie Policy">
      <h2>What Are Cookies?</h2>
      <p>Cookies are small text files stored on your device when you visit a website. They help us provide a better experience by remembering your preferences, analyzing traffic, and enabling shopping cart functionality.</p>

      <h2>Types of Cookies We Use</h2>
      <h3>Essential Cookies</h3>
      <p>These cookies are necessary for the website to function. They enable shopping cart, checkout, and account features. You cannot opt out of essential cookies.</p>

      <h3>Analytics Cookies</h3>
      <p>These cookies help us understand how visitors use our site, allowing us to improve content and usability. We may use tools like Google Analytics.</p>

      <h3>Functional Cookies</h3>
      <p>These cookies remember your preferences, such as language and region, to provide a personalized experience.</p>

      <h3>Marketing Cookies</h3>
      <p>These cookies may be used to show you relevant ads on other websites. We do not currently use marketing cookies but may do so in the future with your consent.</p>

      <h2>Managing Cookies</h2>
      <p>You can control and delete cookies through your browser settings. Disabling cookies may affect some features of our site, such as the shopping cart.</p>
      <ul>
        <li><strong>Chrome</strong>: Settings &gt; Privacy and security &gt; Cookies</li>
        <li><strong>Safari</strong>: Preferences &gt; Privacy &gt; Cookies</li>
        <li><strong>Firefox</strong>: Settings &gt; Privacy &amp; Security &gt; Cookies</li>
        <li><strong>Edge</strong>: Settings &gt; Cookies and site permissions</li>
      </ul>

      <h2>Our Cookie Banner</h2>
      <p>When you first visit our site, we display a cookie banner. By clicking &ldquo;Got it&rdquo;, you acknowledge that you have read and understood our Cookie Policy.</p>

      <h2>Third-Party Cookies</h2>
      <p>Some third-party services we use (e.g., payment processors, shipping carriers) may set their own cookies. We do not control these cookies — please refer to their respective privacy policies.</p>

      <h2>Updates</h2>
      <p>We may update this Cookie Policy from time to time. Changes will be posted on this page with an updated date.</p>

      <h2>Contact</h2>
      <p>For questions about our Cookie Policy, contact us at {siteConfig.email}.</p>
    </PolicyLayout>
  );
}
