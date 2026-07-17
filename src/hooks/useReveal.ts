import { useEffect, useRef } from 'react';

interface UseRevealOptions {
  /** Reveal immediately on mount instead of waiting for viewport entry.
   *  Use for above-the-fold content. */
  immediate?: boolean;
  /** Safety fallback delay (ms) after which the element is revealed even if
   *  the IntersectionObserver never fired. iOS Safari can skip the initial
   *  observer callback until a scroll/repaint, so this guarantees visibility. */
  fallbackMs?: number;
}

const REVEALED_CLASS = 'is-revealed';

/**
 * Progressive-enhancement reveal. Content is visible by default (via CSS
 * media query); this hook adds `.is-revealed` to trigger the CSS transition.
 *
 * Visibility never depends on a JS animation loop (unlike framer-motion), so
 * it cannot get stuck at opacity:0 on iOS Safari. Multiple independent
 * fallbacks guarantee the element is revealed.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>({
  immediate = false,
  fallbackMs = 1200,
}: UseRevealOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      el.classList.add(REVEALED_CLASS);
    };

    if (immediate) {
      reveal();
      return;
    }

    const isInViewport = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      return rect.top < vh && rect.bottom > 0;
    };

    // Reveal right away if the element is already on screen at load. Covers the
    // case where iOS never fires the initial IntersectionObserver callback.
    const checkNow = () => {
      if (!done && isInViewport()) reveal();
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              reveal();
              observer?.disconnect();
              break;
            }
          }
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      observer.observe(el);
    } else {
      // No IntersectionObserver support: just show it.
      reveal();
    }

    // rAF + microtask to catch above-the-fold elements before paint settles.
    const raf = requestAnimationFrame(checkNow);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') checkNow();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pageshow', checkNow);

    // Hard guarantee: reveal regardless after the fallback delay.
    const timer = window.setTimeout(reveal, fallbackMs);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pageshow', checkNow);
    };
  }, [immediate, fallbackMs]);

  return ref;
}
