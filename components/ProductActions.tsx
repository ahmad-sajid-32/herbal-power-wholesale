"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Minus, Plus, ShoppingCart } from "lucide-react";

/**
 * Buy-panel actions for the product detail page (Prototype A): a quantity
 * stepper (local UI state only — there is no cart logic behind it yet),
 * Add to Cart → /cart, and Find a Store → /find-a-store.
 */
export default function ProductActions({ productName }: { productName: string }) {
  const [qty, setQty] = useState(1);
  const decrease = () => setQty((q) => Math.max(1, q - 1));
  const increase = () => setQty((q) => Math.min(999, q + 1));

  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      <div
        role="group"
        aria-label={`Quantity for ${productName}`}
        className="inline-flex items-center rounded-full border border-border bg-surface"
      >
        <button
          type="button"
          onClick={decrease}
          disabled={qty <= 1}
          aria-label="Decrease quantity"
          className="flex h-12 w-11 items-center justify-center rounded-full text-primary transition duration-300 hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <span aria-live="polite" className="w-10 text-center text-lg font-bold text-primary-dark">
          <span className="sr-only">Quantity:</span>
          {qty}
        </span>
        <button
          type="button"
          onClick={increase}
          disabled={qty >= 999}
          aria-label="Increase quantity"
          className="flex h-12 w-11 items-center justify-center rounded-full text-primary transition duration-300 hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <Link
        href="/cart"
        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-foreground shadow-md transition duration-300 hover:bg-accent-soft hover:shadow-lg"
      >
        <ShoppingCart className="h-5 w-5" aria-hidden="true" />
        Add to Cart
      </Link>

      <Link
        href="/find-a-store"
        className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-6 py-[10px] font-bold text-primary transition duration-300 hover:bg-primary hover:text-surface"
      >
        <MapPin className="h-5 w-5" aria-hidden="true" />
        Find a Store
      </Link>
    </div>
  );
}
