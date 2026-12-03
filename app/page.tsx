import Link from "next/link";
import { ArrowRight, LayoutGrid } from "lucide-react";
import { catalog } from "@/lib/catalog";
import home from "@/data/home.json";
import HeroCarousel from "@/components/HeroCarousel";
// Rendering paused per Ahmad, Dec 2026 — replaced by ProductCarousel below:
// import FeaturedSpotlight from "@/components/FeaturedSpotlight";
// import ProductCard from "@/components/ProductCard";
// import QuickLinks from "@/components/QuickLinks";
import ProductCarousel from "@/components/ProductCarousel";
import TrustBar from "@/components/TrustBar";
import BottomCards from "@/components/BottomCards";
import HomeFaqSection from "@/components/HomeFaqSection";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";

export default async function Home() {
  const [slides, products, faqs, siteConfig] = await Promise.all([
    catalog.getHeroSlides(),
    catalog.getProducts(),
    catalog.getFaqs(),
    catalog.getSiteConfig(),
  ]);
  // const featuredProducts = products.filter((p) => p.featured); // paused with the spotlight render below
  return (
    <div>
      <HeroCarousel slides={slides} badges={siteConfig.heroBadges} eyebrow={siteConfig.brandName} />

      {/* Products section: full viewport width — product carousel + quick-link rail (see ProductCarousel) */}
      <section aria-labelledby="products-heading" className="w-full px-4 py-10 sm:px-6 lg:px-10 lg:py-12 2xl:px-16">
        <Reveal>
          <div className="mb-6">
            <div className="flex items-center justify-between gap-3">
              <h2 id="products-heading" className="flex items-center gap-3 text-xl font-extrabold text-primary sm:text-2xl">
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
        </Reveal>

        {products.length === 0 ? (
          <p role="status" className="rounded-xl bg-surface p-6 text-muted">
            No products are available yet.
          </p>
        ) : (
          <>
            {/*
              Rendering paused per Ahmad, Dec 2026 — replaced by ProductCarousel:
              the FeaturedSpotlight, the full products grid and the bottom
              View All button are not rendered for now. The components and data
              are kept intact; uncomment to restore.

              <Reveal>
                <FeaturedSpotlight products={featuredProducts} />
              </Reveal>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                {products.map((p, idx) => (
                  <Reveal key={p.slug} delay={(idx % 4) * 70} className="flex">
                    <ProductCard product={p} index={idx} />
                  </Reveal>
                ))}
              </div>

              <Reveal className="mt-8 text-center">
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-bold text-surface shadow-md transition duration-300 hover:bg-primary-light hover:shadow-xl"
                >
                  {home.viewAllLabel}
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </Reveal>
            */}
            <ProductCarousel products={products} />
          </>
        )}
      </section>

      {/*
        Rendering paused per Ahmad, Dec 2026 — the standalone QuickLinks section
        is not rendered: its three cards now live in the ProductCarousel rail.
        The QuickLinks component is kept intact; uncomment to restore.

        <div className="w-full px-4 pb-10 sm:px-6 lg:px-10 2xl:px-16">
          <QuickLinks />
        </div>
      */}

      {/* Combined section: full-width trust band, two action cards overlapping its bottom edge */}
      <section className="relative">
        <TrustBar />
        <div className="relative z-10 -mt-16 w-full px-4 pb-12 sm:px-6 md:-mt-28 md:pb-16 lg:px-10 2xl:px-16">
          <BottomCards />
        </div>
      </section>

      {/* FAQ section: first 6 FAQs only (full list of 14 lives on /faqs) */}
      <HomeFaqSection faqs={faqs.slice(0, 6)} />

      {/* CTA banner: closes the page (replaces the old FAQ "contact us" line) */}
      {slides[0] && <CtaBanner slide={slides[0]} />}
    </div>
  );
}
