"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart";

/**
 * The header cart link in its three placements, all fed by the live cart
 * context: "bar" (desktop navbar gold pill), "stacked" (mobile menu
 * outlined pill) and "icon" (mobile navbar icon with a count badge).
 * Before hydration the count reads 0, matching the server HTML.
 */
export default function CartLink({
  variant = "bar",
}: {
  variant?: "bar" | "stacked" | "icon";
}) {
  const { count } = useCart();
  const ariaLabel = `Cart, ${count} item${count === 1 ? "" : "s"}`;

  if (variant === "icon") {
    return (
      <Link
        href="/cart"
        aria-label={ariaLabel}
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-primary transition-colors duration-300 hover:bg-primary-soft"
      >
        <ShoppingCart className="h-5 w-5" aria-hidden="true" />
        {count > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold leading-none text-foreground">
            {count}
          </span>
        )}
      </Link>
    );
  }

  if (variant === "stacked") {
    return (
      <Link
        href="/cart"
        aria-label={ariaLabel}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream px-5 py-3 text-sm font-semibold text-cream transition duration-300 hover:bg-cream/10"
      >
        <ShoppingCart className="h-4 w-4" aria-hidden="true" />
        Cart ({count})
      </Link>
    );
  }

  return (
    <Link
      href="/cart"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-bold text-foreground transition duration-300 hover:bg-accent-soft hover:shadow-md"
    >
      <ShoppingCart className="h-4 w-4" aria-hidden="true" />
      Cart ({count})
    </Link>
  );
}
