import Link from "next/link";
import { ArrowRight, LayoutGrid } from "lucide-react";
import home from "@/data/home.json";
import type { HeroSlide } from "@/lib/catalog/types";
import Reveal from "@/components/Reveal";

/**
 * CTA banner (Prototype A): closes the home page between the FAQ section and
 * the footer, replacing the old "Still have a question?" line. Deep-green
 * gradient banner with the trust band's botanical glows and a gold glow at
 * the top-right; the amber-bottles hero photo fills the right side and fades
 * into the green via a mask (no hard seam). Copy lives in data/home.json;
 * the photo and Urdu callout are reused from hero slide 1 (single source).
 */
export default function CtaBanner({ slide }: { slide: HeroSlide }) {
  const cta = home.cta;
  return (
    <section aria-labelledby="cta-heading" className="w-full px-4 pb-14 sm:px-6 lg:px-10 lg:pb-16 2xl:px-16">
      <Reveal>
        <div className="cta-bg relative overflow-hidden rounded-3xl shadow-xl">
          {/* Right visual: hero photo, left edge masked into the banner green.
              Mobile: an in-flow top strip so the copy below keeps full contrast. */}
          <div aria-hidden="true" className="relative h-44 w-full sm:h-52 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[42%]">
            {/* eslint-disable-next-line @next/next/no-img-element -- CMS-managed JPG from /public, same pattern as the hero carousel */}
            <img
              src={slide.imageDesktop}
              alt=""
              className="cta-img-mask absolute inset-0 h-full w-full object-cover object-left"
            />
            {/* Green wash: deepens the blend on desktop; on mobile it fades the strip's bottom edge into the banner */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-primary-dark/35 lg:via-transparent lg:to-transparent" />
          </div>

          {/* Copy */}
          <div className="relative max-w-2xl px-6 py-10 sm:px-10 lg:py-14">
            <h2 id="cta-heading" className="text-3xl font-extrabold leading-tight text-surface sm:text-4xl">
              {cta.headline}
              <span className="mt-1 block text-accent">{cta.headlineAccent}</span>
            </h2>
            <p className="mt-4 max-w-xl font-medium text-cream/85">{cta.body}</p>
            {slide.urduCallout && (
              <p dir="rtl" lang="ur" className="mt-5 text-right font-urdu text-lg font-bold leading-[2] text-cream/90">
                {slide.urduCallout}
              </p>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={cta.primaryHref}
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-foreground shadow-lg transition duration-300 hover:bg-accent-soft hover:shadow-xl"
              >
                {cta.primaryCta}
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href={cta.secondaryHref}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3 font-bold text-cream ring-1 ring-cream/70 transition duration-300 hover:bg-cream hover:text-primary-dark"
              >
                <LayoutGrid className="h-5 w-5" aria-hidden="true" />
                {cta.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
