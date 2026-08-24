"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export default function CartDrawer() {
  const { isCartOpen, closeCart, items, updateQuantity, removeItem } = useCartStore();

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const { remaining, percentage } = (() => {
    const r = Math.max(0, siteConfig.freeShippingThreshold - subtotal);
    const p = Math.min(100, (subtotal / siteConfig.freeShippingThreshold) * 100);
    return { remaining: r, percentage: p };
  })();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] overlay-backdrop"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: "50%" }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: "50%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
              <h2 className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
                Your Cart ({items.length})
              </h2>
              <button onClick={closeCart} className="p-1 hover:text-[var(--color-accent)] transition-colors">
                <X size={22} />
              </button>
            </div>

            {/* Free shipping bar */}
            {items.length > 0 && (
              <div className="px-4 py-3 bg-[var(--color-background)]">
                {remaining > 0 ? (
                  <p className="text-xs text-[var(--color-text-muted)] mb-1">
                    Add {formatPrice(remaining)} more for FREE shipping!
                  </p>
                ) : (
                  <p className="text-xs text-[var(--color-primary)] font-semibold mb-1">
                    You&apos;ve unlocked FREE shipping!
                  </p>
                )}
                <div className="w-full h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--color-accent)] transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="max-h-[50vh] overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-[var(--color-text-muted)] mb-4">Your cart is empty</p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="btn-primary text-sm"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.variantId}`} className="flex gap-3">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[var(--color-background)] flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold truncate">{item.title}</h3>
                        <p className="text-xs text-[var(--color-text-muted)]">{item.variantTitle}</p>
                        <p className="text-sm font-bold text-[var(--color-primary)]">{formatPrice(item.price)}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                            className="p-1 rounded hover:bg-[var(--color-background)]"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                            className="p-1 rounded hover:bg-[var(--color-background)]"
                          >
                            <Plus size={14} />
                          </button>
                          <button
                            onClick={() => removeItem(item.productId, item.variantId)}
                            className="p-1 ml-2 text-red-500 hover:bg-red-50 rounded"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[var(--color-border)] p-4">
                <div className="flex justify-between mb-3">
                  <span className="text-sm text-[var(--color-text-muted)]">Subtotal</span>
                  <span className="text-lg font-bold">{formatPrice(subtotal)}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="btn-accent w-full mb-2"
                >
                  Checkout
                </Link>
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="btn-outline w-full text-sm"
                >
                  View Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
