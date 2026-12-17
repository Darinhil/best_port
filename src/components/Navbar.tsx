import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGES } from '../i18n/translations';
import { usePortfolio } from '../i18n/usePortfolio';
import { computeNavCollapsed } from '../utils/portfolioLogic';
import { EDITORIAL_EASE } from './Reveal';
import { ThemeToggle } from './ThemeToggle';

// Same order as the sections on the page
const NAV_LINKS = [
  { key: 'work', href: '#work' },
  { key: 'skills', href: '#skills' },
  { key: 'about', href: '#about' },
] as const;

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { profile } = usePortfolio();

  const [scrollCollapsed, setScrollCollapsed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const lastYRef = useRef(0);
  const collapsedByScrollRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const nextCollapsed = computeNavCollapsed({
        currentY,
        previousY: lastYRef.current,
        wasCollapsed: collapsedByScrollRef.current,
      });
      lastYRef.current = currentY;
      if (nextCollapsed !== collapsedByScrollRef.current) {
        collapsedByScrollRef.current = nextCollapsed;
        setScrollCollapsed(nextCollapsed);
        if (!nextCollapsed) {
          setPinnedOpen(false);
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The section crossing the middle of the screen, so its link can be marked as the current one
  const [activeSection, setActiveSection] = useState<string | null>(null);
  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.querySelector(item.href)).filter(
      (section): section is Element => section !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
          else setActiveSection((current) => (current === `#${entry.target.id}` ? null : current));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const isCollapsed = scrollCollapsed && !hovered && !pinnedOpen && !mobileOpen;

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    setPinnedOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-5 z-40 flex justify-center px-4 sm:px-6">
      <motion.div
        layout
        data-nav-collapsed={isCollapsed ? 'true' : 'false'}
        transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`pointer-events-auto flex h-14 items-center justify-between rounded-full border pl-2.5 backdrop-blur-md transition-colors duration-300 ${
          isCollapsed
            ? 'w-auto gap-4 border-line/90 bg-surface/88 pr-3 shadow-[0_8px_28px_rgba(0,0,0,0.06)]'
            : 'w-full max-w-[650px] gap-6 border-line/90 bg-surface/88 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.07)]'
        }`}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            setPinnedOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <span className="h-9 w-9 overflow-hidden rounded-full bg-line">
            <img
              src={profile.logoImage}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-ink">
            {profile.brand}
          </span>
        </a>

        {!isCollapsed && (
          <nav
            aria-label={t.nav.primaryLabel}
            className="hidden md:flex items-center gap-5 text-[13px] font-medium text-ink-soft"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                aria-current={activeSection === item.href ? 'location' : undefined}
                className={`editorial-link whitespace-nowrap shrink-0 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
                  activeSection === item.href ? 'text-ink' : ''
                }`}
              >
                {t.nav[item.key]}
                {activeSection === item.href && (
                  // Slides from link to link as you scroll between sections
                  <motion.span
                    layoutId="nav-active-section"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-ink"
                  />
                )}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {!isCollapsed && (
            <ThemeToggle toDarkLabel={t.nav.toDarkMode} toLightLabel={t.nav.toLightMode} />
          )}

          {!isCollapsed && (
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center rounded-full border border-line/90 bg-subtle/80 p-0.5"
            >
              {LANGUAGES.map((option) => {
                const isActive = lang === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    lang={option.code}
                    aria-pressed={isActive}
                    onClick={() => setLang(option.code)}
                    className={`min-h-[32px] rounded-full px-2.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink ${
                      isActive
                        ? 'bg-ink text-page shadow-[0_2px_6px_rgba(0,0,0,0.15)]'
                        : 'text-body hover:text-ink'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}

          {!isCollapsed && (
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="hidden md:inline-flex items-center justify-center rounded-full border border-line/90 bg-surface px-4 py-2 text-[13px] font-medium text-ink shadow-[0_2px_8px_rgba(0,0,0,0.05)] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-line-strong hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {t.nav.contact}
            </a>
          )}

          {isCollapsed && (
            <button
              type="button"
              aria-label={t.nav.expandMenu}
              onClick={() => {
                if (window.innerWidth < 768) {
                  setMobileOpen(true);
                } else {
                  setPinnedOpen(true);
                }
              }}
              className="inline-flex h-9 items-center rounded-full px-2 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-ink"
            >
              <span className="inline-flex items-center gap-[4.5px]" data-testid="nav-dots">
                <span className="animate-nav-dot-1 h-1.5 w-1.5 rounded-full bg-ink-soft" />
                <span className="animate-nav-dot-2 h-1.5 w-1.5 rounded-full bg-muted" />
                <span className="animate-nav-dot-3 h-1.5 w-1.5 rounded-full bg-muted" />
              </span>
            </button>
          )}

          {!isCollapsed && (
            <button
              type="button"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-subtle md:hidden focus-visible:outline-2 focus-visible:outline-ink"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <span className="inline-flex items-center gap-[4.5px]" data-testid="nav-dots">
                  <span className="animate-nav-dot-1 h-1.5 w-1.5 rounded-full bg-ink-soft" />
                  <span className="animate-nav-dot-2 h-1.5 w-1.5 rounded-full bg-muted" />
                  <span className="animate-nav-dot-3 h-1.5 w-1.5 rounded-full bg-muted" />
                </span>
              )}
            </button>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="pointer-events-auto fixed inset-x-4 top-22 z-40 rounded-2xl border border-line bg-surface/95 p-6 shadow-xl backdrop-blur-lg md:hidden"
          >
            <nav aria-label={t.nav.mobileLabel} className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="flex min-h-[44px] items-center justify-between border-b border-line py-2 font-display text-xl font-medium tracking-tight text-ink"
                >
                  <span>{t.nav[item.key]}</span>
                  <span className="text-xs text-neutral-400">↗</span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#contact');
                }}
                className="mt-4 flex min-h-[46px] items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-page"
              >
                {t.nav.contact}
              </a>
              <p className="mt-4 text-center text-xs text-neutral-500">
                {profile.availability} · {profile.location}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
