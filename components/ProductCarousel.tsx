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

const MOBILE_QUERY = "(max-width: 639px)";

/**
 * Home-page products carousel (Dec 2026, replacing the featured spotlight +
 * full grid per Ahmad): all products in a scroll-snap track with arrow
 * controls, next to a rail holding the three quick-link cards (Find a Store /
 * Regulatory Documents / Video Library). Cards use ProductCard's shorter
 * "carousel" variant. No autoplay, no dots — arrows plus native touch swipe
 * through the scroll track.
 *
 * Desktop (sm and up): finite carousel. Slide bases are exact fractions of
 * the track (2 / 3 / 4 full cards at sm / lg / xl, gaps accounted for), so no
 * partial card ever peeks at rest, and the arrows disable at the two ends.
 *
 * Mobile (<sm): infinite, centre-mode carousel (Ahmad, Dec 2026). The set is
 * rendered three times; the two extra copies are hidden at sm+ so desktop
 * counting is unaffected, and are aria-hidden with unfocusable links. The
 * active card snaps to the centre (~78% basis, partial cards peeking on both
 * sides). On mount — and whenever the viewport enters mobile — the track
 * starts at the first card of the middle copy; when a scroll settles inside
 * the first or last copy, the track jumps silently by exactly one copy width,
 * so the user never reaches an end. Arrows stay enabled and loop the same way.
 */
export default function ProductCarousel({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMobileRef = useRef(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const count = products.length;

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    if (isMobileRef.current) {
      // Infinite on mobile: arrows never disable.
      setCanPrev(true);
      setCanNext(true);
      return;
    }
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  }, []);

  /** Width of one full copy of the set (mobile only — all copies visible). */
  const copyWidth = useCallback(() => {
    const el = trackRef.current;
    if (!el || count === 0) return 0;
    const first = el.children[0] as HTMLElement | undefined;
    const middle = el.children[count] as HTMLElement | undefined;
    if (!first || !middle) return 0;
    return middle.offsetLeft - first.offsetLeft;
  }, [count]);

  /** Scroll position that centres the given slide in the track. */
  const centredScrollLeft = useCallback((slide: HTMLElement) => {
    const el = trackRef.current;
    if (!el) return 0;
    return slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2;
  }, []);

  /** Jump to the first card of the middle copy, centred (mobile entry point). */
  const goToMiddleStart = useCallback(() => {
    const el = trackRef.current;
    if (!el || count === 0) return;
    const target = el.children[count] as HTMLElement | undefined;
    if (!target) return;
    el.scrollTo({ left: centredScrollLeft(target), behavior: "auto" });
  }, [count, centredScrollLeft]);

  /**
   * After a mobile scroll settles: if the centred card lives in the first or
   * last copy, shift by exactly one copy width so the identical middle-copy
   * card is centred instead. Silent (behavior "auto") and idempotent — once
   * the middle copy is active this is a no-op.
   */
  const recentreIfNeeded = useCallback(() => {
    if (!isMobileRef.current) return;
    const el = trackRef.current;
    if (!el || count === 0) return;
    const viewCentre = el.scrollLeft + el.clientWidth / 2;
    let best = -1;
    let bestDist = Infinity;
    for (let i = 0; i < el.children.length; i++) {
      const child = el.children[i] as HTMLElement;
      if (child.offsetWidth === 0) continue;
      const centre = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(centre - viewCentre);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    if (best < 0) return;
    const set = Math.floor(best / count);
    const width = copyWidth();
    if (width === 0) return;
    if (set === 0) el.scrollTo({ left: el.scrollLeft + width, behavior: "auto" });
    else if (set === 2) el.scrollTo({ left: el.scrollLeft - width, behavior: "auto" });
  }, [count, copyWidth]);

  const handleScroll = useCallback(() => {
    updateArrows();
    if (settleTimer.current) clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(recentreIfNeeded, 140);
  }, [updateArrows, recentreIfNeeded]);

  // Breakpoint handling: entering mobile starts at the middle copy; leaving
  // to sm+ resets to the start so the finite desktop track is at rest.
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const apply = () => {
      const mobile = mq.matches;
      const wasMobile = isMobileRef.current;
      isMobileRef.current = mobile;
      if (mobile) {
        requestAnimationFrame(() => {
          goToMiddleStart();
          updateArrows();
        });
      } else if (wasMobile) {
        trackRef.current?.scrollTo({ left: 0, behavior: "auto" });
        updateArrows();
      } else {
        updateArrows();
      }
    };
    apply();
    mq.addEventListener("change", apply);
    window.addEventListener("resize", updateArrows);
    return () => {
      mq.removeEventListener("change", apply);
      window.removeEventListener("resize", updateArrows);
    };
  }, [goToMiddleStart, updateArrows]);

  // Native scrollend (where supported) settles sooner than the debounce.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scrollend", recentreIfNeeded);
    return () => el.removeEventListener("scrollend", recentreIfNeeded);
  }, [recentreIfNeeded]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const slide = Array.from(el.children).find(
      (c) => (c as HTMLElement).offsetWidth > 0,
    ) as HTMLElement | undefined;
    const step = slide ? slide.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const s = home.sidebar;
  const rail = [
    { ...s.store, Icon: MapPin },
    { ...s.documents, Icon: FileText },
    { ...s.videos, Icon: CirclePlay },
  ];

  // Three copies for the mobile infinite loop; copies 0 and 2 are duplicates
  // (hidden at sm+, hidden from assistive tech, links unfocusable).
  const copies = [0, 1, 2];

  const arrowClass =
    "absolute top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-primary shadow-lg ring-1 ring-border transition duration-300 hover:bg-primary hover:text-surface disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-surface disabled:hover:text-primary";

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_330px]">
      {/* LEFT: the carousel */}
      <div className="relative min-w-0">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          role="group"
          aria-label="All products"
          className="scrollbar-hide flex snap-x snap-mandatory gap-4 overflow-x-auto"
        >
          {copies.flatMap((copy) =>
            products.map((p, idx) => {
              const duplicate = copy !== 1;
              return (
                <div
                  key={`${copy}-${p.slug}`}
                  aria-hidden={duplicate || undefined}
                  className={
                    "shrink-0 basis-[78%] snap-center sm:basis-[calc((100%-1rem)/2)] sm:snap-start lg:basis-[calc((100%-2rem)/3)] xl:basis-[calc((100%-3rem)/4)]" +
                    (duplicate ? " sm:hidden" : "")
                  }
                >
                  <ProductCard
                    product={p}
                    index={idx}
                    variant="carousel"
                    linkTabIndex={duplicate ? -1 : undefined}
                  />
                </div>
              );
            }),
          )}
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
