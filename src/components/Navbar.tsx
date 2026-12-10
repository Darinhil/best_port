import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import { computeNavCollapsed } from '../utils/portfolioLogic';
import { EDITORIAL_EASE } from './Reveal';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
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
            ? 'w-auto gap-4 border-neutral-200/90 bg-white/88 pr-3 shadow-[0_8px_28px_rgba(0,0,0,0.06)]'
            : 'w-full max-w-[540px] gap-6 border-neutral-200/90 bg-white/88 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.07)]'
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
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        >
          <span className="h-9 w-9 overflow-hidden rounded-full bg-neutral-200">
            <img
              src={PROFILE.heroImage}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-[#171717]">
            {PROFILE.brand}
          </span>
        </a>

        {!isCollapsed && (
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 text-[13px] font-medium text-[#2B2B2B]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="editorial-link whitespace-nowrap shrink-0 transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {!isCollapsed && (
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="hidden md:inline-flex items-center justify-center rounded-full border border-neutral-200/90 bg-white px-4 py-2 text-[13px] font-medium text-[#171717] shadow-[0_2px_8px_rgba(0,0,0,0.05)] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
            >
              Contact
            </a>
          )}

          {isCollapsed && (
            <button
              type="button"
              aria-label="Expand navigation menu"
              onClick={() => {
                if (window.innerWidth < 768) {
                  setMobileOpen(true);
                } else {
                  setPinnedOpen(true);
                }
              }}
              className="inline-flex h-9 items-center rounded-full px-2 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#171717]"
            >
              <span className="inline-flex items-center gap-[4.5px]" data-testid="nav-dots">
                <span className="animate-nav-dot-1 h-1.5 w-1.5 rounded-full bg-[#4A4A4A]" />
                <span className="animate-nav-dot-2 h-1.5 w-1.5 rounded-full bg-[#828282]" />
                <span className="animate-nav-dot-3 h-1.5 w-1.5 rounded-full bg-[#828282]" />
              </span>
            </button>
          )}

          {!isCollapsed && (
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#171717] transition-colors hover:bg-neutral-100 md:hidden focus-visible:outline-2 focus-visible:outline-[#171717]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <span className="inline-flex items-center gap-[4.5px]" data-testid="nav-dots">
                  <span className="animate-nav-dot-1 h-1.5 w-1.5 rounded-full bg-[#4A4A4A]" />
                  <span className="animate-nav-dot-2 h-1.5 w-1.5 rounded-full bg-[#828282]" />
                  <span className="animate-nav-dot-3 h-1.5 w-1.5 rounded-full bg-[#828282]" />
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
            className="pointer-events-auto fixed inset-x-4 top-22 z-40 rounded-2xl border border-neutral-200 bg-white/95 p-6 shadow-xl backdrop-blur-lg md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="flex min-h-[44px] items-center justify-between border-b border-neutral-100 py-2 font-display text-xl font-medium tracking-tight text-[#171717]"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-neutral-400">↗</span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#contact');
                }}
                className="mt-4 flex min-h-[46px] items-center justify-center rounded-full bg-[#171717] px-6 py-3 text-sm font-medium text-[#FAFAFA]"
              >
                Contact
              </a>
              <p className="mt-4 text-center text-xs text-neutral-500">
                {PROFILE.availability} · {PROFILE.location}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
