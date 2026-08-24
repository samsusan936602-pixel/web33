import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Confirmed",
};

export default function ConfirmationPage() {
  const orderNumber = `DF-${Date.now().toString().slice(-8)}`;

  return (
    <div className="container-custom py-16 max-w-2xl text-center">
      <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 size={48} className="text-green-600" />
      </div>
      <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: "var(--font-display)" }}>
        Order Confirmed!
      </h1>
      <p className="text-[var(--color-text-muted)] mb-2">Thank you for your purchase.</p>
      <p className="text-[var(--color-text-muted)] mb-8">
        Your order number is <span className="font-bold text-[var(--color-primary)]">{orderNumber}</span>
      </p>
      <div className="bg-white rounded-xl p-6 border border-[var(--color-border)] mb-8 text-left">
        <h2 className="font-bold mb-3">What happens next?</h2>
        <ol className="space-y-2 text-sm text-[var(--color-text-muted)]">
          <li>1. You will receive a confirmation email shortly.</li>
          <li>2. Your order will be processed within 1-2 business days.</li>
          <li>3. You will receive tracking information once shipped.</li>
          <li>4. Delivery typically takes 3-5 business days.</li>
        </ol>
      </div>
      <Link href="/shop" className="btn-primary">Continue Shopping</Link>
    </div>
  );
}
