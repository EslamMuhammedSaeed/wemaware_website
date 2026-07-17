import { motion } from 'framer-motion';
import { wordReveal, wordChild } from '../hooks/useRevealAnimation';

interface TextRevealProps {
  text: string;
  className?: string;
  highlightWord?: string;
  highlightClass?: string;
  /** Animate on mount instead of on viewport entry. Use for above-the-fold
   *  text: iOS Safari can delay IntersectionObserver until user interaction,
   *  leaving whileInView content invisible. */
  immediate?: boolean;
}

export default function TextReveal({
  text,
  className = '',
  highlightWord,
  highlightClass = '',
  immediate = false,
}: TextRevealProps) {
  const words = text.split(' ');

  return (
    <motion.span
      className={className}
      variants={wordReveal}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : {
            whileInView: 'visible',
            viewport: { once: true, amount: 0.2, margin: '0px 0px 100px 0px' },
          })}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordChild}
          style={{ display: 'inline-block', marginRight: '0.3em' }}
          className={highlightWord && word.replace(/[^a-zA-Z]/g, '') === highlightWord ? highlightClass : ''}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}
