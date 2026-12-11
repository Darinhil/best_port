import { useState } from 'react';
import { motion } from 'motion/react';
import type { SkillItem } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { usePortfolio } from '../i18n/usePortfolio';
import { getHighlightedSkillsForService } from '../utils/portfolioLogic';
import { STAGGER_ITEM_VARIANTS, ScrollReveal, StaggerGroup, WordReveal } from './Reveal';
import { SkillIcon } from './SkillIcon';

const SKILL_CATEGORIES: SkillItem['category'][] = ['Frontend', 'Backend', 'Database', 'Tools'];

export function ServicesToolboxSection() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const { t } = useLanguage();
  const { services, skills: allSkills } = usePortfolio();

  // Hovering a service lights up the tools it uses
  const highlightedFromService = getHighlightedSkillsForService(activeServiceId, services);

  return (
    <section
      id="skills"
      className="scroll-mt-24 mx-auto max-w-[1060px] px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2
              className="font-display text-[clamp(2.4rem,4.8vw,3.75rem)] font-medium leading-[0.96] tracking-[-0.03em] text-[#171717]"
              style={{ textWrap: 'balance' }}
            >
              <WordReveal text={t.services.heading} />
            </h2>

            <ScrollReveal delay={0.1} className="mt-12">
              <p className="border-b border-neutral-200 pb-3 font-display text-sm font-medium text-[#171717]">
                {t.services.toolbox}
              </p>

              <div className="mt-6 space-y-6">
                {SKILL_CATEGORIES.map((category) => (
                  <div key={category}>
                    <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-400">
                      {t.services.categories[category]}
                    </p>

                    <StaggerGroup as="ul" stagger={0.04} className="flex flex-wrap gap-2">
                      {allSkills
                        .filter((skill) => skill.category === category)
                        .map((skill) => {
                          const isActive = highlightedFromService.has(skill.id);

                          return (
                            <motion.li
                              key={skill.id}
                              variants={STAGGER_ITEM_VARIANTS}
                              // Colors only: a CSS transform transition would fight the pop-in
                              className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border py-1.5 pl-2.5 pr-3.5 transition-[color,background-color,border-color,box-shadow] duration-200 ${
                                isActive
                                  ? 'border-[#171717] bg-white text-[#171717] shadow-[0_4px_14px_rgba(0,0,0,0.08)]'
                                  : 'border-neutral-200 bg-white/60 text-[#525252]'
                              }`}
                            >
                              <SkillIcon skillId={skill.id} isActive={isActive} className="h-[18px] w-[18px]" />
                              <span className="font-display text-[13.5px] font-medium tracking-tight whitespace-nowrap">
                                {skill.name}
                              </span>
                            </motion.li>
                          );
                        })}
                    </StaggerGroup>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <StaggerGroup stagger={0.1} className="border-t border-neutral-200">
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={STAGGER_ITEM_VARIANTS}
                onMouseEnter={() => setActiveServiceId(service.id)}
                onMouseLeave={() => setActiveServiceId(null)}
                onFocus={() => setActiveServiceId(service.id)}
                onBlur={() => setActiveServiceId(null)}
                tabIndex={0}
                className={`group border-b border-neutral-200 py-7 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#171717] ${
                  activeServiceId === service.id ? 'bg-neutral-100/70 px-4 -mx-4 rounded-xl border-transparent' : ''
                }`}
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs tabular-nums text-neutral-400">
                    {service.number}
                  </span>
                  <h3 className="font-display text-xl font-medium tracking-tight text-[#171717] transition-transform duration-200 group-hover:translate-x-1 sm:text-2xl">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-2.5 pl-9 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
