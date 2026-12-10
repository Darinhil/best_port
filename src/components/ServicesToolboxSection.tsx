import { useState } from 'react';
import { SERVICES, SKILLS, type SkillItem } from '../data/portfolio';
import { getHighlightedSkillsForService } from '../utils/portfolioLogic';
import { ScrollReveal } from './Reveal';
import { SkillIcon } from './SkillIcon';

const SKILL_CATEGORIES: SkillItem['category'][] = ['Frontend', 'Backend', 'Database', 'Tools'];

export function ServicesToolboxSection() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

  const highlightedFromService = getHighlightedSkillsForService(activeServiceId, SERVICES);
  const selectedSkill = SKILLS.find((skill) => skill.id === selectedSkillId);

  return (
    <section
      id="skills"
      className="scroll-mt-24 mx-auto max-w-[1060px] px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <ScrollReveal>
              <h2
                className="font-display text-[clamp(2.4rem,4.8vw,3.75rem)] font-medium leading-[0.96] tracking-[-0.03em] text-[#171717]"
                style={{ textWrap: 'balance' }}
              >
                Services that shape your product.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="mt-12">
              <div className="flex items-baseline justify-between gap-4 border-b border-neutral-200 pb-3">
                <p className="font-display text-sm font-medium text-[#171717]">
                  My developer toolbox
                </p>
                {selectedSkillId ? (
                  <button
                    type="button"
                    onClick={() => setSelectedSkillId(null)}
                    className="text-xs text-neutral-500 underline-offset-4 hover:text-[#171717] hover:underline"
                  >
                    Clear selection
                  </button>
                ) : (
                  <span className="font-mono text-[11px] tabular-nums text-neutral-400">
                    {SKILLS.length} tools
                  </span>
                )}
              </div>

              <div className="mt-6 space-y-6">
                {SKILL_CATEGORIES.map((category) => {
                  const skills = SKILLS.filter((skill) => skill.category === category);

                  return (
                    <div key={category}>
                      <p className="mb-2.5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-400">
                        {category}
                        <span className="h-px flex-1 bg-neutral-200/80" />
                        <span className="font-mono tabular-nums tracking-normal">{skills.length}</span>
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => {
                          const isHighlightedByService = highlightedFromService.has(skill.id);
                          const isSelected = selectedSkillId === skill.id;
                          const isActive = isHighlightedByService || isSelected;

                          return (
                            <button
                              key={skill.id}
                              type="button"
                              onClick={() =>
                                setSelectedSkillId((prev) => (prev === skill.id ? null : skill.id))
                              }
                              aria-pressed={isSelected}
                              title={skill.summary}
                              className={`group inline-flex min-h-[38px] items-center gap-2 rounded-full border py-1.5 pl-2.5 pr-3.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                                isActive
                                  ? 'border-[#171717] bg-white text-[#171717] shadow-[0_4px_14px_rgba(0,0,0,0.08)]'
                                  : 'border-neutral-200 bg-white/60 text-[#525252] hover:-translate-y-0.5 hover:border-neutral-300 hover:bg-white hover:text-[#171717] hover:shadow-[0_4px_14px_rgba(0,0,0,0.06)]'
                              }`}
                            >
                              <SkillIcon skillId={skill.id} isActive={isActive} className="h-[18px] w-[18px]" />
                              <span
                                className={`font-display text-[13.5px] tracking-tight whitespace-nowrap ${
                                  isActive ? 'font-semibold' : 'font-medium'
                                }`}
                              >
                                {skill.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedSkill ? (
                <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-neutral-200 bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100">
                    <SkillIcon skillId={selectedSkill.id} isActive className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold tracking-tight text-[#171717]">
                      {selectedSkill.name}
                      <span className="ml-2 text-[11px] font-normal text-neutral-400">
                        {selectedSkill.category}
                      </span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                      {selectedSkill.summary}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-6 text-xs text-neutral-400">
                  Select a tool to see how I use it, or hover a service to see its stack.
                </p>
              )}
            </ScrollReveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ScrollReveal>
            <div className="border-t border-neutral-200">
              {SERVICES.map((service) => {
                const isRelatedToSelectedSkill = selectedSkillId
                  ? service.relatedSkillIds.includes(selectedSkillId)
                  : false;
                const isHovered = activeServiceId === service.id;

                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setActiveServiceId(service.id)}
                    onMouseLeave={() => setActiveServiceId(null)}
                    onFocus={() => setActiveServiceId(service.id)}
                    onBlur={() => setActiveServiceId(null)}
                    tabIndex={0}
                    className={`group border-b border-neutral-200 py-7 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#171717] ${
                      isRelatedToSelectedSkill || isHovered ? 'bg-neutral-100/70 px-4 -mx-4 rounded-xl border-transparent' : ''
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-xs tabular-nums text-neutral-400">
                          {service.number}
                        </span>
                        <h3 className="font-display text-xl font-medium tracking-tight text-[#171717] transition-transform duration-200 group-hover:translate-x-1 sm:text-2xl">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-2.5 pl-9 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
