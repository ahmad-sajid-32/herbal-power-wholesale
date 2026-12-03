"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll-triggered fade-up for the details block inside a product card.
 * The card itself is already wrapped in <Reveal> by the grids, so this
 * observer animates ONLY the inner details (`.card-details` in globals.css):
 * they rise from below the card's bottom edge the first time the card
 * scrolls into view. `delay` (ms) staggers cards via transition-delay.
 */
export default function CardDetails({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -24px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`card-details ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
