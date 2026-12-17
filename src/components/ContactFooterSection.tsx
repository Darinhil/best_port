import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Loader2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { usePortfolio } from '../i18n/usePortfolio';
import { validateContactForm, type ContactFormInput } from '../utils/portfolioLogic';
import { MascotFigure, useMascotFlip } from './AvailabilityMascot';
import { BackToTopHero } from './BackToTopHero';
import { MagneticButton } from './MagneticButton';
import { EDITORIAL_EASE, ScrollReveal } from './Reveal';
import { SectionLabel } from './SectionLabel';
import { SocialPortal } from './SocialPortal';

// Formspree form id (from VITE_FORMSPREE_ID); without one the form falls back to the visitor's email app
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

export function ContactFooterSection() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const { profile } = usePortfolio();
  const cyclingVerbs = t.contact.verbs;
  const [verbIndex, setVerbIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [mascotRef, flipMascot] = useMascotFlip();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setVerbIndex((prev) => (prev + 1) % cyclingVerbs.length);
    }, 2000);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion, cyclingVerbs.length]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatus('idle');
      return;
    }
    setErrors({});

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    const subject = `Portfolio inquiry from ${name}`;

    const succeed = (next: SubmitStatus) => {
      setStatus(next);
      setFormData({ name: '', email: '', message: '' });
      flipMascot();
    };

    if (!FORMSPREE_ID) {
      // No form service configured: hand the message to the visitor's email app, addressed to me
      const body = `${message}\n\n— ${name} (${email})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      succeed('mailto');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message, _subject: subject }),
      });
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
      succeed('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer
      id="contact"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#080808] pt-28 text-[#FAFAFA] md:pt-32"
    >
      {/* Original backdrop drawn in CSS: soft light pools, a faint grid that fades out, and my name set huge
          along the bottom. Light enough to keep the copy and form legible */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Warm glow rising behind the social portal, cool blue (the profile card's accent) top left */}
        <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_100%,rgba(245,158,11,0.16),transparent_70%),radial-gradient(45%_40%_at_12%_8%,rgba(45,109,163,0.22),transparent_70%),radial-gradient(35%_35%_at_92%_40%,rgba(244,63,94,0.07),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(70%_60%_at_50%_45%,black,transparent)]" />
        <p className="absolute inset-x-0 bottom-[-0.18em] select-none text-center font-display text-[clamp(5rem,19vw,17rem)] font-semibold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)]">
          {profile.brand}
        </p>
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#080808] to-transparent" />
      </div>

      <div className="mx-auto max-w-[1060px] px-6 sm:px-10">
        <ScrollReveal className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionLabel index="04" onDark>
              {t.sections.contact} · {profile.availability}
            </SectionLabel>

            <h2
              className="mt-5 font-display text-[clamp(2.5rem,5.2vw,4.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-neutral-400"
              style={{ textWrap: 'balance' }}
            >
              {t.contact.headingStart}{' '}
              <span className="relative inline-flex overflow-hidden pb-[0.12em] -mb-[0.12em] align-baseline">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={cyclingVerbs[verbIndex]}
                    initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
                    className="inline-block text-white"
                  >
                    {cyclingVerbs[verbIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>{' '}
              {t.contact.headingEnd}
            </h2>

            <div className="mt-10 space-y-7 border-t border-neutral-800 pt-8">
              <div>
                <p className="text-xs text-neutral-400">{t.contact.email}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-medium text-white transition-colors hover:text-neutral-300"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs text-neutral-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#12B33F]" aria-hidden="true" />
                        <span>{t.contact.emailCopied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.contact.copyAddress}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone takes only its own width, leaving the links room for all three on one line */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-[auto_1fr] sm:gap-x-12">
                <div>
                  <p className="text-xs text-neutral-400">{t.contact.phone}</p>
                  <a
                    href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                    className="mt-1.5 inline-block text-sm font-medium text-white transition-colors hover:text-neutral-300"
                  >
                    {profile.phone}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-neutral-400">{t.contact.links}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link inline-flex items-center gap-1 text-white"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                    </a>
                    {profile.linkedinUrl && (
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-link inline-flex items-center gap-1 text-white"
                      >
                        <span>LinkedIn</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                      </a>
                    )}
                    {profile.telegramUrl && (
                      <a
                        href={profile.telegramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-link inline-flex items-center gap-1 text-white"
                      >
                        <span>Telegram</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            {/* The mascot stands on the form, waving; it flips when a message goes out (or when clicked) */}
            <div className="absolute bottom-full right-6 z-10 sm:right-10">
              <div ref={mascotRef} onClick={flipMascot} data-cursor={t.hero.mascotCursor} className="cursor-pointer">
                <MascotFigure pose="wave" height={84} className="text-neutral-500" />
              </div>
            </div>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-neutral-800 bg-[#121212]/85 p-6 backdrop-blur-md sm:p-8"
            >
              <h3 className="font-display text-xl font-medium tracking-tight text-white">
                {t.contact.formTitle}
              </h3>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-neutral-300">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.contact.namePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-neutral-800 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-neutral-500 focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {t.contact.errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-neutral-300">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-neutral-800 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-neutral-500 focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {t.contact.errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-neutral-300">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={t.contact.messagePlaceholder}
                    className="mt-1.5 w-full resize-none rounded-xl border border-neutral-800 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-neutral-500 focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {t.contact.errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <MagneticButton
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#171717] whitespace-nowrap transition-colors hover:bg-neutral-200 disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {status === 'sending' ? (
                      <>
                        <span>{t.contact.sending}</span>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>{t.contact.submit}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </MagneticButton>

                  <p role="status" aria-live="polite" className="text-xs font-medium">
                    {status === 'sent' && <span className="text-emerald-400">{t.contact.sent}</span>}
                    {status === 'mailto' && <span className="text-emerald-400">{t.contact.submitted}</span>}
                    {status === 'error' && <span className="text-rose-400">{t.contact.sendFailed(profile.email)}</span>}
                  </p>
                </div>
              </div>
            </form>
          </div>
        </ScrollReveal>

        {/* Three columns so the portal stays dead center whatever the side widths */}
        <div className="mt-20 flex flex-col items-center gap-6 border-t border-neutral-900 py-8 text-xs text-neutral-500 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
          <span className="sm:justify-self-start">© 2026 {profile.name}</span>

          <SocialPortal
            label={t.contact.socialLabel}
            githubUrl={profile.githubUrl}
            linkedinUrl={profile.linkedinUrl}
            telegramUrl={profile.telegramUrl}
            email={profile.email}
            emailLabel={t.contact.email}
          />

          <div className="sm:justify-self-end">
            <BackToTopHero label={t.contact.backToTop} />
          </div>
        </div>
      </div>
    </footer>
  );
}
