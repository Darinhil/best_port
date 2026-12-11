import { type RefObject, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { usePortfolio } from '../i18n/usePortfolio';
import { MagneticButton } from './MagneticButton';
import { EDITORIAL_EASE, LineReveal } from './Reveal';

interface HeroProps {
  deckRef?: RefObject<HTMLDivElement | null>;
  activeIndex?: number;
  onCycleDeck?: () => void;
  deckHovered?: boolean;
  onDeckHoverChange?: (hovered: boolean) => void;
  hideCards?: boolean;
  interactiveHeroDeck?: boolean;
}

export function Hero({
  deckRef,
  activeIndex: controlledIndex,
  onCycleDeck,
  deckHovered: controlledHovered,
  onDeckHoverChange,
  hideCards = false,
  interactiveHeroDeck = true,
}: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const { profile, projects } = usePortfolio();
  const deckCards = projects.slice(0, 4).map((project) => ({
    id: project.id,
    image: project.image,
    alt: project.imageAlt,
    label: project.title,
  }));
  const baseDelay = 0.08;
  // The intro drifts up and fades as the page scrolls toward the projects
  const { scrollY } = useScroll();
  const introY = useTransform(scrollY, [0, 600], [0, -90]);
  const introOpacity = useTransform(scrollY, [0, 520], [1, 0]);
  const [internalIndex, setInternalIndex] = useState(0);
  const [internalHovered, setInternalHovered] = useState(false);

  const activeIndex = controlledIndex ?? internalIndex;
  const deckHovered = controlledHovered ?? internalHovered;

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cycleDeck = () => {
    if (onCycleDeck) {
      onCycleDeck();
    } else {
      setInternalIndex((prev) => (prev + 1) % deckCards.length);
    }
  };

  const handleHover = (hovered: boolean) => {
    if (onDeckHoverChange) {
      onDeckHoverChange(hovered);
    } else {
      setInternalHovered(hovered);
    }
  };

  return (
    <section
      id="top"
      className="mx-auto max-w-[1140px] px-6 pb-16 pt-28 sm:px-10 sm:pt-36 md:pb-24 md:pt-40"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          style={shouldReduceMotion ? undefined : { y: introY, opacity: introOpacity }}
          className="flex flex-col items-start lg:col-span-6"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: baseDelay, ease: EDITORIAL_EASE }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line/80 bg-surface px-3.5 py-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
          >
            <span
              aria-hidden="true"
              className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#12B33F]/20"
            >
              <span className="h-2 w-2 rounded-full bg-[#12B33F]" />
            </span>
            <span className="text-xs font-medium text-ink">{profile.availability}</span>
          </motion.div>

          <h1
            className="font-display text-[clamp(2.9rem,5.4vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.03em]"
            style={{ textWrap: 'balance' }}
          >
            <LineReveal delay={baseDelay + 0.06} className="text-muted">
              {t.hero.headingLine1}
            </LineReveal>
            <LineReveal delay={baseDelay + 0.14} className="text-ink-soft">
              {t.hero.headingLine2}
            </LineReveal>
          </h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: baseDelay + 0.24, ease: EDITORIAL_EASE }}
            className="mt-7 font-display text-sm font-semibold tracking-[0.01em] text-ink"
          >
            {profile.role.toUpperCase()} <span aria-hidden="true">·</span> {profile.location.toUpperCase()}
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: baseDelay + 0.32, ease: EDITORIAL_EASE }}
            className="mt-4 max-w-md text-[16px] leading-[1.6] text-body"
          >
            <p>
              {t.hero.introHello} <strong className="font-semibold text-ink">{profile.name}</strong>
              {t.hero.introEnd} {profile.description}
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: baseDelay + 0.42, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <MagneticButton
              onClick={() => scrollTo('#contact')}
              className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-gradient-to-b from-[#2A2A2A] via-[#171717] to-[#0A0A0A] dark:from-white dark:via-[#EDEDED] dark:to-[#D4D4D4] p-1.5 pr-6 text-sm font-medium text-page whitespace-nowrap shrink-0 shadow-[0_12px_28px_rgba(0,0,0,0.22),inset_0_1px_1px_rgba(255,255,255,0.2)] transition-transform duration-200 hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="h-9 w-9 overflow-hidden rounded-full bg-neutral-800 ring-1 ring-white/15">
                <img
                  src={profile.logoImage}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </span>
              <span>{t.hero.cta}</span>
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: baseDelay + 0.22, ease: EDITORIAL_EASE }}
          className="relative flex items-center justify-center py-6 lg:col-span-6 lg:py-0"
        >
          <div
            ref={deckRef}
            className="relative aspect-[16/10] w-[84%] max-w-[312px] sm:w-full sm:max-w-[480px]"
          >
            <button
              type="button"
              data-cursor={interactiveHeroDeck ? t.hero.nextCursor : undefined}
              disabled={!interactiveHeroDeck}
              onClick={cycleDeck}
              onMouseEnter={() => handleHover(true)}
              onMouseLeave={() => handleHover(false)}
              aria-label={t.hero.nextProject(deckCards[activeIndex].label)}
              className={`relative h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink ${
                interactiveHeroDeck ? 'cursor-pointer' : 'pointer-events-none'
              }`}
            >
              {!hideCards &&
                deckCards.map((card, index) => {
                  const stackPos = (index - activeIndex + deckCards.length) % deckCards.length;

                  const baseRotations = [-3.5, 6.5, -10.5, 4.5];
                  const hoverRotations = [-2, 9.5, -14, 7];
                  const baseTranslateX = [0, 30, -32, 16];
                  const hoverTranslateX = [0, 48, -50, 26];
                  const baseTranslateY = [0, -10, -4, 14];
                  const scales = [1, 0.94, 0.92, 0.9];
                  const zIndexes = [40, 25, 20, 30];

                  const rotate = deckHovered ? hoverRotations[stackPos] : baseRotations[stackPos];
                  const x = deckHovered ? hoverTranslateX[stackPos] : baseTranslateX[stackPos];
                  const y = baseTranslateY[stackPos];

                  return (
                    <motion.div
                      key={card.id}
                      animate={{
                        rotate,
                        x,
                        y,
                        scale: scales[stackPos],
                        zIndex: zIndexes[stackPos],
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 26,
                        mass: 0.8,
                      }}
                      className="absolute inset-0 overflow-hidden rounded-2xl bg-placeholder shadow-[0_20px_50px_rgba(0,0,0,0.16)]"
                    >
                      <img
                        src={card.image}
                        alt={card.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  );
                })}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
