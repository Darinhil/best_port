import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { usePortfolio } from '../i18n/usePortfolio';
import { JourneyTimeline } from './JourneyTimeline';
import { ClipReveal, ScrollReveal, WordReveal } from './Reveal';

export function AboutSection() {
  const { t } = useLanguage();
  const { profile } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();

  // The portrait drifts slower than the page while its frame passes through the viewport
  const photoFrameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: photoFrameRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  const [profileOpen, setProfileOpen] = useState(false);
  const photoButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!profileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProfileOpen(false);
    };
    // Lock the viewport and pad by the scrollbar width so the page behind doesn't shift sideways
    const root = document.documentElement;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    root.style.paddingRight = `${scrollbarWidth}px`;
    window.addEventListener('keydown', onKeyDown);
    closeButtonRef.current?.focus();
    const photoButton = photoButtonRef.current;
    return () => {
      root.style.overflow = '';
      root.style.paddingRight = '';
      window.removeEventListener('keydown', onKeyDown);
      photoButton?.focus({ preventScroll: true });
    };
  }, [profileOpen]);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };
  const contactFromProfile = () => {
    setProfileOpen(false);
    // Wait for the scroll lock to lift before scrolling
    setTimeout(scrollToContact, 50);
  };

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-neutral-200/80 bg-[#FAFAFA] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <h2
          className="font-display text-[clamp(2.4rem,5.2vw,4.25rem)] font-medium leading-[0.98] tracking-[-0.03em]"
          style={{ textWrap: 'balance' }}
        >
          <WordReveal text={t.about.headingLine1} className="text-[#7C7C7C]" />
          <WordReveal text={t.about.headingLine2} delay={0.15} className="text-[#171717]" />
        </h2>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 md:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <ClipReveal>
              <div className="group relative overflow-hidden rounded-2xl bg-[#EAE8E3] shadow-[0_24px_60px_rgba(0,0,0,0.14)]">
                <button
                  ref={photoButtonRef}
                  type="button"
                  onClick={() => setProfileOpen(true)}
                  aria-label={t.about.viewProfile(profile.name)}
                  aria-haspopup="dialog"
                  data-cursor={t.projects.viewCursor}
                  className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                >
                  <div ref={photoFrameRef} className="aspect-[4/4.6] w-full overflow-hidden">
                    {/* Scaled up slightly so the parallax shift never exposes the frame edges */}
                    <motion.div
                      style={shouldReduceMotion ? undefined : { y: photoY, scale: 1.14 }}
                      className="h-full w-full"
                    >
                      <img
                        src={profile.heroImage}
                        alt={profile.heroImageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </motion.div>
                  </div>
                </button>

                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={t.about.onGithub(profile.name)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                  {profile.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t.about.onLinkedin(profile.name)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToContact();
                    }}
                    aria-label={t.about.sendEmail(profile.name)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </ClipReveal>

            <ScrollReveal delay={0.1} className="mt-5">
              <p className="font-display text-2xl font-medium tracking-tight text-[#171717]">
                {profile.name}
              </p>
              <p className="mt-1 text-sm text-[#737373]">
                {profile.role} · {profile.location}
              </p>
              <p className="mt-1 text-xs text-[#8A8A8A]">
                {profile.educationSchool} · {profile.educationDegree} ({profile.educationPeriod})
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.12} className="space-y-5 lg:col-span-7 lg:pt-1">
            {t.about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? 'font-display text-[clamp(1.25rem,2vw,1.5rem)] font-medium leading-[1.45] tracking-[-0.01em] text-[#171717]'
                    : 'text-[16px] leading-[1.7] text-[#525252]'
                }
              >
                {paragraph}
              </p>
            ))}
          </ScrollReveal>
        </div>

        <JourneyTimeline />
      </div>

      <AnimatePresence>
        {profileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            onClick={() => setProfileOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-8"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.96 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { type: 'spring', stiffness: 300, damping: 32, mass: 0.8 },
              }}
              exit={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 20,
                scale: shouldReduceMotion ? 1 : 0.98,
                transition: { duration: 0.18, ease: 'easeIn' },
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-3xl bg-white text-[#171717] shadow-[0_30px_80px_rgba(0,0,0,0.35)] will-change-transform"
            >
              <button
                ref={closeButtonRef}
                type="button"
                aria-label={t.about.closeProfile}
                onClick={() => setProfileOpen(false)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-[0_4px_14px_rgba(0,0,0,0.15)] backdrop-blur-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#171717]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="overflow-y-auto overscroll-contain [scrollbar-width:thin]">
                <div className="p-3 pb-0">
                  <div className="aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-[#EAE8E3]">
                    <img
                      src={profile.heroImage}
                      alt={profile.heroImageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="px-6 pb-6 pt-5 sm:px-7">
                  <h3
                    id="profile-modal-title"
                    className="font-display text-2xl font-medium tracking-tight"
                  >
                    {profile.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#737373]">
                    {profile.role} · {profile.location}
                  </p>
                  <p className="mt-1 text-xs text-[#8A8A8A]">
                    {profile.educationSchool} · {profile.educationDegree} ({profile.educationPeriod})
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={contactFromProfile}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#171717] px-5 text-sm font-medium text-white transition-colors hover:bg-[#333333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {t.about.contactMe}
                    </button>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t.about.onGithub(profile.name)}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-[#171717] transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-[#171717]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                    {profile.linkedinUrl && (
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={t.about.onLinkedin(profile.name)}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-[#171717] transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-[#171717]"
                      >
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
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
