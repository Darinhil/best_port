import { motion, useAnimate, useReducedMotion } from 'motion/react';

const HOODIE = '#2A3040';
const HAIR = '#101114';
const SKIN = '#FAD7BD';

export type MascotPose = 'sign' | 'wave' | 'jetpack';

// Drawing size in viewBox units; the feet sit on the bottom edge
const VIEW_W = 64;
const VIEW_H = 88;

// Arm strokes per pose, shoulder to hand
const ARMS: Record<MascotPose, { left: string; right: string; leftHand: [number, number]; rightHand: [number, number] }> = {
  // Both raised to hold a sign overhead
  sign: { left: 'M20 52 Q11 36 18 13', right: 'M44 52 Q53 36 46 13', leftHand: [18, 11.5], rightHand: [46, 11.5] },
  // Left at the side, right up to wave
  wave: { left: 'M20 52 Q14 60 16.5 67', right: 'M44 51 Q55 42 55 27', leftHand: [16.5, 68.5], rightHand: [55, 25] },
  // Both down at the sides, gripping the jetpack straps
  jetpack: { left: 'M20 52 Q15 60 17.5 66', right: 'M44 52 Q49 60 46.5 66', leftHand: [17.5, 67.5], rightHand: [46.5, 67.5] },
};

interface MascotFigureProps {
  pose: MascotPose;
  height?: number;
  // Sets the outline color through currentColor; transparent on light pages, light on dark ones
  className?: string;
}

/** The little me: messy hair, hoodie, and headphones, like the avatar. */
export function MascotFigure({ pose, height = 99, className = 'text-transparent dark:text-neutral-400' }: MascotFigureProps) {
  const arms = ARMS[pose];
  const armPath = `${arms.left} ${pose === 'wave' ? '' : arms.right}`;

  return (
    <svg
      aria-hidden="true"
      width={(height * VIEW_W) / VIEW_H}
      height={height}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className={`overflow-visible ${className}`}
    >
      <ellipse cx="32" cy="86" rx="15" ry="2.5" fill="rgba(0,0,0,0.18)" />

      {pose === 'jetpack' && (
        <g>
          {/* Twin tanks on the back, peeking out either side of the body */}
          <rect x="10" y="44" width="9" height="22" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          <rect x="45" y="44" width="9" height="22" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          <rect x="10" y="44" width="9" height="5" rx="2.5" fill="#E11D48" />
          <rect x="45" y="44" width="9" height="5" rx="2.5" fill="#E11D48" />
          <path d="M11.5 66 L17.5 66 L16.5 70 L12.5 70 Z M46.5 66 L52.5 66 L51.5 70 L47.5 70 Z" fill="#475569" />
        </g>
      )}

      {/* Legs and sneakers */}
      <rect x="24" y="67" width="6.5" height="14" rx="2.5" fill="#262B36" />
      <rect x="33.5" y="67" width="6.5" height="14" rx="2.5" fill="#262B36" />
      <ellipse cx="26" cy="82.5" rx="5.5" ry="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1" />
      <ellipse cx="38" cy="82.5" rx="5.5" ry="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1" />

      {/* Arms; the wider currentColor pass outlines them */}
      <path d={armPath} fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <path d={armPath} fill="none" stroke={HOODIE} strokeWidth="7" strokeLinecap="round" />
      <circle cx={arms.leftHand[0]} cy={arms.leftHand[1]} r="3.6" fill={SKIN} stroke="#E0B394" strokeWidth="0.8" />
      {pose !== 'wave' && (
        <circle cx={arms.rightHand[0]} cy={arms.rightHand[1]} r="3.6" fill={SKIN} stroke="#E0B394" strokeWidth="0.8" />
      )}
      {pose === 'sign' && (
        // Hoodie sleeve stripes
        <path d="M14.6 40 Q13 34 14 28 M49.4 40 Q51 34 50 28" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
      )}

      {/* Hoodie with drawstrings */}
      <path
        d="M18 53 Q18 46 25 45 L39 45 Q46 46 46 53 L47 70 Q32 74 17 70 Z"
        fill={HOODIE}
        stroke="currentColor"
        strokeWidth="1"
      />
      <path d="M28.5 48 L28 57 M35.5 48 L36 57" stroke="#FFFFFF" strokeWidth="1.1" strokeLinecap="round" />

      {pose === 'wave' && (
        // Drawn after the body so the raised arm sits in front; it pivots at the shoulder
        <g className="animate-mascot-wave">
          <path d={arms.right} fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
          <path d={arms.right} fill="none" stroke={HOODIE} strokeWidth="7" strokeLinecap="round" />
          <circle cx={arms.rightHand[0]} cy={arms.rightHand[1]} r="3.6" fill={SKIN} stroke="#E0B394" strokeWidth="0.8" />
        </g>
      )}

      {/* Headphones resting on the neck, with a blue glow like the avatar */}
      <path d="M21 46.5 Q32 55 43 46.5" fill="none" stroke="#262B36" strokeWidth="2.6" />
      <circle cx="21" cy="46.5" r="3.4" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.3" />
      <circle cx="43" cy="46.5" r="3.4" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.3" />

      {/* Head, face and messy hair */}
      <circle cx="32" cy="32" r="13.5" fill={SKIN} />
      <path
        d="M17.5 35 Q14 18 26 13.5 Q32 10.5 39.5 13.5 Q50.5 18 46.5 35 Q45 27 41 24.5 L39.5 29.5 L36 23.5 L33 29 L30 22.5 L27 28.5 L24.5 23.5 Q19.5 26.5 17.5 35 Z"
        fill={HAIR}
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M30 14 Q33 5.5 40.5 8.5 Q36 10 35.5 14.5 Z" fill={HAIR} />
      <g className="animate-mascot-blink">
        <ellipse cx="27" cy="34" rx="1.8" ry="2.4" fill="#1F2937" />
        <ellipse cx="37" cy="34" rx="1.8" ry="2.4" fill="#1F2937" />
        <circle cx="27.6" cy="33.1" r="0.6" fill="#FFFFFF" />
        <circle cx="37.6" cy="33.1" r="0.6" fill="#FFFFFF" />
      </g>
      <ellipse cx="24" cy="38.5" rx="2" ry="1" fill="#F59E9E" opacity="0.7" />
      <ellipse cx="40" cy="38.5" rx="2" ry="1" fill="#F59E9E" opacity="0.7" />
      <path d="M29.5 39.5 Q32 42.2 34.5 39.5" fill="none" stroke="#7C2D12" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/** A jump with a full flip, for when the mascot is clicked or celebrates. */
export function useMascotFlip() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const shouldReduceMotion = useReducedMotion();
  const flip = () => {
    if (shouldReduceMotion || !scope.current) return;
    animate(
      scope.current,
      { y: [0, -58, 0, -9, 0], rotate: [0, 180, 360, 360, 360] },
      { duration: 0.9, times: [0, 0.3, 0.6, 0.8, 1], ease: 'easeOut' }
    );
  };
  return [scope, flip] as const;
}

interface AvailabilityMascotProps {
  label: string;
  cursorLabel: string;
  delay?: number;
}

/**
 * The mascot standing on the hero heading, holding my availability up on a sign.
 * Drops in once the heading has revealed, then idles: a blink, a sway of the sign and the odd hop.
 * Clicking it makes it flip. Positioned by the parent; the feet sit at the bottom edge of this element.
 */
export function AvailabilityMascot({ label, cursorLabel, delay = 0 }: AvailabilityMascotProps) {
  const shouldReduceMotion = useReducedMotion();
  const [flipRef, flip] = useMascotFlip();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { y: -120, opacity: 0 }}
      // Falls, squashes on landing, bounces once and settles
      animate={
        shouldReduceMotion
          ? undefined
          : { y: [-120, 0, -14, 0], scaleY: [1.08, 0.82, 1.05, 1], opacity: [0, 1, 1, 1] }
      }
      transition={{ duration: 0.85, delay, times: [0, 0.45, 0.72, 1], ease: 'easeOut' }}
      style={{ transformOrigin: '50% 100%' }}
    >
      {/* Mouse-only easter egg; the sign's text is still read normally */}
      <div ref={flipRef} onClick={flip} data-cursor={cursorLabel} className="cursor-pointer select-none">
        <div className="animate-mascot-hop flex flex-col items-center">
          <div className="animate-mascot-sway inline-flex items-center gap-2 whitespace-nowrap rounded-lg border-2 border-ink bg-surface px-3 py-1.5 shadow-[0_6px_14px_rgba(0,0,0,0.12)]">
            <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#12B33F]/60 motion-reduce:animate-none" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#12B33F]" />
            </span>
            <span className="text-[11px] font-semibold text-ink sm:text-xs">{label}</span>
          </div>

          {/* Positioned and drawn after the sign so the hands overlap its bottom edge */}
          <div className="relative -mt-3">
            <MascotFigure pose="sign" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
