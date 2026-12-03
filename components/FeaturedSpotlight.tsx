"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Package, Sparkles, Tag } from "lucide-react";
import type { Product } from "@/lib/catalog/types";
import { useSwipe } from "@/lib/useSwipe";

/**
 * Featured-products spotlight carousel (split layout, like hero Prototype B):
 * the product image fills a full-height panel on the LEFT edge to edge, and
 * the details sit on the deep-green panel on the RIGHT. Slides are stacked in
 * one grid cell so the banner sizes to the tallest slide; crossfade applies
 * to the whole slide (image included), the active slide replays the
 * staggered fade-up on its details, and autoplay pauses on hover/focus.
 */
export default function FeaturedSpotlight({ products }: { products: Product[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((n: number) => setI((n + products.length) % products.length), [products.length]);

  useEffect(() => {
    if (paused || products.length < 2) return;
    const timer = setInterval(() => setI((v) => (v + 1) % products.length), 5500);
    return () => clearInterval(timer);
  }, [paused, products.length]);

  // No on-screen controls by design: touch users swipe, everyone else gets autoplay.
  const swipe = useSwipe(() => go(i + 1), () => go(i - 1));

  if (products.length === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured products"
      className="spotlight-bg group relative overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-primary-dark/30"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      {...swipe}
    >
      <div className="grid">
        {products.map((p, idx) => {
          const active = idx === i;
          return (
            <article
              key={p.slug}
              aria-hidden={!active}
              className={`col-start-1 row-start-1 transition-opacity duration-1000 ease-out ${
                active ? "z-10 opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <div className="grid md:grid-cols-[42%_58%]">
                {/* LEFT: product image fills its panel edge to edge, full banner height */}
                <div className="relative h-60 overflow-hidden sm:h-72 md:h-auto md:min-h-[26rem]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- catalog images are CMS-managed paths served from /public */}
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>

                {/* RIGHT: details on the deep-green panel */}
                <div className="relative flex flex-col items-start justify-center p-6 sm:p-8 md:p-10 lg:p-12">
                  <p
                    className={`inline-flex items-center gap-1.5 rounded-full bg-surface/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-accent ring-1 ring-accent/40 ${
                      active ? "animate-fade-up" : ""
                    }`}
                  >
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Featured Product
                  </p>
                  <h3
                    className={`mt-4 text-3xl font-extrabold leading-tight text-surface sm:text-4xl lg:text-5xl ${
                      active ? "animate-fade-up" : ""
                    }`}
                    style={{ animationDelay: "80ms" }}
                  >
                    {p.name}
                  </h3>
                  {p.urduName && (
                    <p
                      lang="ur"
                      dir="rtl"
                      className={`mt-1 self-stretch text-right font-urdu text-2xl leading-[2] text-accent ${
                        active ? "animate-fade-up" : ""
                      }`}
                      style={{ animationDelay: "140ms" }}
                    >
                      {p.urduName}
                    </p>
                  )}
                  <p
                    className={`mt-3 max-w-md text-base font-medium text-surface/85 md:text-lg ${active ? "animate-fade-up" : ""}`}
                    style={{ animationDelay: "160ms" }}
                  >
                    {p.shortBenefit}
                  </p>
                  <ul className={`mt-5 flex flex-wrap gap-2 ${active ? "animate-fade-up" : ""}`} style={{ animationDelay: "240ms" }}>
                    <li className="flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-sm font-bold text-foreground shadow-md">
                      <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Rs. {p.price} / {p.unit}
                    </li>
                    <li className="flex items-center gap-1.5 rounded-full bg-surface/10 px-3.5 py-1.5 text-sm font-semibold text-surface ring-1 ring-surface/25">
                      <Package className="h-4 w-4 shrink-0" aria-hidden="true" />
                      MOQ: {p.moq} pieces
                    </li>
                    <li className="flex items-center rounded-full bg-surface/10 px-3.5 py-1.5 text-sm font-semibold text-surface ring-1 ring-surface/25">
                      Size: {p.size}
                    </li>
                  </ul>
                  <div className={`mt-7 flex flex-wrap items-center gap-3 ${active ? "animate-fade-up" : ""}`} style={{ animationDelay: "320ms" }}>
                    <Link
                      href={`/products/${p.slug}`}
                      tabIndex={active ? undefined : -1}
                      className="group/cta inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-foreground shadow-xl transition duration-300 hover:bg-accent-soft hover:shadow-2xl"
                    >
                      View Product
                      <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/cta:translate-x-1" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/products"
                      tabIndex={active ? undefined : -1}
                      className="inline-flex items-center rounded-full px-5 py-3 font-semibold text-surface ring-1 ring-surface/35 transition duration-300 hover:bg-surface/10 hover:ring-surface/60"
                    >
                      {p.category}
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

    </section>
  );
}
