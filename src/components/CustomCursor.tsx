import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [isEnabled, setIsEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 450, damping: 36, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 450, damping: 36, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setIsEnabled(true);

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      setCursorLabel(cursorTarget?.dataset.cursor || null);
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY, shouldReduceMotion]);

  if (!isEnabled || !isVisible) return null;

  const isExpanded = Boolean(cursorLabel);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:flex items-center justify-center rounded-full"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: isExpanded ? 74 : 18,
        height: isExpanded ? 74 : 18,
        backgroundColor: isExpanded ? '#FFFFFF' : 'rgba(255, 255, 255, 0)',
        borderWidth: isExpanded ? 0 : 1,
        borderColor: isExpanded ? 'rgba(0,0,0,0)' : 'rgba(115, 115, 115, 0.45)',
        boxShadow: isExpanded ? '0 10px 30px rgba(0,0,0,0.22)' : 'none',
      }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {cursorLabel ? (
        <span className="font-display text-[11px] font-medium tracking-tight text-[#171717]">
          {cursorLabel}
        </span>
      ) : null}
    </motion.div>
  );
}
