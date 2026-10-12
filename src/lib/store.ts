"use client";

import { create } from "zustand";
import { persist, type PersistStorage, type StorageValue } from "zustand/middleware";
import type { CartItem, ToastMessage } from "./types";
import { generateId } from "./utils";

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  toasts: ToastMessage[];
  isCartHydrated: boolean;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  setHydrated: () => void;
  addToast: (message: string, type?: "success" | "error" | "info") => void;
  removeToast: (id: string) => void;
}

const cartStorage: PersistStorage<CartState> = {
  getItem: (name) => {
    if (typeof window === "undefined") return null;

    try {
      const raw = window.localStorage.getItem(name);
      return raw ? (JSON.parse(raw) as StorageValue<CartState>) : null;
    } catch {
      // A partial/corrupt browser cache must not prevent the storefront from rendering.
      try { window.localStorage.removeItem(name); } catch {}
      return null;
    }
  },
  setItem: (name, value) => {
    if (typeof window !== "undefined") {
      try { window.localStorage.setItem(name, JSON.stringify(value)); } catch { /* Keep cart usable in memory when storage is blocked. */ }
    }
  },
  removeItem: (name) => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(name);
    }
  },
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,
      toasts: [],
      isCartHydrated: false,

      addItem: (item, quantity = 1) => {
        const existing = get().items.find(
          (i) => i.productId === item.productId && i.variantId === item.variantId
        );
        if (existing) {
          set((state) => ({
            items: state.items.map((i) =>
              i.productId === item.productId && i.variantId === item.variantId
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          }));
        } else {
          set((state) => ({
            items: [...state.items, { ...item, quantity }],
          }));
        }
        get().addToast("Item added to cart", "success");
      },

      removeItem: (productId, variantId) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.variantId === variantId)
          ),
        }));
        get().addToast("Item removed from cart", "info");
      },

      updateQuantity: (productId, variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId && i.variantId === variantId
              ? { ...i, quantity }
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      setHydrated: () => set({ isCartHydrated: true }),

      addToast: (message, type = "success") => {
        const id = generateId();
        set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
        setTimeout(() => {
          get().removeToast(id);
        }, 3000);
      },

      removeToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      },
    }),
    {
      name: "chriszelvora-cart",
      storage: cartStorage,
      partialize: (state) => ({ items: state.items }) as CartState,
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);
