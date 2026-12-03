import {notFound} from "next/navigation"; import Link from "next/link"; import {ArrowLeft} from "lucide-react"; import {catalog} from "@/lib/catalog"; import ProductVisual from "@/components/ProductVisual";
export async function generateStaticParams(){return (await catalog.getProducts()).map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params; const p=await catalog.getProductBySlug(slug); return {title:p?`${p.name} — Herbal Power Wholesale`:"Product not found"}}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const p=await catalog.getProductBySlug(slug); if(!p) notFound();
 return <div className="w-full px-4 py-8 sm:px-6 lg:px-10 2xl:px-16"><Link href="/products" className="group inline-flex items-center gap-1.5 font-semibold text-primary transition-colors duration-300 hover:text-primary-light"><ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true"/>All Products</Link>
 <div className="mt-4 grid gap-6 md:grid-cols-2"><div className="overflow-hidden rounded-xl border border-border bg-surface"><ProductVisual name={p.name} image={p.image} large/></div>
 <div><p className="text-sm font-semibold text-primary-light">{p.category}</p><h1 className="text-3xl font-extrabold text-primary-dark">{p.name}</h1>
 <p className="mt-2 text-muted">{p.description}</p><p className="mt-4 text-2xl font-bold text-primary">Rs. {p.price} / {p.unit}</p>
 <dl className="mt-4 space-y-2 text-sm"><div><dt className="font-bold">Size</dt><dd>{p.size}</dd></div><div><dt className="font-bold">Minimum order</dt><dd>{p.moq} {p.unit}s</dd></div><div><dt className="font-bold">Stock</dt><dd>{p.stockStatus}</dd></div>{p.drapRegNo&&<div><dt className="font-bold">DRAP Reg. No.</dt><dd>{p.drapRegNo}</dd></div>}<div><dt className="font-bold">Ingredients</dt><dd>{p.ingredients}</dd></div><div><dt className="font-bold">Usage</dt><dd>{p.usage}</dd></div></dl>
 <Link href="/portal" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-bold text-surface transition duration-300 hover:bg-primary-light hover:shadow-lg">Order via Practitioner Portal</Link></div></div></div>;
}
