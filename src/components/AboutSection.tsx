import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { siTelegram } from 'simple-icons';
import { useLanguage } from '../i18n/LanguageContext';
import { usePortfolio } from '../i18n/usePortfolio';
import { JourneyTimeline } from './JourneyTimeline';
import { ProfileCard, type ProfilePhoto } from './ProfileCard';
import { EDITORIAL_EASE, StaggerGroup, WordReveal } from './Reveal';
import { SectionLabel } from './SectionLabel';

const FADE_UP = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EDITORIAL_EASE } },
};

export function AboutSection() {
  const { t } = useLanguage();
  const { profile } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();

  const [profileOpen, setProfileOpen] = useState(false);
  // The photo that was on the card's cube when the profile was opened
  const [profilePhoto, setProfilePhoto] = useState<ProfilePhoto | null>(null);
  const openProfile = (photo: ProfilePhoto) => {
    setProfilePhoto(photo);
    setProfileOpen(true);
  };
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
      className="scroll-mt-20 border-t border-line/80 bg-page py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <SectionLabel index="03" className="mb-5">{t.sections.about}</SectionLabel>
        <h2
          className="font-display text-[clamp(2.4rem,5.2vw,4.25rem)] font-medium leading-[0.98] tracking-[-0.03em]"
          style={{ textWrap: 'balance' }}
        >
          <WordReveal text={t.about.headingLine1} className="text-muted" />
          <WordReveal text={t.about.headingLine2} delay={0.15} className="text-ink" />
        </h2>

        <div className="mt-12 md:mt-14">
          <ProfileCard onOpenProfile={openProfile} photoButtonRef={photoButtonRef} />
        </div>

        {/* Bio under the card: the lead line on the left, the detail on the right */}
        <StaggerGroup stagger={0.1} className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-14">
          <motion.p
            variants={FADE_UP}
            className="font-display text-[clamp(1.2rem,1.9vw,1.4rem)] font-medium leading-[1.5] tracking-[-0.01em] text-ink lg:col-span-6"
          >
            {t.about.paragraphs[0]}
          </motion.p>
          <motion.p variants={FADE_UP} className="text-[16px] leading-[1.75] text-body lg:col-span-6">
            {t.about.paragraphs[1]}
          </motion.p>
        </StaggerGroup>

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
              className="relative flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-3xl bg-surface text-ink shadow-[0_30px_80px_rgba(0,0,0,0.35)] will-change-transform"
            >
              <button
                ref={closeButtonRef}
                type="button"
                aria-label={t.about.closeProfile}
                onClick={() => setProfileOpen(false)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-ink shadow-[0_4px_14px_rgba(0,0,0,0.15)] backdrop-blur-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="overflow-y-auto overscroll-contain [scrollbar-width:thin]">
                <div className="p-3 pb-0">
                  <div className="aspect-[4/4.6] w-full overflow-hidden bg-placeholder">
                    <img
                      src={profilePhoto?.src ?? profile.heroImage}
                      decoding="async"
                      alt={profilePhoto?.alt ?? profile.heroImageAlt}
                      referrerPolicy="no-referrer"
                      // Block right-click "Save image", drag-out and the mobile long-press menu
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      className={`h-full w-full select-none object-cover ${profilePhoto?.position ?? 'object-[50%_68%]'} [-webkit-touch-callout:none]`}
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
                  <p className="mt-1 text-sm text-muted">
                    {profile.role} · {profile.location}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {profile.educationSchool} · {profile.educationDegree} ({profile.educationPeriod})
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={contactFromProfile}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-page transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {t.about.contactMe}
                    </button>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t.about.onGithub(profile.name)}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                    {profile.linkedinUrl && (
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={t.about.onLinkedin(profile.name)}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-ink"
                      >
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {profile.telegramUrl && (
                      <a
                        href={profile.telegramUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={t.about.onTelegram(profile.name)}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-ink"
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                          <path d={siTelegram.path} />
                        </svg>
                      </a>
                    )}
                    {profile.email && (
                      <a
                        href={`mailto:${profile.email}`}
                        aria-label={t.about.sendEmail(profile.name)}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-ink"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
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
