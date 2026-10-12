import { Brush, Hand, Layers, CircleDot, Sparkles, Wind, Package } from "lucide-react";

export const siteConfig = {
  name: "CHRIS ZELVORA",
  tagline: "Professional Car Detailing Tools & Kits",
  description: "Premium car detailing tools, brushes, wash mitts, drying towels, wheel cleaning tools, polishing pads, and complete care kits for professional results.",
  url: "https://chriszelvora.com",
  email: "support@chriszelvora.com",
  phone: "",
  address: "340 400 S, Provo, UT 84606, Utah County, United States",
  companyName: "CHRIS ZELVORA INC",
  freeShippingThreshold: 75,
  returnWindowDays: 7,
  warrantyElectronics: 12,
  warrantyNonElectronics: 90,
};

export interface CategoryConfig {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export const productCategories: CategoryConfig[] = [
  {
    slug: "detailing-brushes",
    name: "Detailing Brushes",
    shortName: "Brushes",
    description: "Professional-grade brushes for every surface — leather, fabric, trim, and hard-to-reach areas.",
    icon: "Brush",
  },
  {
    slug: "wash-mitts-gloves",
    name: "Wash Mitts & Gloves",
    shortName: "Mitts & Gloves",
    description: "Scratch-free microfiber wash mitts, chenille gloves, and wash pads for a flawless finish.",
    icon: "Hand",
  },
  {
    slug: "drying-towels",
    name: "Drying Towels & Cloths",
    shortName: "Towels & Cloths",
    description: "Ultra-absorbent twisted loop, waffle weave, and plush microfiber drying towels.",
    icon: "Layers",
  },
  {
    slug: "wheel-cleaning",
    name: "Wheel Cleaning Tools",
    shortName: "Wheel Tools",
    description: "Specialized wheel brushes, barrel cleaners, and tire tools for showroom-quality wheels.",
    icon: "CircleDot",
  },
  {
    slug: "polishing-pads",
    name: "Polishing Tools & Pads",
    shortName: "Polishing & Pads",
    description: "Dual action polishers, backing plates, buffing pads, and applicator pads for paint perfection.",
    icon: "Sparkles",
  },
  {
    slug: "interior-cleaning",
    name: "Interior Cleaning Tools",
    shortName: "Interior Tools",
    description: "Crevice tools, vacuums, dusters, and specialized tools for interior detailing.",
    icon: "Wind",
  },
  {
    slug: "car-care-kits",
    name: "Car Care Tool Kits",
    shortName: "Care Kits",
    description: "Complete detailing bundles and curated tool sets for every need and budget.",
    icon: "Package",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  ...productCategories.map((c) => ({
    href: `/shop?category=${c.slug}`,
    label: c.shortName,
  })),
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const footerLinks = {
  shop: productCategories.map((c) => ({
    href: `/shop?category=${c.slug}`,
    label: c.name,
  })),
  company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact Us" },
    { href: "/faq", label: "FAQ" },
  ],
  policies: [
    { href: "/policies/shipping", label: "Shipping Policy" },
    { href: "/policies/returns", label: "Returns Policy" },
    { href: "/policies/refund", label: "Refund Policy" },
    { href: "/policies/privacy", label: "Privacy Policy" },
    { href: "/policies/terms", label: "Terms of Service" },
    { href: "/policies/warranty", label: "Warranty Policy" },
    { href: "/policies/cookie", label: "Cookie Policy" },
    { href: "/policies/prop65", label: "Prop 65 Warning" },
    { href: "/policies/accessibility", label: "Accessibility Statement" },
  ],
  compliance: [
    { href: "/policies/privacy", label: "Do Not Sell My Info" },
    { href: "/policies/prop65", label: "Prop 65 Warning" },
    { href: "/policies/cookie", label: "Cookie Policy" },
    { href: "/policies/accessibility", label: "Accessibility" },
  ],
};

export const iconMap: Record<string, typeof Brush> = {
  Brush,
  Hand,
  Layers,
  CircleDot,
  Sparkles,
  Wind,
  Package,
};
