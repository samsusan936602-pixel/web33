"use client";

import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { productCategories, iconMap } from "@/config/site";
import { products } from "@/lib/data/products";
import ProductCard from "@/components/product/ProductCard";
import Link from "next/link";

export default function ShopContent() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "all";

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const activeCat = productCategories.find((c) => c.slug === activeCategory);

  return (
    <div className="container-custom py-10 sm:py-12">
      <nav className="text-sm text-[var(--color-text-muted)] mb-6">
        <Link href="/" className="hover:text-[var(--color-primary)]">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-[var(--color-primary)]">Shop</Link>
        {activeCat && (
          <>
            <span className="mx-2">/</span>
            <span className="text-[var(--color-primary)] font-medium">{activeCat.name}</span>
          </>
        )}
      </nav>

      <div className="mb-9 max-w-2xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">Detailing tools</p>
        <h1 className="mb-3 text-3xl font-bold md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          {activeCat ? activeCat.name : "All Products"}
        </h1>
        <p className="text-[var(--color-text-muted)]">
          {activeCat ? activeCat.description : "Browse our complete collection of professional detailing tools and kits."}
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-10 flex flex-wrap gap-2">
        <Link
          href="/shop"
          className={`border px-4 py-2 text-sm font-medium transition-colors ${
            activeCategory === "all"
              ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
              : "border-[var(--color-border)] bg-white hover:border-[var(--color-primary)]"
          }`}
        >
          All ({products.length})
        </Link>
        {productCategories.map((cat) => {
          const count = products.filter((p) => p.category === cat.slug).length;
          const Icon = iconMap[cat.icon];
          return (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className={`flex items-center gap-2 border px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat.slug
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                  : "border-[var(--color-border)] bg-white hover:border-[var(--color-primary)]"
              }`}
            >
              {Icon && <Icon size={16} />}
              {cat.shortName} ({count})
            </Link>
          );
        })}
      </div>

      {/* Product Grid */}
      <motion.div
        layout
        className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4"
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-[var(--color-text-muted)] mb-4">No products found in this category.</p>
          <Link href="/shop" className="btn-primary">View All Products</Link>
        </div>
      )}
    </div>
  );
}
