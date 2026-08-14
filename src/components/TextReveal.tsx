import type { CSSProperties } from 'react';
import { useReveal } from '../hooks/useReveal';

interface TextRevealProps {
  text: string;
  className?: string;
  /** A single word, or a contiguous phrase, to wrap in `highlightClass`. */
  highlightWord?: string;
  highlightClass?: string;
  /** Animate on mount instead of on viewport entry (above-the-fold text). */
  immediate?: boolean;
}

const stripPunctuation = (word: string) => word.replace(/[^a-zA-Z]/g, '');

/**
 * Reveals text word-by-word with a CSS stagger. Uses useReveal so it never
 * gets stuck hidden on iOS Safari (unlike framer-motion's whileInView).
 */
export default function TextReveal({
  text,
  className = '',
  highlightWord,
  highlightClass = '',
  immediate = false,
}: TextRevealProps) {
  const ref = useReveal<HTMLSpanElement>({ immediate });
  const words = text.split(' ');

  const highlightTokens = highlightWord ? highlightWord.split(' ') : [];
  const highlightStart = highlightTokens.length
    ? words.findIndex((_, start) =>
        highlightTokens.every(
          (token, offset) => stripPunctuation(words[start + offset] ?? '') === token
        )
      )
    : -1;

  return (
    <span ref={ref} className={`reveal-words ${className}`.trim()}>
      {words.map((word, i) => {
        const isHighlight =
          highlightStart !== -1 &&
          i >= highlightStart &&
          i < highlightStart + highlightTokens.length;
        return (
          <span
            key={i}
            className={`reveal-word ${isHighlight ? highlightClass : ''}`.trim()}
            style={{ '--i': i, marginRight: '0.3em' } as CSSProperties}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}
