"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Truck, RotateCcw, Shield } from "lucide-react";
import type { Product, CategoryConfig } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/lib/store";
import { siteConfig } from "@/config/site";
import ProductGallery from "@/components/product/ProductGallery";
import VariantSelector from "@/components/product/VariantSelector";
import ProductCard from "@/components/product/ProductCard";

interface Props {
  product: Product;
  category?: CategoryConfig;
  related: Product[];
}

export default function ProductDetail({ product, category, related }: Props) {
  const firstAvailable = product.variants.find((v) => v.available) ?? product.variants[0];
  const [selectedVariant, setSelectedVariant] = useState(firstAvailable);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: selectedVariant.price,
      image: product.images[0],
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
    });
    openCart();
  };

  return (
    <div className="container-custom py-12 sm:py-16">
      {/* Breadcrumb */}
      <nav className="text-sm text-[var(--color-text-muted)] mb-6">
        <Link href="/" className="hover:text-[var(--color-primary)]">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-[var(--color-primary)]">Shop</Link>
        {category && (
          <>
            <span className="mx-2">/</span>
            <Link href={`/shop?category=${category.slug}`} className="hover:text-[var(--color-primary)]">{category.name}</Link>
          </>
        )}
        <span className="mx-2">/</span>
        <span className="text-[var(--color-primary)] font-medium">{product.title}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ProductGallery images={product.images} alt={product.title} />
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {category && (
            <Link href={`/shop?category=${category.slug}`} className="text-sm font-semibold text-[var(--color-accent)] uppercase tracking-wider">
              {category.name}
            </Link>
          )}
          <h1 className="text-2xl md:text-3xl font-bold mt-1 mb-3" style={{ fontFamily: "var(--font-display)" }}>
            {product.title}
          </h1>
          <p className="text-3xl font-bold text-[var(--color-primary)] mb-4">
            {formatPrice(selectedVariant.price)}
          </p>
          <div className="rich-content mb-6">
            <p className="text-[var(--color-text-muted)] leading-relaxed">{product.description}</p>
          </div>

          {/* Variants */}
          <div className="mb-6">
            <VariantSelector
              variants={product.variants}
              selectedId={selectedVariant.id}
              onSelect={setSelectedVariant}
            />
          </div>

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            disabled={!selectedVariant.available}
            className="btn-accent w-full text-base mb-4"
          >
            <ShoppingBag size={20} />
            {selectedVariant.available ? "Add to Cart" : "Unavailable"}
          </button>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-[var(--color-border)]">
            <div className="flex flex-col items-center text-center">
              <Truck size={22} className="text-[var(--color-primary)] mb-1" />
              <span className="text-xs font-medium">Free Shipping ${siteConfig.freeShippingThreshold}+</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <RotateCcw size={22} className="text-[var(--color-primary)] mb-1" />
              <span className="text-xs font-medium">{siteConfig.returnWindowDays}-Day Returns</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <Shield size={22} className="text-[var(--color-primary)] mb-1" />
              <span className="text-xs font-medium">90-Day / 1-Year Warranty</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[var(--color-primary)]">
            <Link href="/policies/shipping" className="underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:text-[var(--color-accent)]">
              Shipping details
            </Link>
            <Link href="/policies/returns" className="underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:text-[var(--color-accent)]">
              Return policy
            </Link>
            <Link href="/policies/warranty" className="underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:text-[var(--color-accent)]">
              Warranty coverage
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-display)" }}>
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
