import Link from "next/link"; import type {Product} from "@/lib/catalog/types"; import ProductVisual from "./ProductVisual";
export default function ProductCard({product}:{product:Product}){
 return <article className="flex min-w-44 flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
  <ProductVisual name={product.name} image={product.image}/><div className="flex flex-1 flex-col gap-1 p-3">
  <h3 className="font-bold text-primary-dark">{product.name}</h3>{product.urduName&&<p lang="ur" dir="rtl" className="font-urdu leading-[2]">{product.urduName}</p>}
  <p className="text-sm text-muted">{product.shortBenefit}</p>
  <p className="mt-auto pt-2 font-bold text-primary">Rs. {product.price} / {product.unit}</p>
  <Link href={`/products/${product.slug}`} className="mt-2 rounded-full bg-primary px-4 py-2 text-center text-sm font-semibold text-surface">View Details</Link>
  </div></article>;
}
