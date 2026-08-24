import { Suspense } from "react";
import ShopContent from "./ShopContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop All Products",
  description: "Browse our complete collection of professional car detailing tools, brushes, mitts, towels, polishing pads, and care kits.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container-custom py-20 text-center">Loading products...</div>}>
      <ShopContent />
    </Suspense>
  );
}
