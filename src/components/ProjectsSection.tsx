import { type MutableRefObject, type RefObject, useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { filterProjects } from '../utils/portfolioLogic';
import { EDITORIAL_EASE, ScrollReveal } from './Reveal';

const CATEGORIES = ['All', 'Full Stack', 'Frontend', 'Team Lead'] as const;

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
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const activeCategory = controlledCategory ?? internalCategory;
  const setActiveCategory = (category: string) => {
    if (onCategoryChange) {
      onCategoryChange(category);
    } else {
      setInternalCategory(category);
    }
  };

  const visibleProjects = filterProjects(PROJECTS, activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-neutral-200/80 bg-[#FAFAFA] py-20 text-[#2B2B2B] sm:py-24 md:py-28"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <ScrollReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2
              className="font-display text-[clamp(2.4rem,5vw,3.75rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#171717]"
              style={{ textWrap: 'balance' }}
            >
              Selected Projects
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#525252] sm:text-base">
              Web applications, REST APIs, and team-delivered products built with clean architecture, database integrity, and responsive UI.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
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
                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {visibleProjects.map((project, index) => {
            const isFullWidthArchiveCard = activeCategory === 'All' && index === 4;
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
                <article className="group">
                  <button
                    type="button"
                    data-cursor="View"
                    aria-label={`View case study for ${project.title}`}
                    onClick={() => setSelectedProject(project)}
                    className={`relative w-full overflow-hidden rounded-2xl bg-[#EAE8E3] text-left shadow-[0_14px_38px_rgba(0,0,0,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${
                      isFullWidthArchiveCard ? 'aspect-[4/3] md:aspect-[22/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-black/75 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                        {project.category}
                      </span>
                      {isFullWidthArchiveCard && (
                        <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                          {project.year}
                        </span>
                      )}
                    </div>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                      <div>
                        <h3 className="font-display text-xl font-medium tracking-tight text-white sm:text-2xl">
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
                        <span>View Project</span>
                      </span>
                    </div>
                  </button>
                </article>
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
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-neutral-800 bg-[#141414] text-[#FAFAFA] shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-800/80 bg-[#141414]/95 px-6 py-4 backdrop-blur-md">
                <p className="text-xs text-neutral-400">
                  {selectedProject.category} <span aria-hidden="true">·</span> {selectedProject.year}
                </p>
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 text-neutral-300 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-neutral-900">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-7">
                  <h3
                    id="project-modal-title"
                    className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-2 text-xs text-neutral-400">
                    Role: {selectedProject.role} <span aria-hidden="true">·</span>{' '}
                    {selectedProject.technologies.join(' · ')}
                  </p>

                  <p className="mt-5 text-base leading-relaxed text-neutral-300">
                    {selectedProject.fullSummary}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-6 border-t border-neutral-800 pt-6 sm:grid-cols-2">
                    <div>
                      <h4 className="font-display text-sm font-medium text-white">
                        Architecture & Engineering
                      </h4>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-neutral-400">
                        {selectedProject.architectureHighlights.map((point) => (
                          <li key={point} className="flex gap-2.5">
                            <span className="text-neutral-500" aria-hidden="true">
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-5">
                      <div>
                        <h4 className="font-display text-sm font-medium text-white">
                          Key Deliverables
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                          {selectedProject.deliverables.join(' · ')}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-display text-sm font-medium text-white">
                          Measured Outcome
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                          {selectedProject.impactMetric}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-800 pt-6">
                    <span className="text-xs text-neutral-500">
                      Built by Tha Darinhil
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(null);
                        const el = document.querySelector('#contact');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-medium text-[#171717] transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <span>Discuss a similar build</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
