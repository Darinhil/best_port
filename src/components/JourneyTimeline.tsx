import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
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
const SNAKE_NAVY = '#0E2A6B';
const SNAKE_CENTER_X = 28;
const SNAKE_AMPLITUDE = 11;
const SNAKE_WAVELENGTH = 190;
const BODY_WIDTH = 16;
// Stretch of body over which it narrows down to the tip of the tail
const TAIL_LENGTH = 90;
// Chevron bands on the back: one every BAND_PERIOD px of body, each BAND_LENGTH long, pointing at the head
const BAND_PERIOD = 30;
const BAND_LENGTH = 12;
const BAND_POINT = 5;
// Head outline, drawn pointing down from its neck at the origin
const SNAKE_HEAD_PATH =
  'M -8 -5 C -13.5 1, -14 9, -11 15 C -8 21, -4 26, 0 26.5 C 4 26, 8 21, 11 15 C 14 9, 13.5 1, 8 -5 C 4 -7, -4 -7, -8 -5 Z';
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

interface SpinePoint {
  x: number;
  y: number;
  // Unit normal pointing to the snake's left (screen left while it heads down)
  nx: number;
  ny: number;
  // Distance along the body from the tail
  s: number;
}

function halfWidth(s: number): number {
  return (BODY_WIDTH / 2) * Math.max(0.12, Math.min(1, s / TAIL_LENGTH) ** 0.6);
}

function sampleSpine(endY: number): SpinePoint[] {
  const points: { x: number; y: number }[] = [];
  for (let y = 0; y < endY; y += 4) points.push({ x: snakeX(y), y });
  points.push({ x: snakeX(endY), y: endY });

  let s = 0;
  return points.map((p, i) => {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(points.length - 1, i + 1)];
    if (i > 0) s += Math.hypot(p.x - prev.x, p.y - prev.y);
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const len = Math.hypot(tx, ty) || 1;
    return { x: p.x, y: p.y, nx: -ty / len, ny: tx / len, s };
  });
}

/** Point at distance s along the body, pushed sideways by `side` half-widths (+ = left). */
function spineAt(spine: SpinePoint[], s: number, side: number): string {
  let lo = 0;
  let hi = spine.length - 1;
  const at = Math.max(0, Math.min(spine[hi].s, s));
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (spine[mid].s <= at) lo = mid;
    else hi = mid;
  }
  const a = spine[lo];
  const b = spine[hi];
  const t = b.s === a.s ? 0 : (at - a.s) / (b.s - a.s);
  const offset = halfWidth(at) * side;
  const x = a.x + (b.x - a.x) * t + (a.nx + (b.nx - a.nx) * t) * offset;
  const y = a.y + (b.y - a.y) * t + (a.ny + (b.ny - a.ny) * t) * offset;
  return `${x.toFixed(2)} ${y.toFixed(2)}`;
}

/** A line running alongside the spine, `side` half-widths off it, so it tapers with the tail. */
function offsetLine(spine: SpinePoint[], side: number): string {
  return spine
    .map((p, i) => {
      const offset = halfWidth(p.s) * side;
      return `${i === 0 ? 'M' : 'L'} ${(p.x + p.nx * offset).toFixed(2)} ${(p.y + p.ny * offset).toFixed(2)}`;
    })
    .join(' ');
}

/** Tapered body outline plus chevron bands that bend with the curve. */
function buildSnakeShapes(endY: number) {
  const spine = sampleSpine(endY);
  const total = spine[spine.length - 1].s;
  const right = offsetLine([...spine].reverse(), -1).replace(/^M/, 'L');
  const outline = `${offsetLine(spine, 1)} ${right} Z`;

  let bands = '';
  for (let a = TAIL_LENGTH * 0.4; a + BAND_LENGTH < total - 6; a += BAND_PERIOD) {
    const b = a + BAND_LENGTH;
    const mid = (a + b) / 2;
    // Sides reach past the rim; the body clip trims them flush
    bands += `M ${spineAt(spine, a, 1.4)} L ${spineAt(spine, mid, 1.4)} L ${spineAt(spine, b, 1.4)} L ${spineAt(spine, b + BAND_POINT, 0)} L ${spineAt(spine, b, -1.4)} L ${spineAt(spine, mid, -1.4)} L ${spineAt(spine, a, -1.4)} L ${spineAt(spine, a + BAND_POINT, 0)} Z `;
  }

  return {
    outline,
    bands,
    shade: offsetLine(spine, -0.8),
    highlight: offsetLine(spine, 0.45),
    glint: offsetLine(spine, 0.25),
  };
}

interface TimelineLayout {
  height: number;
  markerYs: number[];
}

export function JourneyTimeline() {
  const { t } = useLanguage();
  const { journey: milestones } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();

  // Summary beside the heading: how far along I am, where I am now, and what's next
  const doneCount = milestones.filter((milestone) => milestone.status === 'done').length;
  const progress = doneCount / milestones.length;
  const nowStage = milestones.find((milestone) => milestone.status === 'current');
  const nextStage = milestones.find((milestone) => milestone.status === 'upcoming');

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
  const shapes = useMemo(() => (snakeEndY > 0 ? buildSnakeShapes(snakeEndY) : null), [snakeEndY]);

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
        {/* Heading and summary stay in view while the timeline scrolls past on wide screens */}
        <div className="lg:sticky lg:top-28">
          <h3
            className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1] tracking-[-0.03em] text-ink"
            style={{ textWrap: 'balance' }}
          >
            <WordReveal text={t.about.journeyHeading} />
          </h3>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EDITORIAL_EASE }}
            className="mt-8 max-w-sm border border-line bg-surface p-5 shadow-[0_18px_44px_rgba(0,0,0,0.06)]"
          >
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-xs font-medium text-muted">{t.about.journeyProgress}</p>
              <p className="font-mono text-xs tabular-nums text-muted">
                {doneCount}/{milestones.length}
              </p>
            </div>
            <p className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-ink">
              {Math.round(progress * 100)}%
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-subtle">
              <motion.div
                initial={shouldReduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: progress }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.35, ease: EDITORIAL_EASE }}
                style={shouldReduceMotion ? { transform: `scaleX(${progress})` } : undefined}
                className="h-full origin-left rounded-full bg-[#2D6DA3]"
              />
            </div>

            <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
              {nowStage && (
                <div className="flex gap-3">
                  <dt className="w-20 shrink-0 text-muted">{t.about.journeyNow}</dt>
                  <dd className="inline-flex items-start gap-2 font-medium text-ink">
                    <span className="relative mt-[0.45em] flex h-2 w-2 shrink-0">
                      <span className="absolute inset-0 animate-ping rounded-full bg-[#12B33F]/60 motion-reduce:animate-none" />
                      <span className="relative h-2 w-2 rounded-full bg-[#12B33F]" />
                    </span>
                    {nowStage.title}
                  </dd>
                </div>
              )}
              {nextStage && (
                <div className="flex gap-3">
                  <dt className="w-20 shrink-0 text-muted">{t.about.journeyNext}</dt>
                  <dd className="text-body">
                    {nextStage.title} <span className="font-mono text-xs text-muted">· {nextStage.date}</span>
                  </dd>
                </div>
              )}
            </dl>
          </motion.div>
        </div>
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
                <feGaussianBlur stdDeviation="6" />
              </filter>
              <filter id="journey-snake-shadow" filterUnits="userSpaceOnUse" {...region}>
                <feGaussianBlur stdDeviation="3" />
              </filter>
              <filter id="journey-snake-soft" filterUnits="userSpaceOnUse" {...region}>
                <feGaussianBlur stdDeviation="1.6" />
              </filter>
              <filter id="journey-snake-feather" filterUnits="userSpaceOnUse" {...region}>
                <feGaussianBlur stdDeviation="4" />
              </filter>
              {/* Overlapping scale arcs */}
              <pattern id="journey-snake-scales" width="7" height="6" patternUnits="userSpaceOnUse">
                <path d="M0 6 Q3.5 0.5 7 6" fill="none" stroke="rgba(8,20,64,0.28)" strokeWidth="0.7" />
                <path d="M-3.5 3 Q0 -2.5 3.5 3 M3.5 3 Q7 -2.5 10.5 3" fill="none" stroke="rgba(8,20,64,0.18)" strokeWidth="0.6" />
              </pattern>
              <radialGradient id="journey-snake-head" cx="38%" cy="30%" r="80%">
                <stop offset="0%" stopColor="#FFF0A8" />
                <stop offset="45%" stopColor={SNAKE_YELLOW} />
                <stop offset="100%" stopColor="#D99A00" />
              </radialGradient>
              {shapes && (
                <clipPath id="journey-snake-body">
                  <path d={shapes.outline} />
                </clipPath>
              )}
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
              {/* Same reveal, feathered, for the glow and shadow so they don't end in a hard line by the head */}
              <mask id="journey-snake-reveal-soft" maskUnits="userSpaceOnUse" {...region}>
                <motion.path
                  d={snakePath}
                  fill="none"
                  stroke="white"
                  strokeWidth="70"
                  strokeLinecap="butt"
                  filter="url(#journey-snake-feather)"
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

            {/* Centre line the head follows; never drawn */}
            <path ref={bodyPathRef} d={snakePath} fill="none" stroke="none" />

            {shapes && (
              <>
                <g mask="url(#journey-snake-reveal-soft)">
                  <path d={shapes.outline} fill="#3B6FE0" opacity="0.3" filter="url(#journey-snake-glow)" />
                  <path
                    d={shapes.outline}
                    transform="translate(3 6)"
                    fill="rgba(0,0,0,0.2)"
                    filter="url(#journey-snake-shadow)"
                  />
                </g>
                <g mask="url(#journey-snake-reveal)">
                  {/* Tapered body with a darker rim */}
                  <path
                    d={shapes.outline}
                    fill={SNAKE_BLUE}
                    stroke={SNAKE_NAVY}
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <g clipPath="url(#journey-snake-body)">
                    <path d={shapes.bands} fill={SNAKE_YELLOW} stroke="#B07A00" strokeWidth="0.8" strokeLinejoin="round" />
                    <path d={shapes.outline} fill="url(#journey-snake-scales)" />
                    {/* Shade on the far side and a highlight on the near one give the body its round volume */}
                    <path
                      d={shapes.shade}
                      fill="none"
                      stroke="rgba(5,15,50,0.4)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      filter="url(#journey-snake-soft)"
                    />
                    <path
                      d={shapes.highlight}
                      fill="none"
                      stroke="rgba(255,255,255,0.55)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    {/* A glint of light that keeps running down the body toward the head */}
                    <path
                      d={shapes.glint}
                      fill="none"
                      stroke="white"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray="14 160"
                      opacity="0.75"
                      filter="url(#journey-snake-soft)"
                      className="animate-snake-glint"
                    />
                  </g>
                </g>
              </>
            )}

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
                d={SNAKE_HEAD_PATH}
                transform="translate(2 4)"
                fill="rgba(0,0,0,0.22)"
                filter="url(#journey-snake-shadow)"
              />
              {/* Forked tongue flicks out from under the snout every few seconds */}
              <path
                d="M 0 25 L 0 33 M 0 33 L -2.8 37 M 0 33 L 2.8 37"
                fill="none"
                stroke="#E11D48"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-snake-tongue"
              />
              <path d={SNAKE_HEAD_PATH} fill="url(#journey-snake-head)" stroke="#B07A00" strokeWidth="0.9" />
              {/* Head markings: a chevron like the ones on the back, and a stripe down the snout */}
              <path
                d="M -6.5 -3 L 0 2.5 L 6.5 -3 L 6.5 0.5 L 0 7 L -6.5 0.5 Z"
                fill={SNAKE_BLUE}
                stroke={SNAKE_NAVY}
                strokeWidth="0.7"
                strokeLinejoin="round"
              />
              <path d="M 0 9.5 L 1.8 13 L 0 18 L -1.8 13 Z" fill={SNAKE_BLUE} />
              <ellipse cx="-5" cy="6" rx="1.8" ry="4.5" fill="rgba(255,255,255,0.4)" transform="rotate(18 -5 6)" />
              {/* Eyes on the sides of the head, with slit pupils */}
              <g className="animate-snake-blink">
                <ellipse cx="-8.2" cy="11" rx="2.7" ry="3.4" fill="#FFF6CC" stroke={SNAKE_NAVY} strokeWidth="1" transform="rotate(-18 -8.2 11)" />
                <ellipse cx="8.2" cy="11" rx="2.7" ry="3.4" fill="#FFF6CC" stroke={SNAKE_NAVY} strokeWidth="1" transform="rotate(18 8.2 11)" />
                <ellipse cx="-8.2" cy="11.2" rx="0.9" ry="2.5" fill="#0B1E5B" transform="rotate(-18 -8.2 11)" />
                <ellipse cx="8.2" cy="11.2" rx="0.9" ry="2.5" fill="#0B1E5B" transform="rotate(18 8.2 11)" />
              </g>
              <ellipse cx="-2.2" cy="22.5" rx="0.8" ry="1.1" fill="#5C4300" />
              <ellipse cx="2.2" cy="22.5" rx="0.8" ry="1.1" fill="#5C4300" />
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
              {milestone.text && (
                <p
                  className={`mt-1 text-sm leading-relaxed sm:text-[15px] ${
                    isUpcoming ? 'text-neutral-400' : 'text-body'
                  }`}
                >
                  {milestone.text}
                </p>
              )}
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
