import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from './Reveal';

interface SectionLabelProps {
  // Two-digit section number, e.g. '01'
  index: string;
  children: ReactNode;
  // The footer sits on a fixed dark background, so it needs light text in both themes
  onDark?: boolean;
  className?: string;
}

/** Small numbered label above each section heading, so every section opens the same way. */
export function SectionLabel({ index, children, onDark = false, className = '' }: SectionLabelProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.p
      initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
      className={`flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
        onDark ? 'text-neutral-400' : 'text-muted'
      } ${className}`}
    >
      <span className={onDark ? 'text-white' : 'text-ink'}>{index}</span>
      <span aria-hidden="true" className={`h-px w-8 ${onDark ? 'bg-neutral-600' : 'bg-line-strong'}`} />
      <span>{children}</span>
    </motion.p>
  );
}
