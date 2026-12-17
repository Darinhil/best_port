import { type RefObject, useState } from 'react';
import { Download, Send } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { PROJECTS } from '../data/portfolio';
import { usePortfolio } from '../i18n/usePortfolio';
import { AvailabilityMascot } from './AvailabilityMascot';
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
  const { profile, projects, journey } = usePortfolio();
  // Proof row under the buttons, counted from the data so it stays true as projects are added.
  // Team-lead count reads the English roles so Khmer counts the same
  const leadCount = PROJECTS.filter((project) => project.role.includes('Team Lead')).length;
  const internship = journey.find((stage) => stage.status === 'current' && stage.place);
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
      className="relative isolate mx-auto max-w-[1140px] px-6 pb-16 pt-24 sm:px-10 sm:pt-28 md:pb-24 md:pt-32"
    >
      {/* Full-bleed backdrop: a dot grid lit by the snake's blue and yellow, fading out before the tech strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent)]"
      >
        <div className="absolute inset-0 [background-image:radial-gradient(var(--color-line-strong)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black_15%,transparent_75%)]" />
        {/* Blue light behind the project cards, warm yellow behind the heading */}
        <div className="animate-hero-drift absolute left-1/2 top-[8%] ml-[20px] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(59,111,224,0.34)_0%,rgba(59,111,224,0.12)_45%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(59,111,224,0.32)_0%,rgba(59,111,224,0.1)_45%,transparent_68%)]" />
        <div className="animate-hero-drift-alt absolute left-1/2 top-[4%] -ml-[640px] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,198,26,0.34)_0%,rgba(255,198,26,0.1)_45%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(255,198,26,0.12)_0%,rgba(255,198,26,0.04)_45%,transparent_68%)]" />
      </div>

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          style={shouldReduceMotion ? undefined : { y: introY, opacity: introOpacity }}
          className="flex flex-col items-start lg:col-span-6"
        >
          {/* Same font size as the heading, so the mascot's em offsets track the letters it stands on */}
          <div className="relative mt-[104px] text-[clamp(2.9rem,5.4vw,4.5rem)]">
            {/* Bottom offset = how far below the heading's top edge the letter tops sit; Khmer's taller
                line height and glyphs push them further down */}
            <div
              className="absolute bottom-[calc(100%-0.21em)] z-10 -translate-x-1/2 [&:lang(km)]:bottom-[calc(100%-0.45em)]"
              style={{ left: 'max(1.5em, 96px)' }}
            >
              <AvailabilityMascot
                label={profile.availability}
                cursorLabel={t.hero.mascotCursor}
                delay={baseDelay + 0.55}
              />
            </div>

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
          </div>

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
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 dark:bg-black/5 dark:ring-black/10">
                <Send
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <span>{t.hero.cta}</span>
            </MagneticButton>

            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                download
                className="group inline-flex min-h-[52px] items-center gap-2 rounded-full border border-line-strong bg-surface/70 px-5 text-sm font-medium text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <Download
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                <span>{t.hero.downloadCv}</span>
              </a>
            )}
          </motion.div>

          <motion.dl
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: baseDelay + 0.52, ease: EDITORIAL_EASE }}
            // Phones: the two numbers side by side, the internship on its own row. Wider: one row of three
            className="mt-10 grid max-w-xl grid-cols-2 gap-y-5 border-t border-line pt-6 sm:grid-cols-[auto_auto_1fr]"
          >
            <div className="flex flex-col-reverse pr-6">
              <dt className="mt-1 text-xs text-muted">{t.hero.statProjects}</dt>
              <dd className="font-display text-2xl font-semibold tracking-tight text-ink">{projects.length}</dd>
            </div>
            <div className="flex flex-col-reverse border-l border-line px-6">
              <dt className="mt-1 text-xs text-muted">{t.hero.statLead}</dt>
              <dd className="font-display text-2xl font-semibold tracking-tight text-ink">{leadCount}×</dd>
            </div>
            {internship && (
              <div className="col-span-2 flex flex-col-reverse sm:col-span-1 sm:border-l sm:border-line sm:pl-6">
                <dt className="mt-1 text-xs text-muted">{t.hero.statNow}</dt>
                <dd className="inline-flex items-center gap-2 whitespace-nowrap font-display text-[17px] font-semibold leading-8 tracking-tight text-ink">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#12B33F]/60 motion-reduce:animate-none" />
                    <span className="relative h-2 w-2 rounded-full bg-[#12B33F]" />
                  </span>
                  {internship.place}
                </dd>
              </div>
            )}
          </motion.dl>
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
