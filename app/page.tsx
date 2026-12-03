import Link from "next/link";
import { ArrowRight, LayoutGrid } from "lucide-react";
import { catalog } from "@/lib/catalog";
import home from "@/data/home.json";
import HeroCarousel from "@/components/HeroCarousel";
import ProductCard from "@/components/ProductCard";
import SidebarCards from "@/components/SidebarCards";
import TrustBar from "@/components/TrustBar";
import BottomCards from "@/components/BottomCards";
import Reveal from "@/components/Reveal";

export default async function Home() {
  const [slides, products, faqs, siteConfig] = await Promise.all([
    catalog.getHeroSlides(),
    catalog.getProducts(),
    catalog.getFaqs(),
    catalog.getSiteConfig(),
  ]);
  const catalogProducts = products.filter((p) => !["alginis-plus", "nigo-clove-oil"].includes(p.slug));
  return (
    <div>
      <HeroCarousel slides={slides} badges={siteConfig.heroBadges} eyebrow={siteConfig.brandName} />
      <Reveal>
        <div className="grid w-full grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-10 2xl:px-16">
          <section aria-labelledby="products-heading" className="min-w-0">
            <div className="mb-4">
              <div className="flex items-center justify-between gap-3">
                <h2 id="products-heading" className="flex items-center gap-3 text-xl font-extrabold text-primary">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft">
                    <LayoutGrid className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                  {home.productsHeading}
                </h2>
                <Link
                  href="/products"
                  className="group inline-flex shrink-0 items-center gap-1.5 font-semibold text-primary transition-colors duration-300 hover:text-primary-light"
                >
                  {home.viewAllLabel}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
              <div aria-hidden="true" className="mt-3 h-1 w-14 rounded-full bg-accent" />
            </div>
            {catalogProducts.length === 0 ? (
              <p role="status" className="rounded-xl bg-surface p-6 text-muted">
                No products are available yet.
              </p>
            ) : (
              <div className="flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible">
                {catalogProducts.map((p, idx) => (
                  <Reveal key={p.slug} delay={idx * 70} className="flex min-w-44 lg:min-w-0">
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            )}
          </section>
          <SidebarCards />
        </div>
      </Reveal>
      <div className="w-full space-y-6 px-4 pb-10 sm:px-6 lg:px-10 2xl:px-16">
        <Reveal>
          <TrustBar />
        </Reveal>
        <Reveal delay={120}>
          <BottomCards faqs={faqs} />
        </Reveal>
      </div>
    </div>
  );
}
