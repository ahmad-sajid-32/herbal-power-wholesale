"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ChevronLeft, ChevronRight, Stethoscope } from "lucide-react";
import type { HeroSlide, Product } from "@/lib/catalog/types";
import ProductVisual from "./ProductVisual";

export default function HeroCarousel({ slides, products }: { slides: HeroSlide[]; products: Product[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const s = slides[i];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-4 md:pt-6">
      <section
        aria-roledescription="carousel"
        aria-label="Featured offers"
        className="group relative overflow-hidden rounded-[2rem] bg-primary-dark shadow-xl ring-1 ring-border"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {/* Slide backgrounds: all slides stacked, active one crossfades in with a slow Ken Burns zoom */}
        {slides.map((sl, idx) => (
          <div
            key={sl.id}
            aria-hidden={idx !== i}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${idx === i ? "opacity-100" : "opacity-0"}`}
          >
            <picture className="absolute inset-0">
              <source media="(max-width: 767px)" srcSet={sl.imageMobile} />
              {/* CMS-managed hero image paths served from /public */}
              <img src={sl.imageDesktop} alt="" className={`h-full w-full object-cover ${idx === i ? "kenburns" : ""}`} />
            </picture>
          </div>
        ))}

        {/* Legibility scrims: solid wash + bottom-up gradient on mobile, left-to-right gradient on desktop */}
        <div aria-hidden="true" className="absolute inset-0 bg-primary-dark/70 md:hidden" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/40 to-transparent md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-gradient-to-r from-primary-dark/95 via-primary-dark/65 to-primary-dark/15 md:block"
        />

        {/* Slide content: keyed by slide so each change replays the staggered fade-up */}
        <div
          key={s.id}
          className="relative mx-auto grid w-full max-w-7xl gap-8 px-5 pb-20 pt-10 md:grid-cols-3 md:items-center md:px-16 md:pb-16 md:pt-14"
        >
          <div>
            <h1 className="animate-fade-up text-3xl font-extrabold leading-tight text-surface md:text-4xl">{s.headline}</h1>
            <p className="animate-fade-up mt-3 font-semibold text-accent" style={{ animationDelay: "80ms" }}>
              {s.subHeadline}
            </p>
            <ul className="animate-fade-up mt-5 flex flex-wrap gap-2" style={{ animationDelay: "160ms" }}>
              {s.badges.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-primary shadow-sm"
                >
                  <BadgeCheck className="h-3.5 w-3.5 text-primary-light" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
            {/* CTA: hidden at rest on hover-capable devices, revealed on hero hover/focus-within; always visible on touch (hover:none) */}
            <div
              className="animate-fade-up mt-7"
              style={{ animationDelay: "240ms" }}
            >
              <div className="transition-all duration-500 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100">
                <Link
                  href={s.ctaHref}
                  className="group/cta inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-foreground shadow-lg transition duration-300 hover:bg-accent-soft hover:shadow-xl"
                >
                  {s.ctaLabel}
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/cta:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {s.featuredProductSlugs.map((slug, fi) => {
              const p = products.find((x) => x.slug === slug);
              return p ? (
                <div
                  key={slug}
                  className="animate-fade-up overflow-hidden rounded-2xl bg-surface shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  style={{ animationDelay: `${200 + fi * 80}ms` }}
                >
                  <ProductVisual name={p.name} image={p.image} />
                  <p className="p-2 text-center text-sm font-bold text-primary">{p.name}</p>
                </div>
              ) : null;
            })}
          </div>

          <div className="flex flex-col items-center gap-6 text-center">
            {s.urduCallout && (
              <p
                dir="rtl"
                lang="ur"
                className="animate-fade-up w-full rounded-2xl bg-primary px-4 py-4 font-urdu text-xl font-bold leading-[2] text-accent shadow-xl ring-1 ring-surface/25"
                style={{ animationDelay: "240ms" }}
              >
                {s.urduCallout}
              </p>
            )}
            <div className="animate-fade-up flex flex-col items-center gap-3" style={{ animationDelay: "320ms" }}>
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-primary-soft shadow-xl ring-4 ring-surface/30 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <Stethoscope className="h-14 w-14 text-primary" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-surface">Trusted by practitioners</p>
            </div>
          </div>
        </div>

        {/* Arrows: glass buttons — at the bottom corners on mobile, vertically centred on desktop; fade in on hero hover where hover exists */}
        <button
          onClick={() => go(i - 1)}
          aria-label="Previous slide"
          className="absolute bottom-4 left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-surface/70 text-primary-dark shadow-lg backdrop-blur transition duration-300 hover:scale-105 hover:bg-surface md:bottom-auto md:left-4 md:top-1/2 md:h-11 md:w-11 md:-translate-y-1/2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          onClick={() => go(i + 1)}
          aria-label="Next slide"
          className="absolute bottom-4 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-surface/70 text-primary-dark shadow-lg backdrop-blur transition duration-300 hover:scale-105 hover:bg-surface md:bottom-auto md:right-4 md:top-1/2 md:h-11 md:w-11 md:-translate-y-1/2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>

        {/* Dots: the active one widens into a gold progress pill */}
        <div className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-2">
          {slides.map((sl, idx) => (
            <button
              key={sl.id}
              onClick={() => go(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={idx === i}
              className={`h-2.5 rounded-full transition-all duration-500 ${idx === i ? "w-8 bg-accent" : "w-2.5 bg-surface/50 hover:bg-surface/80"}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
