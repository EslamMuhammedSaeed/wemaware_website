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
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
  y: MotionValue<number>;
} {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Content must always be visible: iOS Safari fails to measure the scroll
  // offset on first paint, which would otherwise leave these values at their
  // scroll=0 state (opacity 0) and render sections as a white page until a
  // repaint/resize forces a re-measure. Keep them constant so visibility never
  // depends on a scroll measurement.
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 0]);

  return { ref, scrollYProgress, opacity, scale, y };
}
