import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import { validateContactForm, type ContactFormInput } from '../utils/portfolioLogic';
import { MagneticButton } from './MagneticButton';
import { EDITORIAL_EASE, ScrollReveal } from './Reveal';

const CYCLING_VERBS = ['build', 'create', 'engineer'];

export function ContactFooterSection() {
  const shouldReduceMotion = useReducedMotion();
  const [verbIndex, setVerbIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setVerbIndex((prev) => (prev + 1) % CYCLING_VERBS.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-[#080808] pt-28 text-[#FAFAFA] md:pt-32"
    >
      <div className="mx-auto max-w-[1060px] px-6 sm:px-10">
        <ScrollReveal className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-neutral-400">
              {PROFILE.availability} · {PROFILE.location}
            </p>

            <h2
              className="mt-5 font-display text-[clamp(2.5rem,5.2vw,4.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-neutral-400"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s{' '}
              <span className="relative inline-flex overflow-hidden pb-[0.12em] -mb-[0.12em] align-baseline">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={CYCLING_VERBS[verbIndex]}
                    initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                    className="inline-block text-white"
                  >
                    {CYCLING_VERBS[verbIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>{' '}
              something incredible together.
            </h2>

            <div className="mt-10 space-y-7 border-t border-neutral-800 pt-8">
              <div>
                <p className="text-xs text-neutral-500">Email</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-white transition-colors hover:text-neutral-300"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs text-neutral-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#12B33F]" aria-hidden="true" />
                        <span>Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-neutral-500">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                    className="mt-1.5 inline-block text-sm font-medium text-white transition-colors hover:text-neutral-300"
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">Location</p>
                  <p className="mt-1.5 text-sm font-medium text-white">{PROFILE.location}</p>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-xs text-neutral-500">Links</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-5 text-sm font-medium">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link inline-flex items-center gap-1 text-white"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link inline-flex items-center gap-1 text-white"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.portfolioUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link inline-flex items-center gap-1 text-white"
                    >
                      <span>Portfolio</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-neutral-800 bg-[#121212] p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-medium tracking-tight text-white">
                Send a message
              </h3>
              <p className="mt-1 text-xs text-neutral-400">
                Share a project brief, team opportunity, or question.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-neutral-300">
                    Your name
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
                    placeholder="Sokha Chen"
                    className="mt-1.5 w-full rounded-xl border border-neutral-800 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-neutral-500 focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-neutral-300">
                    Email address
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
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-neutral-300">
                    Project or inquiry details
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
                    placeholder="Tell me about what you're building..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-neutral-800 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-neutral-500 focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <MagneticButton
                    type="submit"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#171717] whitespace-nowrap transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Send inquiry</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>

                  {submitted && (
                    <p
                      role="status"
                      className="text-xs font-medium text-emerald-400"
                    >
                      Thank you — your message has been prepared for Tha Darinhil.
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </ScrollReveal>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-neutral-900 py-8 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <span>© 2026 {PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-neutral-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div aria-hidden="true" className="overflow-hidden border-t border-neutral-900/60 pt-4">
        <p className="select-none text-center font-display text-[17vw] font-semibold leading-[0.82] tracking-[-0.04em] text-neutral-900">
          DARINHIL
        </p>
      </div>
    </footer>
  );
}
