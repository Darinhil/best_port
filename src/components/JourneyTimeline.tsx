import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { usePortfolio } from '../i18n/usePortfolio';
import { EDITORIAL_EASE, WordReveal } from './Reveal';

const SNAKE_YELLOW = '#FFC61A';
const SNAKE_BLUE = '#1E4FB5';
const SNAKE_CENTER_X = 28;
const SNAKE_AMPLITUDE = 11;
const SNAKE_WAVELENGTH = 190;
const BODY_WIDTH = 16;
// How far past the current milestone the body runs, so the head rests just below it
const TAIL_TO_HEAD_EXTRA = 30;
// Marker sits level with the stage pill on the first line of each milestone
const MARKER_OFFSET_Y = 11;

function snakeX(y: number): number {
  return SNAKE_CENTER_X + SNAKE_AMPLITUDE * Math.sin((y / SNAKE_WAVELENGTH) * Math.PI * 2);
}

function buildSnakePath(endY: number): string {
  let d = `M ${snakeX(0).toFixed(2)} 0`;
  for (let y = 6; y < endY; y += 6) {
    d += ` L ${snakeX(y).toFixed(2)} ${y}`;
  }
  return `${d} L ${snakeX(endY).toFixed(2)} ${endY}`;
}

interface TimelineLayout {
  height: number;
  markerYs: number[];
}

export function JourneyTimeline() {
  const { t } = useLanguage();
  const { journey: milestones } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();

  // The snake crawls up to where I am now; later stages wait on the dotted trail
  const currentIndex = Math.max(
    0,
    milestones.findIndex((milestone) => milestone.status === 'current')
  );

  const listRef = useRef<HTMLOListElement>(null);
  const bodyPathRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const [layout, setLayout] = useState<TimelineLayout | null>(null);
  const [reachedCount, setReachedCount] = useState(0);

  // The snake slithers down as the list scrolls through the middle of the screen
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 55%'],
  });
  const crawlProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const fullyDrawn = useMotionValue(1);

  // Milestone heights change with the language and the screen width, so re-measure on resize
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const items = Array.from(list.querySelectorAll<HTMLLIElement>(':scope > li'));
      setLayout({
        height: list.offsetHeight,
        markerYs: items.map((item) => item.offsetTop + MARKER_OFFSET_Y),
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [milestones]);

  const snakeEndY = layout ? layout.markerYs[currentIndex] + TAIL_TO_HEAD_EXTRA : 0;
  const trailEndY = layout ? layout.markerYs[layout.markerYs.length - 1] : 0;
  const snakePath = layout ? buildSnakePath(snakeEndY) : '';
  const trailPath = layout ? buildSnakePath(Math.max(trailEndY, snakeEndY)) : '';

  // Path length only changes with the path itself; measured once per layout instead of every frame
  const pathLengthRef = useRef(0);

  // Moves the head to the tip of the drawn body and turns it along the curve
  const placeHead = useCallback(
    (progress: number) => {
      const path = bodyPathRef.current;
      const head = headRef.current;
      if (!path || !head || !layout) return;
      const total = pathLengthRef.current || path.getTotalLength();
      const at = Math.max(1, Math.min(total, progress * total));
      const point = path.getPointAtLength(at);
      const behind = path.getPointAtLength(at - 1);
      const angle = (Math.atan2(point.y - behind.y, point.x - behind.x) * 180) / Math.PI - 90;
      head.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`);
      const reached = layout.markerYs
        .slice(0, currentIndex + 1)
        .filter((y) => y <= point.y + 4).length;
      setReachedCount((prev) => (prev === reached ? prev : reached));
    },
    [layout, currentIndex]
  );

  useMotionValueEvent(crawlProgress, 'change', (progress) => {
    if (!shouldReduceMotion) placeHead(progress);
  });

  useLayoutEffect(() => {
    pathLengthRef.current = bodyPathRef.current?.getTotalLength() ?? 0;
    placeHead(shouldReduceMotion ? 1 : crawlProgress.get());
  }, [placeHead, snakePath, shouldReduceMotion, crawlProgress]);

  const svgHeight = layout ? Math.max(layout.height, snakeEndY + 30) : 0;
  const region = { x: -40, y: -40, width: 136, height: svgHeight + 80 };

  return (
    <div className="mt-24 grid grid-cols-1 gap-12 border-t border-line/80 pt-16 md:mt-28 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <h3
          className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1] tracking-[-0.03em] text-ink lg:sticky lg:top-28"
          style={{ textWrap: 'balance' }}
        >
          <WordReveal text={t.about.journeyHeading} />
        </h3>
      </div>

      <ol ref={listRef} className="relative lg:col-span-7">
        {layout && (
          <svg
            aria-hidden="true"
            width={56}
            height={svgHeight}
            viewBox={`0 0 56 ${svgHeight}`}
            className="pointer-events-none absolute left-0 top-0 overflow-visible"
          >
            <defs>
              <filter id="journey-snake-glow" filterUnits="userSpaceOnUse" {...region}>
                <feGaussianBlur stdDeviation="7" />
              </filter>
              <filter id="journey-snake-shadow" filterUnits="userSpaceOnUse" {...region}>
                <feGaussianBlur stdDeviation="3.5" />
              </filter>
              <pattern id="journey-snake-scales" width="8" height="7" patternUnits="userSpaceOnUse">
                <path
                  d="M2 0 L6 0 L8 3.5 L6 7 L2 7 L0 3.5 Z"
                  fill="none"
                  stroke="rgba(10,20,60,0.22)"
                  strokeWidth="0.6"
                />
              </pattern>
              <radialGradient id="journey-snake-head" cx="40%" cy="35%" r="75%">
                <stop offset="0%" stopColor="#FFE680" />
                <stop offset="60%" stopColor={SNAKE_YELLOW} />
                <stop offset="100%" stopColor="#E0A800" />
              </radialGradient>
              {/* Butt-capped so the reveal edge stops exactly where the head sits */}
              <mask id="journey-snake-reveal" maskUnits="userSpaceOnUse" {...region}>
                <motion.path
                  d={snakePath}
                  fill="none"
                  stroke="white"
                  strokeWidth="70"
                  strokeLinecap="butt"
                  style={{ pathLength: shouldReduceMotion ? fullyDrawn : crawlProgress }}
                />
              </mask>
            </defs>

            {/* Dotted trail through every stage, including the ones still ahead */}
            <path
              d={trailPath}
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="1 7"
              className="stroke-line-strong"
            />

            <g mask="url(#journey-snake-reveal)">
              <path
                d={snakePath}
                fill="none"
                stroke={SNAKE_YELLOW}
                strokeWidth={BODY_WIDTH + 12}
                strokeLinecap="round"
                opacity="0.45"
                filter="url(#journey-snake-glow)"
              />
              <path
                d={snakePath}
                transform="translate(3 6)"
                fill="none"
                stroke="rgba(0,0,0,0.22)"
                strokeWidth={BODY_WIDTH}
                strokeLinecap="round"
                filter="url(#journey-snake-shadow)"
              />
              {/* Darker rim, blue base, then yellow bands dashed along the body */}
              <path
                d={snakePath}
                fill="none"
                stroke="#0E2A6B"
                strokeWidth={BODY_WIDTH + 1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={bodyPathRef}
                d={snakePath}
                fill="none"
                stroke={SNAKE_BLUE}
                strokeWidth={BODY_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={snakePath}
                fill="none"
                stroke={SNAKE_YELLOW}
                strokeWidth={BODY_WIDTH}
                strokeDasharray="26 20"
                strokeLinejoin="round"
              />
              <path
                d={snakePath}
                fill="none"
                stroke="url(#journey-snake-scales)"
                strokeWidth={BODY_WIDTH - 1}
                strokeLinejoin="round"
              />
              {/* Off-center highlight and shade give the body its rounded, tube-like volume */}
              <path
                d={snakePath}
                transform="translate(3.5 0)"
                fill="none"
                stroke="rgba(0,0,0,0.16)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d={snakePath}
                transform="translate(-3.5 0)"
                fill="none"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            {layout.markerYs.map((y, index) => {
              const cx = snakeX(y);

              if (index > currentIndex) {
                return (
                  <circle
                    key={index}
                    cx={cx}
                    cy={y}
                    r="5.5"
                    strokeWidth="1.5"
                    strokeDasharray="2 2.5"
                    className="fill-page stroke-line-strong"
                  />
                );
              }

              const isReached = index < reachedCount;

              if (index === currentIndex && isReached) {
                return (
                  <g key={index}>
                    <circle
                      cx={cx}
                      cy={y}
                      r="7"
                      fill="#12B33F"
                      opacity="0.4"
                      className="origin-center animate-ping [transform-box:fill-box] motion-reduce:animate-none"
                    />
                    <circle cx={cx} cy={y} r="6" fill="#12B33F" strokeWidth="2.5" className="stroke-page" />
                  </g>
                );
              }

              return (
                <circle
                  key={index}
                  cx={cx}
                  cy={y}
                  r="5.5"
                  stroke={isReached ? SNAKE_BLUE : undefined}
                  strokeWidth={isReached ? 2.5 : 2}
                  className={`fill-surface transition-[stroke] duration-300 ${isReached ? '' : 'stroke-line-strong'}`}
                />
              );
            })}

            {/* Head is drawn pointing down from its neck at the origin; placeHead moves and turns it */}
            <g ref={headRef}>
              <path
                d="M -11 -2 C -13 9, -9 22, 0 27 C 9 22, 13 9, 11 -2 C 7 -5, -7 -5, -11 -2 Z"
                fill="url(#journey-snake-head)"
                stroke="#C98F00"
                strokeWidth="0.8"
              />
              <path d="M -9.5 1 C -8 -2, -3.5 -2.5, -2.5 3 C -4.5 6, -8 5.5, -9.5 1 Z" fill={SNAKE_BLUE} />
              <path d="M 9.5 1 C 8 -2, 3.5 -2.5, 2.5 3 C 4.5 6, 8 5.5, 9.5 1 Z" fill={SNAKE_BLUE} />
              <ellipse cx="-3.5" cy="6" rx="2.5" ry="5" fill="rgba(255,255,255,0.4)" />
              <circle cx="-5.5" cy="12" r="2.9" fill="#0B1E5B" />
              <circle cx="5.5" cy="12" r="2.9" fill="#0B1E5B" />
              <circle cx="-5.5" cy="12.4" r="1.4" fill="#000000" />
              <circle cx="5.5" cy="12.4" r="1.4" fill="#000000" />
              <circle cx="-6.3" cy="11.1" r="0.85" fill="#FFFFFF" />
              <circle cx="4.7" cy="11.1" r="0.85" fill="#FFFFFF" />
              <ellipse cx="-1.8" cy="22" rx="0.7" ry="1" fill="#5C4300" />
              <ellipse cx="1.8" cy="22" rx="0.7" ry="1" fill="#5C4300" />
            </g>
          </svg>
        )}

        {milestones.map((milestone) => {
          const isCurrent = milestone.status === 'current';
          const isUpcoming = milestone.status === 'upcoming';

          return (
            <motion.li
              key={milestone.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, filter: 'blur(6px)' }}
              // Drop the filter once revealed so each milestone isn't left as its own filter layer
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="relative pb-10 pl-16 last:pb-0"
            >
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    isCurrent
                      ? 'bg-[#12B33F]/12 text-[#0E8A31] dark:text-[#4ADE80]'
                      : isUpcoming
                        ? 'border border-dashed border-line-strong text-neutral-500'
                        : 'bg-ink text-page'
                  }`}
                >
                  {milestone.stage}
                </span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isCurrent ? 'font-medium text-[#0E8A31] dark:text-[#4ADE80]' : 'text-neutral-400'
                  }`}
                >
                  {milestone.date}
                </span>
                {isUpcoming && (
                  <span className="text-[11px] font-medium text-neutral-400">· {t.about.journeyNext}</span>
                )}
              </p>
              <h4
                className={`mt-2 font-display text-lg font-medium tracking-tight sm:text-xl ${
                  isUpcoming ? 'text-muted' : 'text-ink'
                }`}
              >
                {milestone.title}
              </h4>
              <p
                className={`mt-1 text-sm leading-relaxed sm:text-[15px] ${
                  isUpcoming ? 'text-neutral-400' : 'text-body'
                }`}
              >
                {milestone.text}
              </p>
              {milestone.skills.length > 0 && (
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {milestone.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[12px] font-medium text-body"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              )}
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
