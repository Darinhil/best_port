import type { ReactNode } from 'react';

interface TechLogo {
  id: string;
  name: string;
  mark: ReactNode;
}

const TECH_LOGOS: TechLogo[] = [
  {
    id: 'vue',
    name: 'Vue.js',
    mark: (
      <span className="inline-flex items-center gap-2.5">
        <svg viewBox="0 0 28 24" className="h-6 w-auto" fill="currentColor" aria-hidden="true">
          <path d="M17.2 0H22L14 13.8L6 0H0L14 24L28 0H17.2ZM14 8.3L9.3 0H13L14 1.8L15 0H18.7L14 8.3Z" />
        </svg>
        <span className="font-display text-lg font-semibold tracking-tight">Vue.js</span>
      </span>
    ),
  },
  {
    id: 'react',
    name: 'React',
    mark: (
      <span className="inline-flex items-center gap-2.5">
        <svg viewBox="0 0 28 26" className="h-6 w-auto" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="14" cy="13" r="2.3" fill="currentColor" stroke="none" />
          <ellipse cx="14" cy="13" rx="11.5" ry="4.4" />
          <ellipse cx="14" cy="13" rx="11.5" ry="4.4" transform="rotate(60 14 13)" />
          <ellipse cx="14" cy="13" rx="11.5" ry="4.4" transform="rotate(120 14 13)" />
        </svg>
        <span className="font-display text-lg font-semibold tracking-tight">React</span>
      </span>
    ),
  },
  {
    id: 'laravel',
    name: 'Laravel',
    mark: (
      <span className="inline-flex items-center gap-2.5">
        <svg viewBox="0 0 28 28" className="h-6 w-auto" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 5L11 2.5L17 5V16L11 18.5L5 16V5Z" />
          <path d="M5 5L11 7.5L17 5M11 7.5V18.5" />
          <path d="M17 12.5L23 10L26 11.5V18L20 20.5L14 18" />
          <path d="M11 18.5L17 21.5L23 19" />
        </svg>
        <span className="font-display text-lg font-semibold tracking-tight">Laravel</span>
      </span>
    ),
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    mark: (
      <span className="inline-flex items-center gap-2.5">
        <svg viewBox="0 0 26 26" className="h-6 w-auto" fill="currentColor" aria-hidden="true">
          <path d="M3 0H23C24.66 0 26 1.34 26 3V23C26 24.66 24.66 26 23 26H3C1.34 26 0 24.66 0 23V3C0 1.34 1.34 0 3 0ZM14.6 13.4H11.8V21.5H9.6V13.4H6.8V11.5H14.6V13.4ZM15.7 19.3C16.3 19.7 17.3 20 18.2 20C19.2 20 19.7 19.6 19.7 18.9C19.7 18.3 19.2 17.9 18 17.5C16.3 16.8 15.4 15.9 15.4 14.3C15.4 12.5 16.8 11.3 18.9 11.3C20 11.3 20.9 11.6 21.4 11.9L20.8 13.7C20.4 13.4 19.7 13.1 18.8 13.1C17.9 13.1 17.5 13.6 17.5 14.1C17.5 14.7 18.1 15 19.4 15.5C21.1 16.2 21.9 17.1 21.9 18.7C21.9 20.5 20.6 21.8 18.1 21.8C16.9 21.8 15.8 21.4 15.2 21L15.7 19.3Z" />
        </svg>
        <span className="font-display text-lg font-semibold tracking-tight">TypeScript</span>
      </span>
    ),
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    mark: (
      <span className="inline-flex items-center gap-2.5">
        <svg viewBox="0 0 26 26" className="h-6 w-auto" fill="currentColor" aria-hidden="true">
          <path d="M3 0H23C24.66 0 26 1.34 26 3V23C26 24.66 24.66 26 23 26H3C1.34 26 0 24.66 0 23V3C0 1.34 1.34 0 3 0ZM14.2 18.8C14.2 20.8 13 21.9 11.2 21.9C9.8 21.9 8.9 21.2 8.5 20.2L10.3 19.1C10.6 19.7 10.9 20 11.5 20C12.1 20 12.4 19.7 12.4 18.7V11.5H14.2V18.8ZM16 19.6C16.6 20 17.5 20.2 18.4 20.2C19.3 20.2 19.8 19.8 19.8 19.1C19.8 18.4 19.3 18.1 18.2 17.6C16.6 16.9 15.6 16 15.6 14.3C15.6 12.6 17 11.4 19 11.4C20.2 11.4 21 11.7 21.6 12L20.9 13.8C20.5 13.5 19.8 13.2 18.9 13.2C18.1 13.2 17.7 13.6 17.7 14.1C17.7 14.7 18.2 15 19.5 15.5C21.2 16.2 22 17.1 22 18.8C22 20.7 20.6 21.9 18.2 21.9C17 21.9 15.9 21.5 15.3 21.1L16 19.6Z" />
        </svg>
        <span className="font-display text-lg font-semibold tracking-tight">JavaScript</span>
      </span>
    ),
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    mark: (
      <span className="inline-flex items-center gap-2.5">
        <svg viewBox="0 0 26 28" className="h-6 w-auto" fill="currentColor" aria-hidden="true">
          <path d="M13 1L24.5 7.6V20.4L13 27L1.5 20.4V7.6L13 1ZM13 4.2L4.3 9.2V18.8L13 23.8L21.7 18.8V9.2L13 4.2Z" />
          <path d="M10.2 10.6H12.1V17.4C12.1 18.2 12.6 18.6 13.3 18.6C14 18.6 14.5 18.2 14.5 17.4V10.6H16.4V17.4C16.4 19.2 15.1 20.3 13.3 20.3C11.5 20.3 10.2 19.2 10.2 17.4V10.6Z" />
        </svg>
        <span className="font-display text-lg font-semibold tracking-tight">Node.js</span>
      </span>
    ),
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    mark: (
      <span className="inline-flex items-center gap-2.5">
        <svg viewBox="0 0 28 18" className="h-5 w-auto" fill="currentColor" aria-hidden="true">
          <path d="M14 0C10.27 0 7.93 1.87 7 5.6C8.4 3.73 10.03 3.03 11.9 3.5C12.97 3.77 13.73 4.54 14.57 5.4C15.94 6.79 17.53 8.4 21 8.4C24.73 8.4 27.07 6.53 28 2.8C26.6 4.67 24.97 5.37 23.1 4.9C22.03 4.63 21.27 3.86 20.43 3C19.06 1.61 17.47 0 14 0ZM7 8.4C3.27 8.4 0.93 10.27 0 14C1.4 12.13 3.03 11.43 4.9 11.9C5.97 12.17 6.73 12.94 7.57 13.8C8.94 15.19 10.53 16.8 14 16.8C17.73 16.8 20.07 14.93 21 11.2C19.6 13.07 17.97 13.77 16.1 13.3C15.03 13.03 14.27 12.26 13.43 11.4C12.06 10.01 10.47 8.4 7 8.4Z" />
        </svg>
        <span className="font-display text-lg font-semibold tracking-tight">Tailwind</span>
      </span>
    ),
  },
  {
    id: 'mysql',
    name: 'MySQL',
    mark: (
      <span className="inline-flex items-center gap-2.5">
        <svg viewBox="0 0 24 26" className="h-6 w-auto" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="8.5" ry="3.2" />
          <path d="M3.5 5.5V20.5C3.5 22.3 7.3 23.7 12 23.7C16.7 23.7 20.5 22.3 20.5 20.5V5.5" />
          <path d="M3.5 13C3.5 14.8 7.3 16.2 12 16.2C16.7 16.2 20.5 14.8 20.5 13" />
        </svg>
        <span className="font-display text-lg font-semibold tracking-tight">MySQL</span>
      </span>
    ),
  },
  {
    id: 'redis',
    name: 'Redis',
    mark: (
      <span className="inline-flex items-center gap-2.5">
        <svg viewBox="0 0 26 24" className="h-5 w-auto" fill="currentColor" aria-hidden="true">
          <path d="M13 1L25 6.4L13 11.8L1 6.4L13 1ZM25 11.4L13 16.8L1 11.4L4.2 9.9L13 13.9L21.8 9.9L25 11.4ZM25 16.4L13 21.8L1 16.4L4.2 14.9L13 18.9L21.8 14.9L25 16.4Z" />
        </svg>
        <span className="font-display text-lg font-semibold tracking-tight">Redis</span>
      </span>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    mark: (
      <span className="inline-flex items-center gap-2.5">
        <svg viewBox="0 0 24 24" className="h-6 w-auto" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12C1.5 16.6 4.5 20.5 8.7 21.9C9.2 22 9.4 21.7 9.4 21.4V19.6C6.5 20.2 5.9 18.2 5.9 18.2C5.4 17 4.7 16.7 4.7 16.7C3.8 16.1 4.8 16.1 4.8 16.1C5.8 16.2 6.4 17.2 6.4 17.2C7.3 18.7 8.8 18.3 9.4 18C9.5 17.3 9.8 16.9 10.1 16.6C7.8 16.3 5.3 15.4 5.3 11.4C5.3 10.3 5.7 9.3 6.4 8.6C6.3 8.3 5.9 7.2 6.5 5.8C6.5 5.8 7.4 5.5 9.4 6.9C10.2 6.7 11.1 6.5 12 6.5C12.9 6.5 13.8 6.7 14.6 6.9C16.6 5.5 17.5 5.8 17.5 5.8C18.1 7.2 17.7 8.3 17.6 8.6C18.3 9.3 18.7 10.3 18.7 11.4C18.7 15.4 16.2 16.3 13.9 16.6C14.3 16.9 14.6 17.6 14.6 18.6V21.4C14.6 21.7 14.8 22 15.3 21.9C19.5 20.5 22.5 16.6 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z"
          />
        </svg>
        <span className="font-display text-lg font-semibold tracking-tight">GitHub</span>
      </span>
    ),
  },
];

export function TechMarquee() {
  const repeated = [...TECH_LOGOS, ...TECH_LOGOS];

  return (
    <section
      aria-label="Trusted technologies"
      className="border-y border-neutral-200/80 bg-[#FAFAFA]"
    >
      <div className="mx-auto flex max-w-[1140px] items-center gap-6 border-x border-neutral-200/70 px-6 py-6 sm:gap-10 sm:px-10 sm:py-7">
        <p className="font-display text-[15px] tracking-tight whitespace-nowrap shrink-0 text-[#737373] sm:text-base">
          Trusted <strong className="font-semibold text-[#171717]">stack</strong>
        </p>

        <div className="marquee-wrapper relative min-w-0 flex-1 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#FAFAFA] to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#FAFAFA] to-transparent sm:w-16"
          />

          <ul className="animate-marquee flex items-center gap-12 sm:gap-16">
            {repeated.map((tech, index) => {
              const isDuplicate = index >= TECH_LOGOS.length;
              return (
                <li
                  key={`${tech.id}-${index}`}
                  aria-hidden={isDuplicate}
                  title={tech.name}
                  className="flex shrink-0 items-center text-[#808080] transition-colors duration-200 hover:text-[#171717]"
                >
                  {tech.mark}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
