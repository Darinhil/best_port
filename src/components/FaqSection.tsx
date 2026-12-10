import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQS } from '../data/portfolio';
import { EDITORIAL_EASE, ScrollReveal } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-neutral-200/80 bg-[#FAFAFA] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1060px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <ScrollReveal>
              <h2
                className="font-display text-[clamp(2.4rem,4.8vw,3.75rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#171717]"
                style={{ textWrap: 'balance' }}
              >
                Your questions answered.
              </h2>
            </ScrollReveal>

            <ScrollReveal
              delay={0.12}
              className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6"
            >
              <h3 className="font-display text-lg font-medium tracking-tight text-[#171717]">
                Have a follow-up question?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                Learn more about how I work and how we can collaborate on your next web application.
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-xs font-medium text-[#FAFAFA] whitespace-nowrap transition-colors hover:bg-[#333333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <span>Email Me</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal>
              <div className="border-t border-neutral-200">
                {FAQS.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div key={item.id} className="border-b border-neutral-200">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => toggleItem(item.id)}
                        className="flex w-full min-h-[64px] items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-[#171717]"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono text-xs tabular-nums text-neutral-400">
                            {item.number}
                          </span>
                          <span className="font-display text-base font-medium tracking-tight text-[#171717] sm:text-lg">
                            {item.question}
                          </span>
                        </div>

                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-[#171717]"
                          aria-hidden="true"
                        >
                          <Plus className="h-4 w-4" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`faq-panel-${item.id}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 pl-9 pr-10 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
