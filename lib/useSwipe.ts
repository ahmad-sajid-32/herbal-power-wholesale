import { useRef } from "react";

/**
 * Lightweight horizontal-swipe detection for the carousels (their arrow/dot
 * controls were removed by design, so touch users navigate by swiping).
 * Only predominantly-horizontal swipes past the threshold fire, so vertical
 * page scrolling is never hijacked. Shared by HeroCarousel and
 * FeaturedSpotlight — one implementation, no duplication.
 */
export function useSwipe(onSwipeLeft: () => void, onSwipeRight: () => void, threshold = 40) {
  const start = useRef<{ x: number; y: number } | null>(null);

  return {
    onTouchStart: (e: React.TouchEvent) => {
      const t = e.touches[0];
      start.current = { x: t.clientX, y: t.clientY };
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (!start.current) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.current.x;
      const dy = t.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) < threshold || Math.abs(dx) <= Math.abs(dy)) return;
      if (dx < 0) onSwipeLeft();
      else onSwipeRight();
    },
  };
}
