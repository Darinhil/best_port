import type { CSSProperties } from 'react';
import {
  siGithub,
  siJavascript,
  siLaravel,
  siMysql,
  siNodedotjs,
  siReact,
  siRedis,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from 'simple-icons';
import { brandColor } from '../data/skillIcons';
import { useLanguage } from '../i18n/LanguageContext';

interface TechLogo {
  id: string;
  name: string;
  icon: SimpleIcon;
}

const TECH_LOGOS: TechLogo[] = [
  { id: 'vue', name: 'Vue.js', icon: siVuedotjs },
  { id: 'react', name: 'React', icon: siReact },
  { id: 'laravel', name: 'Laravel', icon: siLaravel },
  { id: 'typescript', name: 'TypeScript', icon: siTypescript },
  { id: 'javascript', name: 'JavaScript', icon: siJavascript },
  { id: 'nodejs', name: 'Node.js', icon: siNodedotjs },
  { id: 'tailwindcss', name: 'Tailwind', icon: siTailwindcss },
  { id: 'mysql', name: 'MySQL', icon: siMysql },
  { id: 'redis', name: 'Redis', icon: siRedis },
  { id: 'github', name: 'GitHub', icon: siGithub },
];

export function TechMarquee() {
  const { t } = useLanguage();
  const repeated = [...TECH_LOGOS, ...TECH_LOGOS];

  return (
    <section
      aria-label={t.marquee.label}
      className="border-y border-line/80 bg-page"
    >
      <div className="mx-auto flex max-w-[1140px] items-center gap-6 border-x border-line/70 px-6 py-6 sm:gap-10 sm:px-10 sm:py-7">
        <p className="font-display text-[15px] tracking-tight whitespace-nowrap shrink-0 text-muted sm:text-base">
          {t.marquee.lead} <strong className="font-semibold text-ink">{t.marquee.strong}</strong>
        </p>

        <div className="marquee-wrapper relative min-w-0 flex-1 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-page to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-page to-transparent sm:w-16"
          />

          <ul className="animate-marquee flex items-center gap-12 sm:gap-16">
            {repeated.map((tech, index) => {
              const isDuplicate = index >= TECH_LOGOS.length;
              return (
                <li
                  key={`${tech.id}-${index}`}
                  aria-hidden={isDuplicate}
                  title={tech.name}
                  className="group flex shrink-0 items-center gap-2.5 text-muted transition-colors duration-200 hover:text-ink"
                >
                  {/* Monochrome at rest, official brand color on hover */}
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 shrink-0 fill-current transition-colors duration-200 group-hover:text-[var(--brand)]"
                    style={{ '--brand': brandColor(tech.icon) } as CSSProperties}
                    aria-hidden="true"
                  >
                    <path d={tech.icon.path} />
                  </svg>
                  <span className="font-display text-lg font-semibold tracking-tight">{tech.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
