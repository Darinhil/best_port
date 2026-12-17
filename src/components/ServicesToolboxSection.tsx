import { useState, type CSSProperties, type MouseEvent } from 'react';
import {
  ArrowRight,
  Database,
  Globe2,
  LayoutGrid,
  Monitor,
  PenTool,
  Rocket,
  Server,
  Sparkles,
  SquareKanban,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { SkillItem } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { usePortfolio } from '../i18n/usePortfolio';
import { EDITORIAL_EASE, StaggerGroup, WordReveal } from './Reveal';
import { SectionLabel } from './SectionLabel';
import { SkillIcon } from './SkillIcon';
import { ToolGlobe } from './ToolGlobe';

// Each area's badge icon and accent (used for the badge tint, hover border, and spotlight)
const AREA_STYLE: Record<SkillItem['category'], { icon: LucideIcon; accent: string }> = {
  Frontend: { icon: Monitor, accent: '#3B82F6' },
  Backend: { icon: Server, accent: '#8B5CF6' },
  Database: { icon: Database, accent: '#0EA5E9' },
  DevOps: { icon: Rocket, accent: '#F97316' },
  Tools: { icon: Wrench, accent: '#10B981' },
  Design: { icon: PenTool, accent: '#EC4899' },
  Management: { icon: SquareKanban, accent: '#6366F1' },
  AI: { icon: Sparkles, accent: '#A855F7' },
};

// Card rises in, then its tool chips ripple in one after another
const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EDITORIAL_EASE, staggerChildren: 0.035, delayChildren: 0.2 },
  },
};
const CHIP_VARIANTS = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EDITORIAL_EASE } },
};

/** Tracks the pointer inside a card so the spotlight glow follows it. */
function moveSpotlight(event: MouseEvent<HTMLElement>) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
  card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
}

/** "What I do": one card per skill area, each holding the tools I use for it. */
export function ServicesToolboxSection() {
  const { t } = useLanguage();
  const { services, skills } = usePortfolio();
  const [view, setView] = useState<'cards' | 'globe'>('cards');
  const areaTitle = (skill: SkillItem) =>
    services.find((service) => service.category === skill.category)?.title ?? '';
  const views = [
    { id: 'cards' as const, label: t.services.viewCards, Icon: LayoutGrid },
    { id: 'globe' as const, label: t.services.viewGlobe, Icon: Globe2 },
  ];

  return (
    <section
      id="skills"
      className="relative isolate scroll-mt-24 mx-auto max-w-[1140px] px-6 py-24 sm:px-10 md:py-32"
    >
      {/* Faint dot grid behind the cards, fading out toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(var(--color-line-strong)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_72%)]"
      />

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionLabel index="02" className="mb-5">{t.sections.skills}</SectionLabel>
          <h2
            className="font-display text-[clamp(2.4rem,4.8vw,3.75rem)] font-medium leading-[0.96] tracking-[-0.03em] text-ink"
            style={{ textWrap: 'balance' }}
          >
            <WordReveal text={t.services.heading} />
          </h2>
        </div>

        {/* Two ways to see the same tools: grouped cards, or all of them orbiting a globe */}
        <div
          role="tablist"
          aria-label={t.services.viewLabel}
          className="inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
        >
          {views.map(({ id, label, Icon }) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={view === id}
              onClick={() => setView(id)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ink ${
                view === id ? 'bg-ink text-page' : 'text-body hover:text-ink'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {view === 'globe' ? (
          <motion.div
            key="globe"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="mt-10 md:mt-12"
          >
            <ToolGlobe skills={skills} areaLabel={areaTitle} dragHint={t.services.dragHint} />
          </motion.div>
        ) : (
          <motion.div
            key="cards"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Phones: a sideways swipe row, with the next card peeking in from the edge, instead of eight
                stacked cards. Larger screens: six tracks, three cards a row, and a two-card last row shares it */}
            <StaggerGroup
              stagger={0.08}
              className="-mx-6 mt-10 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-2 pt-1 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:p-0 lg:grid-cols-6 md:mt-14"
            >
              {services.map((service, index) => {
                const inShortLastRow = services.length % 3 === 2 && index >= services.length - 2;
                const { icon: AreaIcon, accent } = AREA_STYLE[service.category];
                const cardStyle = {
                  '--accent': accent,
                  '--accent-soft': `color-mix(in srgb, ${accent} 12%, transparent)`,
                  '--accent-border': `color-mix(in srgb, ${accent} 45%, var(--color-line))`,
                } as CSSProperties;

                return (
                  <motion.article
                    key={service.id}
                    variants={CARD_VARIANTS}
                    onMouseMove={moveSpotlight}
                    style={cardStyle}
                    className={`group relative w-[84%] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-surface/90 p-6 sm:w-auto ${inShortLastRow ? 'lg:col-span-3' : 'lg:col-span-2'} shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)] hover:shadow-[0_20px_44px_rgba(0,0,0,0.09)]`}
                  >
                    {/* Spotlight in the card's accent, following the pointer */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          'radial-gradient(240px circle at var(--spot-x, 50%) var(--spot-y, 0%), var(--accent-soft), transparent 70%)',
                      }}
                    />

                    <div className="relative flex items-center gap-3">
                      <span
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                      >
                        <AreaIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="min-w-0 flex-1 font-display text-lg font-medium leading-tight tracking-tight text-ink sm:text-[19px]">
                        {service.title}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-neutral-400">{service.number}</span>
                    </div>

                    <ul className="relative mt-5 flex flex-wrap gap-1.5">
                      {skills
                        .filter((skill) => skill.category === service.category)
                        .map((skill) => (
                          <motion.li
                            key={skill.id}
                            variants={CHIP_VARIANTS}
                            className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-line bg-page/80 py-1 pl-2 pr-2.5"
                          >
                            <SkillIcon skillId={skill.id} isActive={false} className="h-[15px] w-[15px]" />
                            <span className="font-display text-[12.5px] font-medium tracking-tight whitespace-nowrap text-body">
                              {skill.name}
                            </span>
                          </motion.li>
                        ))}
                    </ul>
                  </motion.article>
                );
              })}
            </StaggerGroup>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-muted sm:hidden">
              {t.services.swipeHint}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
