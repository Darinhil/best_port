import { Fragment, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

const WORD_VARIANTS = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.85, ease: EDITORIAL_EASE } },
};

interface WordRevealProps {
  text: string;
  delay?: number;
  className?: string;
}

/** Slides each word up from behind a mask, in sequence, once the text scrolls into view. */
export function WordReveal({ text, delay = 0, className = '' }: WordRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={`block ${className}`}>{text}</span>;
  }

  const words = text.split(' ');

  return (
    <motion.span
      // Remount on language change so the new words animate in too
      key={text}
      className={`block ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
    >
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {/* Vertical padding keeps Khmer vowels and subscripts outside the clip */}
          <span className="inline-block overflow-hidden py-[0.14em] -my-[0.14em] align-bottom">
            <motion.span className="inline-block" variants={WORD_VARIANTS}>
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 && ' '}
        </Fragment>
      ))}
    </motion.span>
  );
}

export const STAGGER_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 18, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EDITORIAL_EASE } },
};

interface StaggerGroupProps {
  children: ReactNode;
  as?: 'div' | 'ul';
  stagger?: number;
  delay?: number;
  className?: string;
}

/** Reveals its STAGGER_ITEM_VARIANTS children one after another when scrolled into view. */
export function StaggerGroup({
  children,
  as = 'div',
  stagger = 0.05,
  delay = 0,
  className = '',
}: StaggerGroupProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = as === 'ul' ? motion.ul : motion.div;

  return (
    <Component
      className={className}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </Component>
  );
}

interface LineRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function LineReveal({ children, delay = 0, className = '' }: LineRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.78,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  delay = 0,
  className = '',
  yOffset = 28,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset, filter: 'blur(8px)' }}
      // Drop the filter afterwards so it doesn't trap fixed-position descendants
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

interface ClipRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ClipReveal({ children, delay = 0, className = '' }: ClipRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(12% 0% 0% 0% round 16px)', opacity: 0.2 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.85,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
