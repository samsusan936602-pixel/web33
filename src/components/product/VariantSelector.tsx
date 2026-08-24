"use client";

import type { ProductVariant } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

interface Props {
  variants: ProductVariant[];
  selectedId: string;
  onSelect: (variant: ProductVariant) => void;
}

export default function VariantSelector({ variants, selectedId, onSelect }: Props) {
  return (
    <div>
      <label className="text-sm font-semibold mb-2 block">Select Variant</label>
      <div className="flex flex-col gap-2">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => variant.available && onSelect(variant)}
            disabled={!variant.available}
            className={`flex items-center justify-between px-4 py-3 rounded-lg border-2 transition-all ${
              selectedId === variant.id
                ? "border-[var(--color-primary)] bg-[var(--color-background)]"
                : "border-[var(--color-border)] hover:border-[var(--color-primary)]"
            } ${!variant.available ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
          >
            <span className="text-sm font-medium">{variant.title}</span>
            <span className="text-sm font-bold">
              {variant.available ? formatPrice(variant.price) : "Unavailable"}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
