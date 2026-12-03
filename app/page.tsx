import Link from "next/link"; import {catalog} from "@/lib/catalog"; import home from "@/data/home.json";
import HeroCarousel from "@/components/HeroCarousel"; import ProductCard from "@/components/ProductCard"; import SidebarCards from "@/components/SidebarCards"; import TrustBar from "@/components/TrustBar"; import BottomCards from "@/components/BottomCards";
export default async function Home(){
 const [slides,products,faqs]=await Promise.all([catalog.getHeroSlides(),catalog.getProducts(),catalog.getFaqs()]);
 const catalogProducts=products.filter(p=>!["alginis-plus","nigo-clove-oil"].includes(p.slug));
 return <div>
  <HeroCarousel slides={slides} products={products}/>
  <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-[1fr_320px]">
   <section aria-labelledby="products-heading" className="min-w-0"><div className="mb-4 flex items-center justify-between"><h2 id="products-heading" className="text-xl font-extrabold text-primary">▦ {home.productsHeading}</h2><Link href="/products" className="font-semibold text-primary underline">{home.viewAllLabel} →</Link></div>
    {catalogProducts.length===0?<p role="status" className="rounded-xl bg-surface p-6 text-muted">No products are available yet.</p>:
    <div className="flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible">{catalogProducts.map(p=><ProductCard key={p.slug} product={p}/>)}</div>}
   </section>
   <SidebarCards/>
  </div>
  <div className="mx-auto max-w-7xl space-y-6 px-4 pb-10"><TrustBar/><BottomCards faqs={faqs}/></div>
 </div>;
}
