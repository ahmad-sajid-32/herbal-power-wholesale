"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, CirclePlay, FileText, MapPin, type LucideIcon } from "lucide-react";
import type { Product } from "@/lib/catalog/types";
import home from "@/data/home.json";
import ProductCard from "./ProductCard";

/**
 * Compact horizontal quick-link card for the carousel rail: icon tile on the
 * left, title + Urdu line + green pill button on the right. Copy comes from
 * the same home.json "sidebar" block the QuickLinks component uses — one
 * source, no duplicated text.
 */
function RailCard({
  title,
  urdu,
  cta,
  href,
  Icon,
}: {
  title: string;
  urdu: string;
  cta: string;
  href: string;
  Icon: LucideIcon;
}) {
  return (
    <article className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary hover:shadow-lg sm:p-5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft">
        <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h3 className="text-base font-bold text-primary sm:text-lg">{title}</h3>
        <p lang="ur" dir="rtl" className="mt-0.5 text-right font-urdu text-sm leading-[2] text-muted">
          {urdu}
        </p>
        <Link
          href={href}
          className="group mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-surface transition duration-300 hover:bg-primary-light hover:shadow-md"
        >
          {cta}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

/**
 * Home-page products carousel (Dec 2026, replacing the featured spotlight +
 * full grid per Ahmad): all products in a scroll-snap track with arrow
 * controls, next to a rail holding the three quick-link cards (Find a Store /
 * Regulatory Documents / Video Library). Cards use ProductCard's shorter
 * "carousel" variant. No autoplay, no dots — arrows plus native touch swipe
 * through the scroll track.
 */
export default function ProductCarousel({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows, products.length]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const slide = el.querySelector<HTMLElement>(":scope > div");
    const step = slide ? slide.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const s = home.sidebar;
  const rail = [
    { ...s.store, Icon: MapPin },
    { ...s.documents, Icon: FileText },
    { ...s.videos, Icon: CirclePlay },
  ];

  const arrowClass =
    "absolute top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-primary shadow-lg ring-1 ring-border transition duration-300 hover:bg-primary hover:text-surface disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-surface disabled:hover:text-primary";

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_330px]">
      {/* LEFT: the carousel */}
      <div className="relative min-w-0">
        <div
          ref={trackRef}
          onScroll={updateArrows}
          role="group"
          aria-label="All products"
          className="scrollbar-hide -m-1 flex snap-x snap-mandatory gap-4 overflow-x-auto p-1"
        >
          {products.map((p, idx) => (
            <div
              key={p.slug}
              className="shrink-0 basis-[82%] snap-start sm:basis-[46%] lg:basis-[31.5%] xl:basis-[23.5%]"
            >
              <ProductCard product={p} index={idx} variant="carousel" />
            </div>
          ))}
        </div>

        <button type="button" onClick={() => scrollByCard(-1)} disabled={!canPrev} aria-label="Previous products" className={`${arrowClass} left-2`}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => scrollByCard(1)} disabled={!canNext} aria-label="Next products" className={`${arrowClass} right-2`}>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* RIGHT: quick-link rail (stacks below the carousel on mobile) */}
      <div className="flex flex-col gap-4">
        {rail.map((c) => (
          <RailCard key={c.title} {...c} />
        ))}
      </div>
    </div>
  );
}
