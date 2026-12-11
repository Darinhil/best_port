import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'motion/react';
import backToTopHero from '../assets/images/back_to_top_hero.png';
import { EDITORIAL_EASE } from './Reveal';

// Launch timeline (seconds): crouch and charge, then blast up off the screen
const CHARGE_S = 0.3;
const FLIGHT_S = 0.85;
const LAUNCH_TOTAL_MS = 1700;
const FLIGHT_EASE = [0.42, 0, 1, 1] as const;
// How far above the viewport the figure flies before it's gone
const EXIT_MARGIN = 120;

// Sparks spray down and out from the boots at liftoff (angle in degrees, 90 = straight down)
const SPARKS = [
  { angle: 20, distance: 46 },
  { angle: 45, distance: 58 },
  { angle: 70, distance: 40 },
  { angle: 90, distance: 52 },
  { angle: 110, distance: 40 },
  { angle: 135, distance: 58 },
  { angle: 160, distance: 46 },
  { angle: 60, distance: 28 },
  { angle: 120, distance: 28 },
];

interface BootThrusterProps {
  left: string;
  top: string;
  firing: boolean;
}

/** Arc-reactor blue jet under one boot: idles short, stretches on hover, blasts when firing. */
function BootThruster({ left, top, firing }: BootThrusterProps) {
  return (
    <span
      aria-hidden="true"
      style={{ left, top }}
      className="pointer-events-none absolute flex -translate-x-1/2 flex-col items-center"
    >
      <span className="h-[4px] w-[7px] rounded-full bg-white shadow-[0_0_5px_2px_rgba(165,243,252,0.95),0_0_12px_4px_rgba(34,211,238,0.6)]" />
      <span
        className={`w-[5px] origin-top animate-thruster rounded-b-full bg-gradient-to-b from-cyan-100 via-cyan-400/70 to-transparent blur-[1px] transition-[height] duration-300 motion-reduce:animate-none ${
          firing ? 'h-11' : 'h-3 group-hover:h-5'
        }`}
      />
    </span>
  );
}

/** The figure plus its two boot jets; boot soles measured from the cutout image. */
function HeroFigure({ firing }: { firing: boolean }) {
  return (
    <>
      <img
        src={backToTopHero}
        loading="lazy"
        decoding="async"
        alt=""
        draggable={false}
        className="block h-24 w-auto select-none drop-shadow-[0_10px_18px_rgba(220,40,40,0.25)]"
      />
      {/* Left boot is fully extended, right knee is bent higher */}
      <BootThruster left="42%" top="98%" firing={firing} />
      <BootThruster left="60%" top="87%" firing={firing} />
    </>
  );
}

interface LaunchRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Full-screen flight: a copy of the figure rockets from the button to off the top of the viewport. */
function LaunchSequence({ rect }: { rect: LaunchRect }) {
  const feetY = rect.top + rect.height;
  const centerX = rect.left + rect.width / 2;
  const flightDistance = feetY + EXIT_MARGIN;
  const chargeShare = CHARGE_S / (CHARGE_S + FLIGHT_S);

  return createPortal(
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      {/* Contrail: grows up from the launch point in step with the flight */}
      <motion.div
        style={{
          left: centerX,
          top: feetY - flightDistance,
          height: flightDistance,
        }}
        className="absolute w-[10px] -translate-x-1/2 origin-bottom"
        initial={{ scaleY: 0, opacity: 1 }}
        animate={{ scaleY: 1, opacity: [1, 1, 0] }}
        transition={{
          scaleY: { delay: CHARGE_S, duration: FLIGHT_S, ease: FLIGHT_EASE },
          opacity: { delay: CHARGE_S, duration: FLIGHT_S + 0.5, times: [0, 0.6, 1] },
        }}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-cyan-400/25 to-cyan-300/60 blur-md" />
        <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-t from-transparent via-cyan-300/70 to-white" />
      </motion.div>

      {/* Ground shockwaves at liftoff */}
      {[0, 0.12].map((extraDelay) => (
        <motion.div
          key={extraDelay}
          style={{ left: centerX, top: feetY }}
          className="absolute h-[8px] w-[26px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: [0.3, 6], opacity: [0.95, 0] }}
          transition={{ delay: CHARGE_S + extraDelay, duration: 0.65, ease: 'easeOut' }}
        />
      ))}

      {/* Sparks */}
      {SPARKS.map((spark, index) => {
        const radians = (spark.angle * Math.PI) / 180;
        return (
          <motion.span
            key={index}
            style={{ left: centerX, top: feetY }}
            className="absolute h-[3px] w-[3px] rounded-full bg-cyan-100 shadow-[0_0_6px_2px_rgba(34,211,238,0.9)]"
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{
              x: Math.cos(radians) * spark.distance,
              y: Math.sin(radians) * spark.distance,
              opacity: [1, 1, 0],
              scale: [1, 0.3],
            }}
            transition={{ delay: CHARGE_S, duration: 0.55, ease: 'easeOut' }}
          />
        );
      })}

      {/* The figure: dip and shake while charging, then rocket upward */}
      <motion.div
        style={{ left: rect.left, top: rect.top, width: rect.width, height: rect.height }}
        className="absolute"
        initial={{ y: 0, x: 0, scale: 1 }}
        animate={{
          y: [0, 6, 6, -flightDistance],
          x: [0, -1.5, 1.5, -1.5, 1.5, 0, 0],
          scale: [1, 0.95, 0.95, 1.1],
        }}
        transition={{
          duration: CHARGE_S + FLIGHT_S,
          y: {
            duration: CHARGE_S + FLIGHT_S,
            times: [0, chargeShare * 0.5, chargeShare, 1],
            ease: ['easeOut', 'linear', FLIGHT_EASE],
          },
          scale: {
            duration: CHARGE_S + FLIGHT_S,
            times: [0, chargeShare * 0.5, chargeShare, 1],
          },
          x: {
            duration: CHARGE_S,
            times: [0, 0.2, 0.4, 0.6, 0.8, 1, 1],
          },
        }}
      >
        <HeroFigure firing />
      </motion.div>

      {/* Flash at the top edge as he leaves the screen */}
      <motion.div
        style={{ left: centerX }}
        className="absolute -top-10 h-24 w-48 -translate-x-1/2 rounded-full bg-cyan-300/70 blur-2xl"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 1.5] }}
        transition={{ delay: CHARGE_S + FLIGHT_S * 0.8, duration: 0.6, ease: 'easeOut' }}
      />
    </div>,
    document.body
  );
}

export function BackToTopHero({ label }: { label: string }) {
  const shouldReduceMotion = useReducedMotion();
  const figureRef = useRef<HTMLSpanElement>(null);
  const [launchRect, setLaunchRect] = useState<LaunchRect | null>(null);
  const launching = launchRect !== null;

  const scrollToTop = () => {
    const figure = figureRef.current;
    if (shouldReduceMotion || !figure || launching) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const { left, top, width, height } = figure.getBoundingClientRect();
    setLaunchRect({ left, top, width, height });
    // The page starts scrolling at liftoff, so he appears to pull it up behind him
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), CHARGE_S * 1000);
    window.setTimeout(() => setLaunchRect(null), LAUNCH_TOTAL_MS);
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={label}
      title={label}
      className="group relative inline-flex h-24 w-14 items-end justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      {/* Ground glow under the hover: faint at rest, brighter on hover */}
      <span
        aria-hidden="true"
        className={`absolute -bottom-1 left-1/2 h-3 w-12 -translate-x-1/2 rounded-full bg-cyan-300/60 blur-md transition-opacity duration-300 ${
          launching ? 'opacity-0' : 'opacity-25 group-hover:opacity-90'
        }`}
      />
      {/* Wrapper bobs on its own so the idle float doesn't fight the hover motion */}
      <span className="relative animate-hover-float">
        <motion.span
          ref={figureRef}
          className="relative block"
          // Hidden while the flying copy is on screen; fades back in once the launch is over
          animate={{ opacity: launching ? 0 : 1 }}
          whileHover={shouldReduceMotion || launching ? undefined : { y: -8 }}
          transition={{ duration: launching ? 0 : 0.45, ease: EDITORIAL_EASE }}
        >
          <HeroFigure firing={false} />
        </motion.span>
      </span>

      {launchRect && <LaunchSequence rect={launchRect} />}
    </button>
  );
}
