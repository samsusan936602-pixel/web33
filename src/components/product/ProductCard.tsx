"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/lib/store";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const firstAvailable = product.variants.find((v) => v.available) ?? product.variants[0];

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: firstAvailable.price,
      image: product.images[0],
      variantId: firstAvailable.id,
      variantTitle: firstAvailable.title,
    });
    openCart();
  };

  return (
    <div
      className="group flex h-full flex-col overflow-hidden border-t border-[var(--color-primary)] bg-transparent"
    >
      <Link href={`/product/${product.slug}`} className="block flex-shrink-0">
        <div className="relative aspect-[4/4.35] overflow-hidden bg-[var(--color-surface)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
            loading="lazy"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <Link href={`/product/${product.slug}`} className="block">
          <h3 className="min-h-[2.7rem] text-sm font-bold leading-snug text-[var(--color-primary)] transition-colors group-hover:text-[var(--color-accent-dark)]">
            {product.title}
          </h3>
        </Link>
        <p className="mb-4 line-clamp-2 min-h-[2rem] text-xs leading-relaxed text-[var(--color-text-muted)]">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-[var(--color-border)] pt-3">
          <span className="text-base font-bold text-[var(--color-primary)]">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={handleAddToCart}
            className="flex h-9 w-9 items-center justify-center border border-[var(--color-primary)] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
            aria-label="Add to cart"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
