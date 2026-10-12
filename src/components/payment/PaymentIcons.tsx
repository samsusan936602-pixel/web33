const paymentMethods = [
  { name: "Visa", file: "visa" },
  { name: "Mastercard", file: "mastercard" },
  { name: "American Express", file: "americanexpress" },
  { name: "PayPal", file: "paypal" },
  { name: "Apple Pay", file: "applepay" },
  { name: "Google Pay", file: "googlepay" },
  { name: "Discover", file: "discover" },
] as const;

type PaymentIconsProps = {
  cardOnly?: boolean;
};

export default function PaymentIcons({ cardOnly = false }: PaymentIconsProps) {
  const visibleMethods = cardOnly
    ? paymentMethods.filter((method) => ["visa", "mastercard", "americanexpress", "discover"].includes(method.file))
    : paymentMethods;

  return (
    <div className={`flex flex-wrap items-center ${cardOnly ? "justify-start gap-2" : "gap-1.5 sm:gap-2"}`} role="group" aria-label="Payment methods preview — payments not yet available">
      {visibleMethods.map((method) => (
        // SVG brand assets are sourced from Simple Icons and kept locally for reliable rendering.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={method.file}
          src={`/images/payments/${method.file}.svg`}
          alt={method.name}
          className={`payment-logo shrink-0 rounded-sm bg-white p-1 ${cardOnly ? "h-7 w-12 sm:h-8 sm:w-[52px]" : "h-6 w-10 sm:h-7 sm:w-[42px]"}`}
        />
      ))}
    </div>
  );
}
