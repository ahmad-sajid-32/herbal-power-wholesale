import {catalog} from "@/lib/catalog"; import CatalogBrowser from "@/components/CatalogBrowser"; import Reveal from "@/components/Reveal";
export const instant=false;
export const metadata={title:"Products — Herbal Power Wholesale"};
export default async function ProductsPage({searchParams}:{searchParams:Promise<{q?:string}>}){
 const {q}=await searchParams; const [products,categories]=await Promise.all([catalog.getProducts(),catalog.getCategories()]);
 return <div className="w-full px-4 py-8 sm:px-6 lg:px-10 2xl:px-16"><Reveal><h1 className="mb-2 text-3xl font-extrabold text-primary-dark">Our Products</h1><div aria-hidden="true" className="mb-3 h-1 w-14 rounded-full bg-accent"/><p className="mb-6 max-w-3xl text-muted">Browse the wholesale catalog. Prices are placeholders until the client confirms the final list.</p></Reveal><CatalogBrowser products={products} categories={categories} initialQuery={q??""}/></div>;
}
