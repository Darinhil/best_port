import { type MutableRefObject, type RefObject, useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarDays, Github, UserRound, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SKILLS, type ProjectItem } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { usePortfolio } from '../i18n/usePortfolio';
import { filterProjects } from '../utils/portfolioLogic';
import { EDITORIAL_EASE, ScrollReveal, WordReveal } from './Reveal';
import { SectionLabel } from './SectionLabel';
import { SkillIcon } from './SkillIcon';

const CATEGORIES = ['All', 'Full Stack', 'Frontend', 'Team Lead'] as const;

/**
 * Category and year badges over a project image. Shared with the hero-to-grid morph cards,
 * so the flying card looks identical to the grid image it lands on.
 */
export function ProjectImageBadges({ category, year }: { category: string; year: string }) {
  // No backdrop blur: behind 75% black it was invisible, yet re-blurred on every scroll and morph frame
  return (
    <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
      <span className="inline-flex items-center rounded-full bg-black/75 px-3.5 py-1.5 text-xs font-medium text-white">
        {category}
      </span>
      <span className="inline-flex items-center rounded-full bg-black/75 px-3 py-1.5 text-xs font-medium tabular-nums text-white">
        {year}
      </span>
    </div>
  );
}

// Modal content fades up section by section after the card settles
const MODAL_CONTENT_VARIANTS = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
};
const MODAL_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EDITORIAL_EASE } },
};

interface ProjectsSectionProps {
  activeCategory?: string;
  onCategoryChange?: (category: string) => void;
  gridRef?: RefObject<HTMLDivElement | null>;
  slotRefs?: MutableRefObject<(HTMLDivElement | null)[]>;
  showGridCards?: boolean;
}

export function ProjectsSection({
  activeCategory: controlledCategory,
  onCategoryChange,
  gridRef,
  slotRefs,
  showGridCards = true,
}: ProjectsSectionProps) {
  const [internalCategory, setInternalCategory] = useState<string>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const { projects } = usePortfolio();
  const selectedProject: ProjectItem | null =
    projects.find((project) => project.id === selectedProjectId) ?? null;

  const activeCategory = controlledCategory ?? internalCategory;
  const setActiveCategory = (category: string) => {
    if (onCategoryChange) {
      onCategoryChange(category);
    } else {
      setInternalCategory(category);
    }
  };

  const visibleProjects = filterProjects(projects, activeCategory);
  // Same breakpoint HeroToProjectsShowcase uses to decide whether the deck morphs into the grid
  const morphCapable = slotRefs !== undefined && !shouldReduceMotion && window.innerWidth >= 768;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    // Lock the viewport and pad by the scrollbar width so the page behind doesn't shift sideways
    const root = document.documentElement;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    root.style.paddingRight = `${scrollbarWidth}px`;
    return () => {
      root.style.overflow = '';
      root.style.paddingRight = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-line/80 bg-page py-20 text-ink-soft sm:py-24 md:py-28"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel index="01" className="mb-5">{t.sections.work}</SectionLabel>
            <h2
              className="font-display text-[clamp(2.4rem,5vw,3.75rem)] font-medium leading-[0.95] tracking-[-0.03em] text-ink"
              style={{ textWrap: 'balance' }}
            >
              <WordReveal text={t.projects.heading} />
            </h2>
          </div>

          <ScrollReveal delay={0.2}>
          <div
            role="tablist"
            aria-label={t.projects.filterLabel}
            className="flex flex-wrap items-center gap-1 rounded-full border border-line/90 bg-surface p-1 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ink ${
                    isActive
                      ? 'bg-ink text-page'
                      : 'text-body hover:text-ink'
                  }`}
                >
                  {t.projects.categories[category]}
                </button>
              );
            })}
          </div>
          </ScrollReveal>
        </div>

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {visibleProjects.map((project, index) => {
            // An odd last card spans both columns so the grid never ends with a gap
            const isFullWidthArchiveCard =
              visibleProjects.length % 2 === 1 && index === visibleProjects.length - 1;
            // Cards the hero deck flies into must hold still, or the morph lands on a moving target
            const isMorphTarget = morphCapable && activeCategory === 'All' && index < 4;
            const revealOnScroll = !shouldReduceMotion && !isMorphTarget;
            return (
              <div key={project.id} className={isFullWidthArchiveCard ? 'md:col-span-2' : undefined}>
                <motion.article
                  className="group flex h-full flex-col"
                  initial={revealOnScroll ? { opacity: 0, y: 56, scale: 0.96 } : false}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.9, delay: (index % 2) * 0.12, ease: EDITORIAL_EASE }}
                >
                  {/* The hero deck morphs onto this image slot, so only the image is measured and hidden mid-flight */}
                  <div
                    ref={(el) => {
                      if (slotRefs && activeCategory === 'All' && index < 4) {
                        slotRefs.current[index] = el;
                      }
                    }}
                    className={showGridCards ? 'opacity-100' : 'pointer-events-none opacity-0'}
                  >
                    <button
                      type="button"
                      data-cursor={t.projects.viewCursor}
                      aria-label={t.projects.viewCaseStudy(project.title)}
                      onClick={() => setSelectedProjectId(project.id)}
                      className={`relative block w-full overflow-hidden rounded-2xl bg-placeholder text-left shadow-[0_14px_38px_rgba(0,0,0,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
                        isFullWidthArchiveCard ? 'aspect-[16/10] md:aspect-[24/9]' : 'aspect-[16/10]'
                      }`}
                    >
                      <img
                        src={project.image}
                        loading="lazy"
                        decoding="async"
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                          isFullWidthArchiveCard ? 'object-top' : ''
                        }`}
                      />
                      {project.previewImage && (
                        // On hover the whole site scrolls past, top to bottom, so it can be seen without a click.
                        // Moving top to 100% while translating -100% ends with the image's bottom at the frame's
                        // bottom; it only animates while hovered and snaps back once the pointer leaves.
                        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-surface opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <img
                            src={project.previewImage}
                            loading="lazy"
                            decoding="async"
                            alt=""
                            onLoad={(e) => {
                              const img = e.currentTarget;
                              // Longer pages scroll for longer, at a similar reading speed
                              const seconds = Math.max(3, (img.naturalHeight / img.naturalWidth) * 2.2);
                              img.style.setProperty('--scroll-s', `${seconds.toFixed(1)}s`);
                            }}
                            className="absolute left-0 top-0 w-full [transition:none] group-hover:top-full group-hover:-translate-y-full group-hover:[transition:top_var(--scroll-s,6s)_linear_0.4s,translate_var(--scroll-s,6s)_linear_0.4s]"
                          />
                        </div>
                      )}
                      <ProjectImageBadges
                        category={t.projects.categories[project.category]}
                        year={project.year}
                      />
                    </button>
                  </div>

                  {/* Just the name and where to go next; the description, role, and stack live in Details */}
                  <div className="flex flex-1 flex-col px-1 pt-5">
                    <h3 className="font-display text-xl font-medium tracking-tight text-ink sm:text-[22px]">
                      {project.title}
                    </h3>

                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-medium text-page transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      >
                        {t.projects.details}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="editorial-link inline-flex items-center gap-1 text-sm font-medium text-ink"
                        >
                          {t.projects.liveDemo}
                          <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="editorial-link inline-flex items-center gap-1.5 text-sm font-medium text-ink"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.96 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { type: 'spring', stiffness: 300, damping: 32, mass: 0.8 },
              }}
              exit={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 20,
                scale: shouldReduceMotion ? 1 : 0.98,
                transition: { duration: 0.18, ease: 'easeIn' },
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-5xl grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-3xl bg-surface text-ink shadow-[0_30px_80px_rgba(0,0,0,0.35)] will-change-transform md:max-h-[min(88vh,640px)] md:grid-cols-[1.15fr_1fr] md:grid-rows-1"
            >
              <button
                type="button"
                aria-label={t.projects.closeDetails}
                onClick={() => setSelectedProjectId(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-ink shadow-[0_4px_14px_rgba(0,0,0,0.15)] backdrop-blur-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-ink"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Image: a banner on top on phones, the whole left side on desktop. The full screenshot
                  is shown uncropped, over a blurred copy of itself that fills the rest of the panel. */}
              <div className="relative aspect-[16/9] overflow-hidden bg-placeholder md:aspect-auto md:h-full">
                <img
                  src={selectedProject.image}
                  decoding="async"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full scale-150 object-cover opacity-70 blur-2xl"
                />
                <motion.img
                  src={selectedProject.image}
                  decoding="async"
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  initial={shouldReduceMotion ? false : { scale: 1.06, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                  className="relative h-full w-full object-contain p-4 drop-shadow-[0_18px_30px_rgba(0,0,0,0.25)] md:p-6"
                />
              </div>

              {/* Details scroll on their own; the action buttons stay pinned at the bottom */}
              <div className="flex min-h-0 flex-col">
                <motion.div
                  variants={MODAL_CONTENT_VARIANTS}
                  initial={shouldReduceMotion ? false : 'hidden'}
                  animate="show"
                  className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6 pt-6 [scrollbar-width:thin] sm:px-8 md:pt-8"
                >
                  <motion.div variants={MODAL_ITEM_VARIANTS} className="flex flex-wrap items-center gap-2 pr-12">
                    <span className="inline-flex items-center rounded-full bg-ink px-3 py-1 text-xs font-medium text-page">
                      {t.projects.categories[selectedProject.category]}
                    </span>
                    <span className="text-xs font-medium tabular-nums text-muted">{selectedProject.year}</span>
                  </motion.div>

                  <motion.h3
                    variants={MODAL_ITEM_VARIANTS}
                    id="project-modal-title"
                    className="mt-3 pr-10 font-display text-2xl font-medium leading-tight tracking-[-0.02em] sm:text-[1.9rem]"
                  >
                    {selectedProject.title}
                  </motion.h3>
                  <motion.p variants={MODAL_ITEM_VARIANTS} className="mt-2.5 text-[15px] leading-relaxed text-body">
                    {selectedProject.shortDescription}
                  </motion.p>

                  <motion.dl variants={MODAL_ITEM_VARIANTS} className="mt-6 space-y-3 border-y border-line py-4">
                    {[
                      { label: t.projects.role, value: selectedProject.role, Icon: UserRound },
                      { label: t.projects.timeline, value: selectedProject.year, Icon: CalendarDays },
                    ].map(({ label, value, Icon }) => (
                      <div key={label} className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-subtle text-ink">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <dt className="w-20 shrink-0 text-sm text-muted">{label}</dt>
                        <dd className="text-sm font-medium text-ink">{value}</dd>
                      </div>
                    ))}
                  </motion.dl>

                  <motion.div variants={MODAL_ITEM_VARIANTS} className="mt-6">
                    <h4 className="font-display text-base font-semibold text-ink">{t.projects.whatIBuilt}</h4>
                    <ol className="mt-3 space-y-3">
                      {selectedProject.architectureHighlights.map((point, pointIndex) => (
                        <li key={point} className="flex gap-3.5 text-sm leading-relaxed text-ink-soft">
                          <span className="font-mono text-xs font-medium leading-[1.6rem] tabular-nums text-muted">
                            {String(pointIndex + 1).padStart(2, '0')}
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ol>
                  </motion.div>

                  <motion.div variants={MODAL_ITEM_VARIANTS} className="mt-6">
                    <h4 className="font-display text-base font-semibold text-ink">{t.projects.techStack}</h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => {
                        const skillId = SKILLS.find((skill) => skill.name === tech)?.id;
                        return (
                          <li
                            key={tech}
                            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pl-2.5 pr-3.5 text-[13px] font-medium"
                          >
                            {skillId && <SkillIcon skillId={skillId} isActive className="h-4 w-4" />}
                            {tech}
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>
                </motion.div>

                <div className="flex flex-wrap items-center gap-2 border-t border-line bg-surface px-6 py-4 sm:px-8">
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-page transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <span>{t.projects.liveDemo}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      title={t.projects.liveDemoSoon}
                      className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 rounded-full bg-subtle px-5 text-sm font-medium text-neutral-400"
                    >
                      <span>{t.projects.liveDemo}</span>
                      <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] text-neutral-500">{t.projects.soon}</span>
                    </span>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-5 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
