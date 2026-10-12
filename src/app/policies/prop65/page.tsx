import PolicyLayout, { generatePolicyMetadata } from "@/components/layout/PolicyLayout";
import { siteConfig } from "@/config/site";

export const metadata = generatePolicyMetadata("Proposition 65 Warning");

export default function Prop65Page() {
  return (
    <PolicyLayout title="California Proposition 65 Warning">
      <h2>Proposition 65 Warning</h2>
      <p>This warning is provided in compliance with California Proposition 65, officially known as the Safe Drinking Water and Toxic Enforcement Act of 1986.</p>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-6">
        <p className="font-bold">WARNING:</p>
        <p>Some products sold by {siteConfig.name} may contain chemicals known to the State of California to cause cancer, birth defects, or other reproductive harm.</p>
      </div>

      <h2>What Is Proposition 65?</h2>
      <p>Proposition 65 is a California law that requires businesses to provide warnings to California residents about significant exposures to chemicals that cause cancer, birth defects, or other reproductive harm. These chemicals can be found in many everyday products, including automotive tools and accessories.</p>

      <h2>Chemicals of Concern</h2>
      <p>Some materials used in automotive detailing tools — such as certain plastics, rubber compounds, metal alloys, and synthetic fibers — may contain trace amounts of listed chemicals including but not limited to:</p>
      <ul>
        <li>Lead</li>
        <li>Cadmium</li>
        <li>Phthalates (DEHP, DBP, BBP)</li>
        <li>Bisphenol A (BPA)</li>
        <li>Hexavalent chromium</li>
        <li>Nickel</li>
      </ul>

      <h2>Our Commitment</h2>
      <p>We are committed to product safety and compliance. We provide this warning out of an abundance of caution to inform California consumers. The presence of a Proposition 65 warning does not necessarily mean a product will cause harm — it indicates that the product may contain a listed chemical above the safe harbor threshold.</p>

      <h2>For More Information</h2>
      <p>For more information about Proposition 65, visit the California Office of Environmental Health Hazard Assessment (OEHHA) website at <a href="https://www.p65warnings.ca.gov" target="_blank" rel="noopener noreferrer">www.p65warnings.ca.gov</a>.</p>
    </PolicyLayout>
  );
}
