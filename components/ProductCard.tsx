import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/catalog/types";
import CardDetails from "./CardDetails";

const stockLabel: Record<Product["stockStatus"], string> = {
  "in-stock": "In Stock",
  "low-stock": "Low Stock",
  "out-of-stock": "Out of Stock",
};

const stockPill: Record<Product["stockStatus"], string> = {
  "in-stock": "bg-primary-dark/45 text-surface backdrop-blur-sm",
  "low-stock": "bg-accent/90 text-primary-dark",
  "out-of-stock": "bg-danger/90 text-surface",
};

/**
 * Full-bleed image card: the product photo IS the card background, with a
 * deep-green gradient overlay at the bottom carrying the details in white.
 * The details fade up from below when the card scrolls into view
 * (see CardDetails). Used by the home grid and the /products catalog.
 *
 * Variants: "grid" (default) is the standard tall card used by the home grid,
 * the /products catalog and related products. "carousel" is a visibly shorter
 * card used only by the home-page ProductCarousel (Ahmad asked for lower card
 * heights there, Dec 2026); every other class is identical.
 */
export default function ProductCard({
  product,
  index = 0,
  variant = "grid",
  linkTabIndex,
}: {
  product: Product;
  index?: number;
  variant?: "grid" | "carousel";
  /** Set to -1 for duplicate carousel copies so keyboard focus skips them. */
  linkTabIndex?: number;
}) {
  const aspectClass =
    variant === "carousel" ? "aspect-[4/5] sm:aspect-[5/6] lg:aspect-[10/13]" : "aspect-[3/4.8] sm:aspect-[4/4.6]";
  const initials = product.name
    .replace("Herbal ", "")
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("");
  return (
    <Link
      href={`/products/${product.slug}`}
      tabIndex={linkTabIndex}
      aria-label={`View details of ${product.name}`}
      className={`group relative block ${aspectClass} w-full min-w-0 overflow-hidden rounded-2xl bg-primary-dark shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl`}
    >
      {product.image ? (
        // eslint-disable-next-line @next/next/no-img-element -- catalog images are CMS-managed paths served from /public
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
      ) : (
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-primary-soft">
          <svg viewBox="0 0 48 64" className="h-32" role="img" aria-label={`${product.name} bottle placeholder`}>
            <rect x="16" y="2" width="16" height="10" rx="2" fill="var(--primary)" />
            <rect x="8" y="12" width="32" height="50" rx="6" fill="var(--surface)" stroke="var(--primary)" />
            <text x="24" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--primary)">
              {initials}
            </text>
          </svg>
        </span>
      )}

      {/* Bottom gradient overlay carrying the details; deepens slightly on hover */}
      <span aria-hidden="true" className="card-overlay absolute inset-0" />
      <span aria-hidden="true" className="absolute inset-0 bg-primary-dark opacity-0 transition-opacity duration-500 group-hover:opacity-25" />

      {/* Glass chips over the image */}
      <span className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
        <span className="max-w-[58%] truncate whitespace-nowrap rounded-full bg-primary-dark/45 px-2.5 py-1 text-[11px] font-semibold text-surface backdrop-blur-sm">
          {product.category}
        </span>
        <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${stockPill[product.stockStatus]}`}>
          {stockLabel[product.stockStatus]}
        </span>
      </span>

      {/* Details on the overlay — fade up from below on scroll into view */}
      <CardDetails delay={(index % 4) * 70} className="absolute inset-x-0 bottom-0 block p-4">
        <h3 className="text-base font-bold leading-snug text-surface sm:text-lg">{product.name}</h3>
        {product.urduName && (
          <p lang="ur" dir="rtl" className="font-urdu leading-[1.9] text-surface/85">
            {product.urduName}
          </p>
        )}
        <p className="mt-1 line-clamp-2 text-[13px] text-surface/75 sm:text-sm">{product.shortBenefit}</p>
        <span className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <span className="font-bold text-accent">
            Rs. {product.price} / {product.unit}
          </span>
          <span className="text-xs text-surface/70">MOQ {product.moq} pcs</span>
          {product.size && <span className="hidden text-xs text-surface/70 sm:inline">{product.size}</span>}
        </span>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-accent">
          View Details
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </CardDetails>
    </Link>
  );
}
