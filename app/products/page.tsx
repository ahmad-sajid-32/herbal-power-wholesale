import {catalog} from "@/lib/catalog"; import CatalogBrowser from "@/components/CatalogBrowser";
export const instant=false;
export const metadata={title:"Products — Herbal Power Wholesale"};
export default async function ProductsPage({searchParams}:{searchParams:Promise<{q?:string}>}){
 const {q}=await searchParams; const [products,categories]=await Promise.all([catalog.getProducts(),catalog.getCategories()]);
 return <div className="mx-auto max-w-7xl px-4 py-8"><h1 className="mb-2 text-3xl font-extrabold text-primary-dark">Our Products</h1><p className="mb-6 text-muted">Browse the wholesale catalog. Prices are placeholders until the client confirms the final list.</p><CatalogBrowser products={products} categories={categories} initialQuery={q??""}/></div>;
}
