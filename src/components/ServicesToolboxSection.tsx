import { useState } from 'react';
import { SERVICES, SKILLS } from '../data/portfolio';
import { getHighlightedSkillsForService } from '../utils/portfolioLogic';
import { ScrollReveal } from './Reveal';

export function ServicesToolboxSection() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

  const highlightedFromService = getHighlightedSkillsForService(activeServiceId, SERVICES);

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
                {selectedSkillId && (
                  <button
                    type="button"
                    onClick={() => setSelectedSkillId(null)}
                    className="text-xs text-neutral-500 underline-offset-4 hover:text-[#171717] hover:underline"
                  >
                    Clear selection
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-x-6">
                {SKILLS.map((skill) => {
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
                      className={`group flex min-h-[44px] items-baseline justify-between gap-2 border-b py-2.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#171717] ${
                        isActive
                          ? 'border-[#171717] text-[#171717]'
                          : 'border-neutral-200/80 text-[#525252] hover:border-neutral-400 hover:text-[#171717]'
                      }`}
                    >
                      <span
                        className={`font-display text-[14px] tracking-tight whitespace-nowrap transition-transform duration-200 group-hover:translate-x-0.5 ${
                          isActive ? 'font-semibold text-[#171717]' : 'font-medium'
                        }`}
                      >
                        {skill.name}
                      </span>
                      <span
                        className={`text-[11px] whitespace-nowrap transition-colors ${
                          isActive ? 'text-[#171717]' : 'text-neutral-400'
                        }`}
                      >
                        {skill.category}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedSkillId && (
                <p className="mt-4 text-xs leading-relaxed text-neutral-600">
                  {SKILLS.find((s) => s.id === selectedSkillId)?.summary}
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
