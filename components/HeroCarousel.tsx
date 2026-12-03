"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlide } from "@/lib/catalog/types";

export default function HeroCarousel({
  slides,
  badges,
  eyebrow,
}: {
  slides: HeroSlide[];
  badges: string[];
  eyebrow: string;
}) {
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
    <section
      aria-roledescription="carousel"
      aria-label="Featured offers"
      className="group relative flex min-h-[560px] w-full items-center overflow-hidden bg-primary-dark md:h-[calc(100svh-105px)] md:min-h-[520px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Slide backgrounds: all slides stacked full-bleed, active one crossfades in with a slow Ken Burns zoom */}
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

      {/* Legibility scrims: bottom-up gradient over a green wash on mobile, left-to-right gradient on desktop */}
      <div aria-hidden="true" className="hero-scrim-mobile absolute inset-0 md:hidden" />
      <div aria-hidden="true" className="hero-scrim absolute inset-0 hidden md:block" />

      {/* Slide content: keyed by slide so each change replays the staggered fade-up */}
      <div key={s.id} className="relative z-10 w-full px-4 pb-28 pt-14 sm:px-6 md:pb-16 md:pl-24 md:pt-16 lg:pl-28 lg:pr-10 2xl:pl-32 2xl:pr-16">
        <div className="max-w-2xl">
          <p className="animate-fade-up text-xs font-bold uppercase tracking-[0.25em] text-accent md:text-sm">
            {eyebrow}
          </p>
          <h1
            className="animate-fade-up mt-4 text-4xl font-extrabold leading-[1.05] text-surface md:text-5xl lg:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            {s.headline}
            {s.headlineAccent && <span className="block text-accent">{s.headlineAccent}</span>}
          </h1>
          <p
            className="animate-fade-up mt-4 max-w-xl text-base font-medium text-surface/85 md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {s.subHeadline}
          </p>
          {/* Shared trust badges: identical on every slide (sourced from site config, not per-slide data) */}
          <ul className="animate-fade-up mt-6 flex flex-wrap gap-2" style={{ animationDelay: "240ms" }}>
            {badges.map((b) => (
              <li
                key={b}
                className="flex items-center gap-1.5 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-primary shadow-md"
              >
                <BadgeCheck className="h-4 w-4 shrink-0 text-primary-light" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
          <div className="animate-fade-up mt-8" style={{ animationDelay: "320ms" }}>
            <Link
              href={s.ctaHref}
              className="group/cta inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-bold text-foreground shadow-xl transition duration-300 hover:bg-accent-soft hover:shadow-2xl"
            >
              {s.ctaLabel}
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/cta:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          {s.urduCallout && (
            <div className="animate-fade-up mt-7" style={{ animationDelay: "400ms" }}>
              <p
                dir="rtl"
                lang="ur"
                className="inline-block rounded-2xl bg-primary/80 px-5 py-3 font-urdu text-lg font-bold leading-[2] text-surface shadow-lg ring-1 ring-surface/20 backdrop-blur-sm md:text-xl"
              >
                {s.urduCallout}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Arrows: minimal glass buttons at the far edges — bottom corners on mobile, vertically centred on desktop */}
      <button
        onClick={() => go(i - 1)}
        aria-label="Previous slide"
        className="absolute bottom-16 left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-surface/25 bg-surface/15 text-surface shadow-lg backdrop-blur transition duration-300 hover:scale-105 hover:bg-surface/30 md:bottom-auto md:left-5 md:top-1/2 md:h-11 md:w-11 md:-translate-y-1/2 lg:left-8"
      >
        <ChevronLeft className="h-6 w-6" aria-hidden="true" />
      </button>
      <button
        onClick={() => go(i + 1)}
        aria-label="Next slide"
        className="absolute bottom-16 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-surface/25 bg-surface/15 text-surface shadow-lg backdrop-blur transition duration-300 hover:scale-105 hover:bg-surface/30 md:bottom-auto md:right-5 md:top-1/2 md:h-11 md:w-11 md:-translate-y-1/2 lg:right-8"
      >
        <ChevronRight className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Dots: the active one widens into a gold progress pill */}
      <div className="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-2">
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
  );
}
