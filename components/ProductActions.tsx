"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, MapPin, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart";
import QuantityStepper from "./QuantityStepper";

/**
 * Buy-panel actions for the product detail page (Prototype A): the shared
 * quantity stepper, an Add to Cart button that writes to the real cart
 * context (with a brief "Added" confirmation + View Cart link), and
 * Find a Store → /find-a-store.
 */
export default function ProductActions({
  slug,
  productName,
}: {
  slug: string;
  productName: string;
}) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const timer = useRef<number | null>(null);
  const { add } = useCart();

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const handleAdd = () => {
    add(slug, qty);
    setAdded(true);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      <QuantityStepper
        value={qty}
        onChange={setQty}
        label={`Quantity for ${productName}`}
      />

      <button
        type="button"
        onClick={handleAdd}
        className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold shadow-md transition duration-300 hover:shadow-lg ${
          added
            ? "bg-primary text-surface hover:bg-primary-light"
            : "bg-accent text-foreground hover:bg-accent-soft"
        }`}
      >
        {added ? (
          <Check className="h-5 w-5" aria-hidden="true" />
        ) : (
          <ShoppingCart className="h-5 w-5" aria-hidden="true" />
        )}
        {added ? "Added to Cart" : "Add to Cart"}
      </button>

      {added && (
        <Link
          href="/cart"
          className="font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-300 hover:text-primary-light"
        >
          View Cart
        </Link>
      )}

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
