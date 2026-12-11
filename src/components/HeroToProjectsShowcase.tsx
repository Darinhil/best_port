import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import {
  computeCardMorphFrame,
  computeMorphProgress,
  type RectBox,
} from '../utils/scrollMorph';
import { Hero } from './Hero';
import { ProjectsSection } from './ProjectsSection';
import { TechMarquee } from './TechMarquee';

interface MorphMetrics {
  heroRect: RectBox;
  slotRects: RectBox[];
  startY: number;
  endY: number;
}

const SHOWCASE_PROJECTS: ProjectItem[] = PROJECTS.slice(0, 4);
const SPRING_CONFIG = { stiffness: 280, damping: 30, mass: 0.55 };

interface MorphCardItemProps {
  project: ProjectItem;
  cardIndex: number;
  activeHeroIndex: number;
  deckHovered: boolean;
  metrics: MorphMetrics;
  progressValue: ReturnType<typeof useMotionValue<number>>;
  visible: boolean;
}

function MorphCardItem({
  project,
  cardIndex,
  activeHeroIndex,
  deckHovered,
  metrics,
  progressValue,
  visible,
}: MorphCardItemProps) {
  const { t } = useLanguage();
  const slotRect = metrics.slotRects[cardIndex];
  const initial = computeCardMorphFrame({
    cardIndex,
    activeHeroIndex,
    totalCards: SHOWCASE_PROJECTS.length,
    progress: progressValue.get(),
    heroRect: metrics.heroRect,
    slotRect,
    deckHovered,
  });

  const x = useMotionValue(initial.x);
  const y = useMotionValue(initial.y);
  const scale = useMotionValue(initial.scale);
  const rotate = useMotionValue(initial.rotate);
  const overlayOpacity = useMotionValue(initial.overlayOpacity);
  const zIndex = useMotionValue(initial.zIndex);

  const syncFrameImmediate = (progress: number) => {
    const frame = computeCardMorphFrame({
      cardIndex,
      activeHeroIndex,
      totalCards: SHOWCASE_PROJECTS.length,
      progress,
      heroRect: metrics.heroRect,
      slotRect,
      deckHovered,
    });
    x.set(frame.x);
    y.set(frame.y);
    scale.set(frame.scale);
    rotate.set(frame.rotate);
    overlayOpacity.set(frame.overlayOpacity);
    zIndex.set(frame.zIndex);
  };

  useMotionValueEvent(progressValue, 'change', (latest) => {
    syncFrameImmediate(latest);
  });

  useEffect(() => {
    const currentProgress = progressValue.get();
    const frame = computeCardMorphFrame({
      cardIndex,
      activeHeroIndex,
      totalCards: SHOWCASE_PROJECTS.length,
      progress: currentProgress,
      heroRect: metrics.heroRect,
      slotRect,
      deckHovered,
    });
    zIndex.set(frame.zIndex);
    overlayOpacity.set(frame.overlayOpacity);
    if (currentProgress < 0.08) {
      animate(x, frame.x, SPRING_CONFIG);
      animate(y, frame.y, SPRING_CONFIG);
      animate(scale, frame.scale, SPRING_CONFIG);
      animate(rotate, frame.rotate, SPRING_CONFIG);
    } else {
      x.set(frame.x);
      y.set(frame.y);
      scale.set(frame.scale);
      rotate.set(frame.rotate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeHeroIndex, deckHovered, metrics]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        left: slotRect.left,
        top: slotRect.top,
        width: slotRect.width,
        height: slotRect.height,
        x,
        y,
        scale,
        rotate,
        zIndex,
        opacity: visible ? 1 : 0,
      }}
      className="pointer-events-none absolute overflow-hidden rounded-2xl bg-placeholder shadow-[0_20px_50px_rgba(0,0,0,0.16)] will-change-transform"
    >
      <img
        src={project.image}
        alt=""
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
      />
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
        <div className="absolute left-4 top-4">
          <span className="inline-flex items-center rounded-full bg-black/75 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
            {t.projects.categories[project.category]}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
          <p className="font-display text-lg font-medium tracking-tight text-white sm:text-xl">
            {project.title}
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.projects.viewProject}</span>
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function HeroToProjectsShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const heroDeckRef = useRef<HTMLDivElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [deckHovered, setDeckHovered] = useState(false);
  const [metrics, setMetrics] = useState<MorphMetrics | null>(null);
  const [morphPhase, setMorphPhase] = useState<'hero' | 'flying' | 'landed'>('hero');

  const { scrollY } = useScroll();
  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, { stiffness: 340, damping: 34, mass: 0.45 });

  const morphEligible =
    !shouldReduceMotion &&
    activeCategory === 'All' &&
    metrics !== null &&
    metrics.slotRects.length === SHOWCASE_PROJECTS.length;

  useEffect(() => {
    const measure = () => {
      if (shouldReduceMotion || window.innerWidth < 768 || activeCategory !== 'All') {
        setMetrics(null);
        return;
      }

      const stageEl = stageRef.current;
      const heroEl = heroDeckRef.current;
      const gridEl = gridContainerRef.current;
      const slots = slotRefs.current;

      if (!stageEl || !heroEl || !gridEl || slots.some((el) => !el)) {
        return;
      }

      const stageBox = stageEl.getBoundingClientRect();
      const heroBox = heroEl.getBoundingClientRect();
      const gridBox = gridEl.getBoundingClientRect();

      if (heroBox.width < 100 || gridBox.width < 100) return;

      const slotRects: RectBox[] = slots.map((el) => {
        const b = el!.getBoundingClientRect();
        return {
          left: b.left - stageBox.left,
          top: b.top - stageBox.top,
          width: b.width,
          height: b.height,
        };
      });

      const heroRect: RectBox = {
        left: heroBox.left - stageBox.left,
        top: heroBox.top - stageBox.top,
        width: heroBox.width,
        height: heroBox.height,
      };

      const startY = Math.max(0, Math.round(stageBox.top + window.scrollY));
      const gridDocTop = gridBox.top + window.scrollY;
      const endY = Math.max(startY + 420, Math.round(gridDocTop - window.innerHeight * 0.32));

      setMetrics({
        heroRect,
        slotRects,
        startY,
        endY,
      });

      const currentP = computeMorphProgress(window.scrollY, startY, endY);
      rawProgress.set(currentP);
      smoothProgress.jump(currentP);
      setMorphPhase(currentP >= 0.99 ? 'landed' : currentP < 0.08 ? 'hero' : 'flying');
    };

    const rafId = requestAnimationFrame(measure);
    window.addEventListener('resize', measure, { passive: true });
    document.fonts?.ready.then(measure).catch(() => {});

    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
      ro.disconnect();
    };
  }, [activeCategory, shouldReduceMotion, rawProgress, smoothProgress]);

  useMotionValueEvent(scrollY, 'change', (latestY) => {
    if (!metrics) return;
    const nextP = computeMorphProgress(latestY, metrics.startY, metrics.endY);
    rawProgress.set(nextP);
  });

  useMotionValueEvent(smoothProgress, 'change', (p) => {
    if (!morphEligible) return;
    const nextPhase = p >= 0.992 ? 'landed' : p < 0.08 ? 'hero' : 'flying';
    setMorphPhase((prev) => (prev === nextPhase ? prev : nextPhase));
  });

  const hideInlineHeroDeck = morphEligible;
  const showGridCards = !morphEligible || morphPhase === 'landed';
  const showOverlayCards = morphEligible && morphPhase !== 'landed';

  return (
    <div
      ref={stageRef}
      data-morph-phase={morphEligible ? morphPhase : 'static'}
      className="relative"
    >
      <Hero
        deckRef={heroDeckRef}
        activeIndex={activeHeroIndex}
        onCycleDeck={() => setActiveHeroIndex((prev) => (prev + 1) % SHOWCASE_PROJECTS.length)}
        deckHovered={deckHovered}
        onDeckHoverChange={setDeckHovered}
        hideCards={hideInlineHeroDeck}
        interactiveHeroDeck={!morphEligible || morphPhase === 'hero'}
      />

      <TechMarquee />

      <ProjectsSection
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        gridRef={gridContainerRef}
        slotRefs={slotRefs}
        showGridCards={showGridCards}
      />

      {morphEligible && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-x-clip ${
            showOverlayCards ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {SHOWCASE_PROJECTS.map((project, index) => (
            <MorphCardItem
              key={project.id}
              project={project}
              cardIndex={index}
              activeHeroIndex={activeHeroIndex}
              deckHovered={deckHovered}
              metrics={metrics}
              progressValue={smoothProgress}
              visible={showOverlayCards}
            />
          ))}
        </div>
      )}
    </div>
  );
}
