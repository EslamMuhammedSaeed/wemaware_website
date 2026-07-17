import { createElement, type ElementType, type ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

type RevealVariant = 'up' | 'fade' | 'left' | 'right' | 'scale';

interface RevealOwnProps {
  as?: ElementType;
  variant?: RevealVariant;
  /** Stagger delay in milliseconds. */
  delay?: number;
  /** Reveal on mount instead of on scroll (above-the-fold content). */
  immediate?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * Wraps children in an element that animates in via CSS once revealed.
 * Visibility is CSS-driven and fail-safe (see useReveal), so it never gets
 * stuck hidden on iOS Safari the way framer-motion's JS animations can.
 */
export default function Reveal({
  as = 'div',
  variant = 'up',
  delay = 0,
  immediate = false,
  className = '',
  children,
  ...rest
}: RevealOwnProps & Record<string, unknown>) {
  const ref = useReveal<HTMLElement>({ immediate });

  const classes = ['reveal', `reveal-${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return createElement(
    as,
    {
      ref,
      className: classes,
      style: delay ? { '--reveal-delay': `${delay}ms` } : undefined,
      ...rest,
    },
    children
  );
}
