import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/catalog/types";
import ProductVisual from "./ProductVisual";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex w-full min-w-44 flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl">
      <ProductVisual name={product.name} image={product.image} />
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="font-bold text-primary-dark transition-colors duration-300 group-hover:text-primary">{product.name}</h3>
        {product.urduName && (
          <p lang="ur" dir="rtl" className="font-urdu leading-[2]">
            {product.urduName}
          </p>
        )}
        <p className="text-sm text-muted">{product.shortBenefit}</p>
        <p className="mt-auto pt-2 font-bold text-primary">
          Rs. {product.price} / {product.unit}
        </p>
        <Link
          href={`/products/${product.slug}`}
          className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-center text-sm font-semibold text-surface transition duration-300 hover:bg-primary-light hover:shadow-md"
        >
          View Details
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
