"use client";

import { useState } from "react";
import { BadgeCheck } from "lucide-react";

/**
 * Product detail gallery: main photo panel with a thumbnail strip.
 * Photos come from the catalog adapter's `gallery` array (CMS-supplied when a
 * CMS is connected); the strip renders however many photos the product has.
 */
export default function ProductGallery({
  images,
  name,
  drapRegNo,
}: {
  images: string[];
  name: string;
  drapRegNo?: string;
}) {
  const [active, setActive] = useState(0);
  const current = Math.min(active, images.length - 1);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
        {images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- catalog images are CMS-managed paths served from /public
          <img
            key={src}
            src={src}
            alt={i === current ? name : ""}
            aria-hidden={i !== current}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {drapRegNo && (
          <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1.5 text-xs font-bold text-primary-dark shadow-md backdrop-blur">
            <BadgeCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            DRAP Registered
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-3" role="group" aria-label={`${name} photos`}>
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${name}`}
              aria-current={i === current || undefined}
              className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-24 sm:w-24 ${
                i === current
                  ? "border-accent opacity-100 ring-2 ring-accent"
                  : "border-border opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- catalog images are CMS-managed paths served from /public */}
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
