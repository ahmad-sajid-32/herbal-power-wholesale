"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Lock,
  ShieldCheck,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Product } from "@/lib/catalog/types";
import { useCart } from "@/lib/cart";
import copy from "@/data/cart.json";
import QuantityStepper from "./QuantityStepper";
import Reveal from "./Reveal";

const formatRs = (n: number): string => `Rs ${n.toLocaleString("en-US")}`;

const trustIcons: Record<string, LucideIcon> = {
  "badge-check": BadgeCheck,
  "shield-check": ShieldCheck,
  lock: Lock,
};

const ROW_GRID =
  "md:grid md:grid-cols-[minmax(0,1fr)_96px_150px_104px_40px] md:items-center md:gap-4";

/**
 * Cart page (Prototype A): classic items table in a white card plus the
 * deep-green order summary. All figures are computed live from the cart
 * context joined with adapter product data — nothing is hardcoded. The
 * empty state only renders after hydration, so a filled cart stored in
 * the browser never flashes "empty" on load.
 */
export default function CartView({ products }: { products: Product[] }) {
  const { items, hydrated, setQty, remove, clear } = useCart();

  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const lines = items
    .map((item) => {
      const product = bySlug.get(item.slug);
      return product ? { item, product } : null;
    })
    .filter((l): l is { item: (typeof items)[number]; product: Product } => l !== null);

  const pieces = lines.reduce((sum, l) => sum + l.item.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.item.qty, 0);
  const filled = hydrated && lines.length > 0;

  const subline = filled
    ? `${lines.length} product${lines.length === 1 ? "" : "s"} · ${pieces} piece${pieces === 1 ? "" : "s"}`
    : copy.bannerSubline;

  return (
    <div>
      {/* Banner */}
      <section className="page-hero">
        <div className="w-full px-4 py-10 sm:px-6 sm:py-12 lg:px-10 2xl:px-16">
          <Reveal>
            <h1 className="font-serif text-4xl font-bold text-cream sm:text-5xl">{copy.title}</h1>
            <div aria-hidden="true" className="mt-4 h-[3px] w-44 rounded-full bg-accent" />
            <p aria-live="polite" className="mt-4 max-w-2xl font-medium text-cream/85">
              {subline}
            </p>
          </Reveal>
        </div>
      </section>

      <div className="w-full px-4 py-10 sm:px-6 lg:px-10 lg:py-12 2xl:px-16">
        {!hydrated ? (
          <p className="py-16 text-center font-medium text-muted">{copy.loadingText}</p>
        ) : lines.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center py-14 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-soft">
              <ShoppingCart className="h-9 w-9 text-primary" aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-serif text-2xl font-bold text-primary-dark sm:text-3xl">
              {copy.empty.heading}
            </h2>
            <p className="mt-3 max-w-md text-muted">{copy.empty.text}</p>
            <Link
              href={copy.empty.ctaHref}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-surface shadow-md transition duration-300 hover:bg-primary-light hover:shadow-lg"
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              {copy.empty.ctaLabel}
            </Link>
          </div>
        ) : (
          /* Filled cart */
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
            {/* Items card */}
            <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-7">
              <div
                aria-hidden="true"
                className={`${ROW_GRID} hidden border-b border-border pb-3 text-xs font-bold uppercase tracking-wider text-muted md:grid`}
              >
                <span>{copy.table.product}</span>
                <span>{copy.table.price}</span>
                <span>{copy.table.quantity}</span>
                <span className="text-right">{copy.table.total}</span>
                <span />
              </div>

              <ul className="divide-y divide-border">
                {lines.map(({ item, product }) => (
                  <li key={item.slug} className={`${ROW_GRID} flex flex-col gap-3 py-5`}>
                    {/* Product cell */}
                    <div className="flex min-w-0 items-center gap-4">
                      <Link
                        href={`/products/${product.slug}`}
                        className="shrink-0"
                        aria-label={`View details of ${product.name}`}
                      >
                        {product.image ? (
                          // eslint-disable-next-line @next/next/no-img-element -- catalog images are CMS-managed paths served from /public
                          <img
                            src={product.image}
                            alt=""
                            className="h-20 w-20 rounded-xl border border-border object-cover"
                          />
                        ) : (
                          <span className="flex h-20 w-20 items-center justify-center rounded-xl border border-border bg-primary-soft font-serif text-lg font-bold text-primary">
                            {product.name.replace("Herbal ", "").slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </Link>
                      <div className="min-w-0">
                        <Link
                          href={`/products/${product.slug}`}
                          className="font-semibold text-primary-dark transition-colors duration-300 hover:text-primary"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-0.5 text-sm text-muted">
                          {product.category} · {product.size}
                        </p>
                      </div>
                    </div>

                    {/* Price / stepper / total / remove — one row beneath on mobile */}
                    <div className="flex items-center justify-between gap-3 md:contents">
                      <span className="font-medium text-primary-dark">
                        {formatRs(product.price)}
                      </span>
                      <QuantityStepper
                        size="md"
                        value={item.qty}
                        onChange={(next) => setQty(item.slug, next)}
                        label={`Quantity for ${product.name}`}
                      />
                      <span className="font-bold text-primary-dark md:text-right">
                        {formatRs(product.price * item.qty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => remove(item.slug)}
                        aria-label={`Remove ${product.name} from cart`}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition duration-300 hover:bg-danger/10 hover:text-danger"
                      >
                        <Trash2 className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-1.5 font-semibold text-primary transition-colors duration-300 hover:text-primary-light"
                >
                  <ArrowLeft
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  {copy.continueShoppingLabel}
                </Link>
                <button
                  type="button"
                  onClick={clear}
                  className="font-semibold text-muted transition-colors duration-300 hover:text-danger"
                >
                  {copy.clearCartLabel}
                </button>
              </div>
            </div>

            {/* Order summary */}
            <aside className="rounded-3xl bg-primary-dark p-6 text-cream shadow-lg sm:p-7 lg:sticky lg:top-6">
              <h2 className="font-serif text-2xl font-bold">{copy.summary.title}</h2>
              <dl className="mt-6 space-y-3.5">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-cream/85">{copy.summary.subtotalLabel}</dt>
                  <dd className="font-semibold">{formatRs(subtotal)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-cream/85">{copy.summary.piecesLabel}</dt>
                  <dd className="font-semibold">{pieces}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-cream/85">{copy.summary.deliveryLabel}</dt>
                  <dd className="text-right font-medium">{copy.summary.deliveryNote}</dd>
                </div>
              </dl>
              <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-cream/15 pt-5">
                <span className="font-semibold">{copy.summary.totalLabel}</span>
                <span className="text-3xl font-extrabold text-accent">{formatRs(subtotal)}</span>
              </div>
              <Link
                href={copy.summary.checkoutHref}
                className="mt-6 block rounded-full bg-accent py-3.5 text-center font-bold text-primary-dark shadow-md transition duration-300 hover:bg-accent-soft hover:shadow-lg"
              >
                {copy.summary.checkoutLabel}
              </Link>
              <p className="mt-4 text-center text-sm text-cream/75">{copy.summary.checkoutNote}</p>
              <ul className="mt-6 space-y-3 border-t border-cream/15 pt-5">
                {copy.summary.trust.map((row) => {
                  const Icon = trustIcons[row.icon] ?? BadgeCheck;
                  return (
                    <li key={row.label} className="flex items-center gap-2.5 text-sm font-medium">
                      <Icon className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                      {row.label}
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
