import Link from "next/link";
export const metadata = { title: "Payments Opening Soon", robots: { index: false, follow: true } };
export default function ConfirmationPage() {
  return <div className="container-custom py-20 max-w-2xl text-center">
    <h1 className="text-3xl font-bold mb-5">Payments Opening Soon</h1>
    <p className="mb-8 text-[var(--color-text-muted)]">No order has been placed and no payment has been taken. Your cart remains available in this browser.</p>
    <Link href="/cart" className="btn-primary">Return to Your Cart</Link>
  </div>;
}
