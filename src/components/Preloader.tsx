import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from './Reveal';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible || shouldReduceMotion) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 650);

    return () => window.clearTimeout(timer);
  }, [visible, shouldReduceMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          data-testid="page-preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111] px-6 py-8 text-[#FAFAFA] md:px-14"
        >
          <div className="flex items-center justify-between text-xs tracking-tight text-neutral-400">
            <span>Tha Darinhil</span>
            <span>Cambodia</span>
          </div>
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="font-display text-4xl font-medium tracking-[-0.03em] md:text-6xl"
            >
              Building digital experiences.
            </motion.p>
          </div>
          <div className="flex items-center justify-between text-xs text-neutral-500">
            <span>Full Stack Developer</span>
            <span>Portfolio 2026</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
