import { useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef } from 'react';

interface ParallaxOptions {
  offset?: number;
  clamp?: boolean;
}

export function useParallax(speed: number = 0.5, options: ParallaxOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [speed * 100, -speed * 100],
    { clamp: options.clamp ?? false }
  );

  return { ref, y, scrollYProgress };
}

export function useTextReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'start 0.3'],
  });

  return { ref, scrollYProgress };
}

export function useSectionParallax(): {
  ref: React.RefObject<HTMLDivElement | null>;
  scrollYProgress: MotionValue<number>;
  y: MotionValue<number>;
} {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Entry values must stay neutral (visible, unshifted): iOS Safari can serve
  // stale scroll measurements until a layout/interaction event, which would
  // otherwise leave sections stuck hidden/offset (white-page bug).
  const y = useTransform(scrollYProgress, [0, 0.8, 1], [0, 0, -60]);

  return { ref, scrollYProgress, y };
}
