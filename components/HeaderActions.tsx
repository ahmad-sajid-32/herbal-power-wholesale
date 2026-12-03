import Link from "next/link";
import { ShoppingCart, UserRound } from "lucide-react";

/**
 * The Practitioner Portal + Cart actions, shared by the desktop navbar
 * ("bar" — side-by-side pills) and the mobile menu ("stacked" — full-width
 * pills in the prototype's gold / outlined-cream treatment).
 */
export default function HeaderActions({ variant = "bar" }: { variant?: "bar" | "stacked" }) {
  if (variant === "stacked") {
    return (
      <div className="flex w-full flex-col gap-3">
        <Link
          href="/portal"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-foreground transition duration-300 hover:bg-accent-soft"
        >
          <UserRound className="h-4 w-4" aria-hidden="true" />
          Practitioner Portal
        </Link>
        <Link
          href="/cart"
          aria-label="Cart, 0 items"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream px-5 py-3 text-sm font-semibold text-cream transition duration-300 hover:bg-cream/10"
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          Cart (0)
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/portal"
        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-surface transition duration-300 hover:bg-primary-light hover:shadow-md"
      >
        <UserRound className="h-4 w-4" aria-hidden="true" />
        Practitioner Portal
      </Link>
      <Link
        href="/cart"
        aria-label="Cart, 0 items"
        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-bold text-foreground transition duration-300 hover:bg-accent-soft hover:shadow-md"
      >
        <ShoppingCart className="h-4 w-4" aria-hidden="true" />
        Cart (0)
      </Link>
    </div>
  );
}
