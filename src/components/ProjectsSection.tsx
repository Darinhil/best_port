import { type MutableRefObject, type RefObject, useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SKILLS, type ProjectItem } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { usePortfolio } from '../i18n/usePortfolio';
import { filterProjects } from '../utils/portfolioLogic';
import { EDITORIAL_EASE, ScrollReveal, WordReveal } from './Reveal';
import { SkillIcon } from './SkillIcon';

const CATEGORIES = ['All', 'Full Stack', 'Frontend', 'Team Lead'] as const;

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
      className="scroll-mt-20 border-b border-neutral-200/80 bg-[#FAFAFA] py-20 text-[#2B2B2B] sm:py-24 md:py-28"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2
            className="font-display text-[clamp(2.4rem,5vw,3.75rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#171717]"
            style={{ textWrap: 'balance' }}
          >
            <WordReveal text={t.projects.heading} />
          </h2>

          <ScrollReveal delay={0.2}>
          <div
            role="tablist"
            aria-label={t.projects.filterLabel}
            className="flex flex-wrap items-center gap-1 rounded-full border border-neutral-200/90 bg-white p-1 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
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
                  className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#171717] ${
                    isActive
                      ? 'bg-[#171717] text-white'
                      : 'text-[#525252] hover:text-[#171717]'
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
              <div
                key={project.id}
                ref={(el) => {
                  if (slotRefs && activeCategory === 'All' && index < 4) {
                    slotRefs.current[index] = el;
                  }
                }}
                className={`${isFullWidthArchiveCard ? 'md:col-span-2 ' : ''}${
                  showGridCards ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <motion.article
                  className="group"
                  initial={revealOnScroll ? { opacity: 0, y: 56, scale: 0.96 } : false}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.9, delay: (index % 2) * 0.12, ease: EDITORIAL_EASE }}
                >
                  <button
                    type="button"
                    data-cursor={t.projects.viewCursor}
                    aria-label={t.projects.viewCaseStudy(project.title)}
                    onClick={() => setSelectedProjectId(project.id)}
                    className={`relative w-full overflow-hidden rounded-2xl bg-[#EAE8E3] text-left shadow-[0_14px_38px_rgba(0,0,0,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${
                      isFullWidthArchiveCard ? 'aspect-[16/10] md:aspect-[24/9]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                        isFullWidthArchiveCard ? 'object-top' : ''
                      }`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-black/75 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                        {t.projects.categories[project.category]}
                      </span>
                      {isFullWidthArchiveCard && (
                        <span className="inline-flex items-center rounded-full bg-black/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                          {project.year}
                        </span>
                      )}
                    </div>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                      <div>
                        <h3 className="font-display text-lg font-medium tracking-tight text-white sm:text-xl">
                          {project.title}
                        </h3>
                        {isFullWidthArchiveCard && (
                          <p className="mt-1 hidden max-w-xl text-sm text-white/80 sm:block">
                            {project.shortDescription}
                          </p>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.projects.viewProject}</span>
                      </span>
                    </div>
                  </button>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-8"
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
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white will-change-transform text-[#171717] shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
            >
              <button
                type="button"
                aria-label={t.projects.closeDetails}
                onClick={() => setSelectedProjectId(null)}
                className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-[0_4px_14px_rgba(0,0,0,0.15)] backdrop-blur-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#171717]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-y-auto overscroll-contain scroll-smooth [scrollbar-width:thin]">
                <div className="p-3 pb-0">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-neutral-100">
                    <motion.img
                      src={selectedProject.image}
                      alt={selectedProject.imageAlt}
                      referrerPolicy="no-referrer"
                      initial={shouldReduceMotion ? false : { scale: 1.06 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <motion.div
                  variants={MODAL_CONTENT_VARIANTS}
                  initial={shouldReduceMotion ? false : 'hidden'}
                  animate="show"
                  className="px-6 py-7 sm:px-9 sm:py-8"
                >
                  <motion.h3
                    variants={MODAL_ITEM_VARIANTS}
                    id="project-modal-title"
                    className="font-display text-2xl font-medium leading-tight tracking-[-0.02em] sm:text-[2rem]"
                  >
                    {selectedProject.title}
                  </motion.h3>
                  <motion.p variants={MODAL_ITEM_VARIANTS} className="mt-3 text-[15px] leading-relaxed text-[#525252]">
                    {selectedProject.shortDescription}
                  </motion.p>

                  <motion.dl variants={MODAL_ITEM_VARIANTS} className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200">
                    {[
                      { label: t.projects.role, value: selectedProject.role },
                      { label: t.projects.timeline, value: selectedProject.year },
                    ].map((item) => (
                      <div key={item.label} className="bg-white px-4 py-3.5">
                        <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#171717]">{item.value}</dd>
                      </div>
                    ))}
                  </motion.dl>

                  <motion.div variants={MODAL_ITEM_VARIANTS} className="mt-8">
                    <h4 className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400">
                      {t.projects.techStack}
                    </h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => {
                        const skillId = SKILLS.find((skill) => skill.name === tech)?.id;
                        return (
                          <li
                            key={tech}
                            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white py-1.5 pl-2.5 pr-3.5 text-[13px] font-medium"
                          >
                            {skillId && <SkillIcon skillId={skillId} isActive className="h-4 w-4" />}
                            {tech}
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>

                  <motion.div variants={MODAL_ITEM_VARIANTS} className="mt-7">
                    <h4 className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400">
                      {t.projects.whatIBuilt}
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {selectedProject.architectureHighlights.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-[#404040]">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#171717] text-white">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-neutral-200 bg-white px-6 py-4 sm:px-9">
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  className="inline-flex min-h-[44px] items-center rounded-full px-5 text-sm font-medium text-[#525252] transition-colors hover:bg-neutral-100 hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-[#171717]"
                >
                  {t.projects.close}
                </button>
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#171717] px-5 text-sm font-medium text-white transition-colors hover:bg-[#333333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                  >
                    <span>{t.projects.liveDemo}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title={t.projects.liveDemoSoon}
                    className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 rounded-full bg-neutral-100 px-5 text-sm font-medium text-neutral-400"
                  >
                    <span>{t.projects.liveDemo}</span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] text-neutral-500">{t.projects.soon}</span>
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
