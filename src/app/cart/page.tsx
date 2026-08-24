"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export default function CartPage() {
  const { items, updateQuantity, removeItem, isCartHydrated, setHydrated } = useCartStore();

  useEffect(() => {
    setHydrated();
  }, [setHydrated]);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const remaining = Math.max(0, siteConfig.freeShippingThreshold - subtotal);
  const percentage = Math.min(100, (subtotal / siteConfig.freeShippingThreshold) * 100);

  if (!isCartHydrated) {
    return <div className="container-custom py-20 text-center text-[var(--color-text-muted)]">Loading cart...</div>;
  }

  return (
    <div className="container-custom py-8">
      {items.length === 0 ? (
        <div className="mx-auto flex min-h-[41.25rem] max-w-2xl items-center justify-center py-14 text-center sm:py-16">
          <div className="w-full border border-[var(--color-border)] bg-white px-8 py-12 shadow-sm">
            <ShoppingBag size={44} className="mx-auto mb-5 text-[var(--color-primary)]" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">Shopping cart</p>
            <h1 className="mt-3 text-3xl font-bold text-[var(--color-primary)]" style={{ fontFamily: "var(--font-display)" }}>Your cart is empty</h1>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[var(--color-text-muted)]">Browse by task, choose the tools that fit your routine, and add them here when you&apos;re ready.</p>
            <Link href="/shop" className="btn-primary mt-7">Shop all tools</Link>
          </div>
        </div>
      ) : (
        <>
          <h1 className="mb-8 text-3xl font-bold md:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
            Shopping Cart
          </h1>
          <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2">
            {/* Free shipping bar */}
            <div className="bg-white rounded-xl p-4 border border-[var(--color-border)] mb-4">
              {remaining > 0 ? (
                <p className="text-sm text-[var(--color-text-muted)] mb-2">
                  Add <span className="font-bold text-[var(--color-primary)]">{formatPrice(remaining)}</span> more for FREE shipping!
                </p>
              ) : (
                <p className="text-sm font-bold text-[var(--color-primary)] mb-2">
                  FREE shipping unlocked!
                </p>
              )}
              <div className="w-full h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
                <div className="h-full bg-[var(--color-accent)] transition-all duration-300" style={{ width: `${percentage}%` }} />
              </div>
            </div>

            <div className="space-y-3">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variantId}`} className="flex gap-4 bg-white rounded-xl p-4 border border-[var(--color-border)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.slug}`}>
                      <h3 className="font-semibold hover:text-[var(--color-primary)] transition-colors">{item.title}</h3>
                    </Link>
                    <p className="text-sm text-[var(--color-text-muted)]">{item.variantTitle}</p>
                    <p className="font-bold text-[var(--color-primary)] mt-1">{formatPrice(item.price)}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-[var(--color-border)] rounded-lg">
                        <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)} className="p-2 hover:bg-[var(--color-background)]">
                          <Minus size={14} />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)} className="p-2 hover:bg-[var(--color-background)]">
                          <Plus size={14} />
                        </button>
                      </div>
                      <button onClick={() => removeItem(item.productId, item.variantId)} className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1">
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-xl p-6 border border-[var(--color-border)] sticky top-24">
              <h2 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-display)" }}>Order Summary</h2>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-muted)]">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-muted)]">Shipping</span>
                  <span className="font-medium">{remaining > 0 ? "Calculated at checkout" : "FREE"}</span>
                </div>
              </div>
              <div className="flex justify-between border-t border-[var(--color-border)] pt-4 mb-6">
                <span className="font-bold">Total</span>
                <span className="text-2xl font-bold text-[var(--color-primary)]">{formatPrice(subtotal)}</span>
              </div>
              <Link href="/checkout" className="btn-accent w-full mb-3">
                Proceed to Checkout <ArrowRight size={18} />
              </Link>
              <Link href="/shop" className="btn-outline w-full text-sm">Continue Shopping</Link>
            </div>
          </div>
          </div>
        </>
      )}
    </div>
  );
}
