import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { usePortfolio } from '../i18n/usePortfolio';
import { StaggerGroup, STAGGER_ITEM_VARIANTS, WordReveal } from './Reveal';

// Same blue as the profile card's tag, so the quote marks tie back to it
const QUOTE_BLUE = '#2D6DA3';

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

/** Short quotes from teachers, supervisors and teammates; hidden until there's at least one. */
export function TestimonialsSection() {
  const { t } = useLanguage();
  const { testimonials } = usePortfolio();

  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="scroll-mt-20 border-t border-line/80 bg-page py-24 md:py-32">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <h2
          className="font-display text-[clamp(2.4rem,5.2vw,4.25rem)] font-medium leading-[0.98] tracking-[-0.03em]"
          style={{ textWrap: 'balance' }}
        >
          <WordReveal text={t.testimonials.headingLine1} className="text-muted" />
          <WordReveal text={t.testimonials.headingLine2} delay={0.15} className="text-ink" />
        </h2>

        <StaggerGroup
          stagger={0.12}
          className={`mt-12 grid grid-cols-1 gap-5 md:mt-14 ${
            // One or two quotes read better wide; three or more fill a grid
            testimonials.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : testimonials.length === 2 ? 'md:grid-cols-2' : 'max-w-3xl'
          }`}
        >
          {testimonials.map((item) => (
            <motion.figure
              key={item.id}
              variants={STAGGER_ITEM_VARIANTS}
              className="group relative flex flex-col justify-between gap-8 border border-line bg-surface p-7 shadow-[0_24px_60px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(0,0,0,0.1)] sm:p-8"
            >
              {/* Accent bar that grows across the top on hover */}
              <span
                aria-hidden="true"
                style={{ backgroundColor: QUOTE_BLUE }}
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
              />
              <blockquote>
                <span
                  aria-hidden="true"
                  style={{ color: QUOTE_BLUE }}
                  className="block font-display text-6xl leading-[0.6]"
                >
                  “
                </span>
                <p className="mt-4 text-[17px] leading-[1.7] text-ink">{item.quote}</p>
              </blockquote>

              <figcaption className="flex items-center gap-3.5 border-t border-line pt-5">
                {item.photo ? (
                  <img
                    src={item.photo}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-11 w-11 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: QUOTE_BLUE }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
                  >
                    {initials(item.name)}
                  </span>
                )}
                <span>
                  <span className="block font-display text-[15px] font-semibold text-ink">{item.name}</span>
                  <span className="block text-sm text-muted">
                    {item.role} · {item.organization}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
