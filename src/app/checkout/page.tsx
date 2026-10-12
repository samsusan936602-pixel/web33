"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, ChevronLeft } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import PaymentIcons from "@/components/payment/PaymentIcons";

const steps = ["Contact", "Shipping", "Payment", "Review"];

export default function CheckoutPage() {
  const { items, isCartHydrated, setHydrated } = useCartStore();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    email: "", firstName: "", lastName: "", address: "", city: "", state: "", zip: "", country: "United States", phone: "",
  });

  useEffect(() => {
    setHydrated();
  }, [setHydrated]);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal >= siteConfig.freeShippingThreshold ? 0 : 7.99;
  const tax = 0;
  const total = subtotal + shipping + tax;

  const handleNext = () => {
    if (step < steps.length - 1) setStep(step + 1);

  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  if (!isCartHydrated) {
    return <div className="container-custom py-20 text-center text-[var(--color-text-muted)]">Loading...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="container-custom flex min-h-[41.25rem] max-w-2xl items-center justify-center py-14 text-center sm:py-16">
        <div className="w-full border border-[var(--color-border)] bg-white px-8 py-12 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">Checkout</p>
          <h1 className="mt-3 text-3xl font-bold text-[var(--color-primary)]" style={{ fontFamily: "var(--font-display)" }}>Your cart is empty</h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[var(--color-text-muted)]">Choose the tools you need, then return here when you&apos;re ready to check out.</p>
          <a href="/shop" className="btn-primary mt-7">Shop all tools</a>
        </div>
      </div>
    );
  }

  return (
    <div className="container-custom py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: "var(--font-display)" }}>Checkout</h1>

      {/* Steps */}
      <p className="mb-6 text-sm text-[var(--color-text-muted)]">Online payments are opening soon. You can review your cart and checkout details; no order or charge will be created.</p>
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i <= step ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-border)] text-[var(--color-text-muted)]"}`}>
              {i < step ? <Check size={16} /> : i + 1}
            </div>
            <span className={`text-sm font-medium ${i <= step ? "text-[var(--color-primary)]" : "text-[var(--color-text-muted)]"}`}>{s}</span>
            {i < steps.length - 1 && <ChevronRight size={16} className="text-[var(--color-border)]" />}
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Form */}
        <div className="md:col-span-2">
          <form onSubmit={(event) => { event.preventDefault(); handleNext(); }} className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="contact" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-lg font-bold mb-4">Contact Information</h2>
                  <div className="space-y-3">
                    <input type="email" aria-label="Email address" placeholder="Email address" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]" />
                    <input type="tel" aria-label="Phone number" placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]" />
                  </div>
                </motion.div>
              )}
              {step === 1 && (
                <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-lg font-bold mb-4">Shipping Address</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <input aria-label="First name" placeholder="First name" required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]" />
                    <input aria-label="Last name" placeholder="Last name" required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]" />
                    <input aria-label="Address" placeholder="Address" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="col-span-2 px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]" />
                    <input aria-label="City" placeholder="City" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]" />
                    <input aria-label="State" placeholder="State" required value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]" />
                    <input aria-label="ZIP code" placeholder="ZIP code" required value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className="px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]" />
                    <select aria-label="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]">
                      <option>United States</option>
                      <option>Canada</option>
                    </select>
                  </div>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div key="payment" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="text-lg font-bold mb-3">Payment Details</h2>
                  <PaymentIcons />
                  <p className="my-4 text-sm leading-6 text-[var(--color-text-muted)]">These payment options are displayed as a preview. Online payments are not yet available. Card details cannot be entered or saved.</p>
                  <fieldset disabled className="grid gap-4 sm:grid-cols-2 opacity-60">
                    <label className="sm:col-span-2 text-sm">Card number<input aria-label="Card number" disabled placeholder="•••• •••• •••• ••••" className="mt-2 w-full border rounded-lg p-3" /></label>
                    <label className="text-sm">Expiration date<input disabled placeholder="MM / YY" className="mt-2 w-full border rounded-lg p-3" /></label>
                    <label className="text-sm">Security code<input disabled placeholder="CVC" className="mt-2 w-full border rounded-lg p-3" /></label>
                    <label className="sm:col-span-2 text-sm">Name on card<input disabled placeholder="Available when payments open" className="mt-2 w-full border rounded-lg p-3" /></label>
                  </fieldset>
                </motion.div>
              )}
              {step === 3 && (
                <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-lg font-bold mb-4">Review Your Order</h2>
                  <div className="space-y-3 mb-4">
                    {items.map((item) => (
                      <div key={`${item.productId}-${item.variantId}`} className="flex justify-between text-sm">
                        <span>{item.title} ({item.variantTitle}) x{item.quantity}</span>
                        <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                  {form.email && (
                    <div className="text-sm text-[var(--color-text-muted)] mb-2"><strong>Email:</strong> {form.email}</div>
                  )}
                  {form.address && (
                    <div className="text-sm text-[var(--color-text-muted)] mb-2">
                      <strong>Ship to:</strong> {form.firstName} {form.lastName}, {form.address}, {form.city}, {form.state} {form.zip}
                    </div>
                  )}
                  <p className="text-xs text-[var(--color-text-muted)] mt-4">
                    Payments are not open yet. Your cart remains saved in this browser. No order has been submitted and nothing has been charged.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Buttons */}
            <div className="flex justify-between mt-6">
              {step > 0 ? (
                <button type="button" onClick={handleBack} className="btn-outline text-sm">
                  <ChevronLeft size={16} /> Back
                </button>
              ) : <div />}
              <button type="submit" disabled={step === steps.length - 1} className="btn-primary text-sm disabled:opacity-60 disabled:cursor-not-allowed">
                {step === steps.length - 1 ? "Payments Opening Soon" : step === 2 ? "Review Order" : "Continue"} <ChevronRight size={16} />
              </button>
            </div>
          </form>
        </div>

        {/* Summary */}
        <div>
          <div className="bg-white rounded-xl p-6 border border-[var(--color-border)] sticky top-24">
            <h2 className="text-sm font-bold mb-4 uppercase tracking-wider">Order Summary</h2>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between"><span className="text-[var(--color-text-muted)]">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--color-text-muted)]">Shipping</span><span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--color-text-muted)]">Tax (est.)</span><span>Calculated when payments open</span></div>
            </div>
            <div className="flex justify-between border-t border-[var(--color-border)] pt-4">
              <span className="font-bold">Estimated total</span>
              <span className="text-xl font-bold text-[var(--color-primary)]">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
