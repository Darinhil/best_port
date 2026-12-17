import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Linkedin, Mail } from 'lucide-react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { siGithub, siTelegram, type SimpleIcon } from 'simple-icons';
import pncLogo from '../assets/images/pnc_logo.png';
import { PROJECTS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { usePortfolio } from '../i18n/usePortfolio';
import { EDITORIAL_EASE, StaggerGroup, STAGGER_ITEM_VARIANTS } from './Reveal';

// Esports-profile accent: the tag, the "View profile" tab, and the year badges
const CARD_BLUE = '#2D6DA3';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Trophy order, oldest first, keyed by id from the English dates ("Oct 2025"), since the
// Khmer data names its months in Khmer and can't be parsed the same way
const CHRONOLOGICAL_ORDER = new Map(
  PROJECTS.map((project) => {
    const [month, year] = project.year.split(' ');
    return [project.id, Number(year) * 12 + MONTHS.indexOf(month)];
  })
);

// Projects that earn a marker on their trophy tile
const TROPHY_MARKS: Record<string, string> = {
  'mr-fixer': 'VC1',
  'student-leave-management': 'VC2',
  'expense-tracker': 'LEAD',
  'event-registration-system': 'LEAD',
};

const ROW_VARIANTS = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EDITORIAL_EASE } },
};

/** Counts up from 0 the first time the number scrolls into view. */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.8 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !isInView || shouldReduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => {
        el.textContent = String(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [isInView, value, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {shouldReduceMotion ? value : 0}
    </span>
  );
}

/** Simplified Cambodian flag: blue, red, blue with a white Angkor Wat silhouette. */
function CambodiaFlag({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" className={className}>
      <rect width="30" height="20" fill="#032EA1" />
      <rect y="5" width="30" height="10" fill="#E00025" />
      <g fill="#FFFFFF">
        <rect x="8.6" y="12.6" width="12.8" height="1.1" />
        <rect x="9.8" y="10.9" width="10.4" height="1.7" />
        <polygon points="15,5.9 16.3,10.9 13.7,10.9" />
        <polygon points="11.6,7.9 12.6,10.9 10.6,10.9" />
        <polygon points="18.4,7.9 19.4,10.9 17.4,10.9" />
      </g>
    </svg>
  );
}

function BrandIcon({ icon }: { icon: SimpleIcon }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current">
      <path d={icon.path} />
    </svg>
  );
}

interface InfoRowProps {
  label: string;
  children: ReactNode;
}

function InfoRow({ label, children }: InfoRowProps) {
  return (
    // Phones: label above value, both left-aligned, so long values wrap cleanly.
    // Wider screens: label left, value right on one line.
    <motion.div
      variants={ROW_VARIANTS}
      className="flex flex-col items-start gap-1 border-b border-line py-3.5 last:border-b-0 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:gap-y-2"
    >
      <dt className="font-display text-[15px] font-semibold text-ink sm:text-base">{label}</dt>
      <dd className="text-left text-[15px] text-body sm:text-right sm:text-base">{children}</dd>
    </motion.div>
  );
}

export interface ProfilePhoto {
  src: string;
  alt: string;
  // Tailwind object-position class that keeps my face in frame
  position: string;
}

interface ProfileCardProps {
  // Gets the photo showing on the cube, so the profile opens on the same one
  onOpenProfile: (photo: ProfilePhoto) => void;
  photoButtonRef: RefObject<HTMLButtonElement | null>;
}

/** About-me card styled like an esports player profile: photo panel, info rows, trophy strip. */
export function ProfileCard({ onOpenProfile, photoButtonRef }: ProfileCardProps) {
  const { t } = useLanguage();
  const { profile, projects, journey } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();

  // Each photo framed so my face stays in view. The suit portrait leads, since it's the first one recruiters see
  const photos: ProfilePhoto[] = [
    { src: profile.heroImage4, alt: profile.heroImage4Alt, position: 'object-center' },
    { src: profile.heroImage, alt: profile.heroImageAlt, position: 'object-[50%_68%]' },
    { src: profile.heroImage2, alt: profile.heroImage2Alt, position: 'object-[50%_35%]' },
    { src: profile.heroImage3, alt: profile.heroImage3Alt, position: 'object-center' },
  ];
  // The photos are the sides of a cube that turns to show each one. `turn` only ever counts up or
  // down, so the cube keeps spinning the same way instead of rewinding from the last photo to the first
  const [turn, setTurn] = useState(0);
  const [dragDegrees, setDragDegrees] = useState<number | null>(null);
  const [hovering, setHovering] = useState(false);
  const dragStart = useRef<{ x: number; width: number } | null>(null);
  const pullBackRef = useRef<HTMLDivElement>(null);
  const previousTurn = useRef(turn);
  const photoIndex = ((turn % photos.length) + photos.length) % photos.length;
  const faceAngle = 360 / photos.length;
  // How far each side sits from the cube's centre, as a share of the panel width (half the width for 4 sides)
  const faceDepth = `${(50 / Math.tan(Math.PI / photos.length)).toFixed(3)}cqw`;
  const cubeRotation = -turn * faceAngle + (dragDegrees ?? 0);
  // The active dot's fill (see .animate-photo-progress) is the auto-turn timer, so it waits while
  // someone looks at a photo or drags the cube, then carries on from where it stopped
  const progressPaused = hovering || dragDegrees !== null;

  // Pull the cube back mid-turn so its edges show against the dark stage, then settle it to full size
  useEffect(() => {
    if (previousTurn.current === turn) return;
    previousTurn.current = turn;
    if (shouldReduceMotion || !pullBackRef.current) return;
    animate(pullBackRef.current, { scale: [1, 0.8, 1] }, { duration: 1, ease: 'easeInOut' });
  }, [turn, shouldReduceMotion]);

  const showPhoto = (index: number) => {
    // Shortest way round the cube to the chosen side
    let delta = index - photoIndex;
    if (delta > photos.length / 2) delta -= photos.length;
    if (delta < -photos.length / 2) delta += photos.length;
    setTurn((value) => value + delta);
  };

  const onCubePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    dragStart.current = { x: e.clientX, width: e.currentTarget.clientWidth };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onCubePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    if (!start) return;
    // A full panel-width drag turns the cube one side
    setDragDegrees(((e.clientX - start.x) / start.width) * faceAngle);
  };
  const onCubePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    if (!start) return;
    dragStart.current = null;
    setDragDegrees(null);
    const dx = e.clientX - start.x;
    // Barely moved: a tap, which opens the profile (keyboard users have the View profile button)
    if (Math.abs(dx) < 8) {
      onOpenProfile(photos[photoIndex]);
      return;
    }
    // Past a quarter of a side, snap on to the next photo; otherwise spring back
    if (dx < -start.width / 4) setTurn((value) => value + 1);
    else if (dx > start.width / 4) setTurn((value) => value - 1);
  };
  const onCubePointerCancel = () => {
    dragStart.current = null;
    setDragDegrees(null);
  };

  const currentStage = journey.find((stage) => stage.status === 'current');
  const trophies = [...projects].sort(
    (a, b) => (CHRONOLOGICAL_ORDER.get(a.id) ?? 0) - (CHRONOLOGICAL_ORDER.get(b.id) ?? 0)
  );
  // Achievement counts come from the data so they stay true as projects are added
  const achievements = [
    {
      count: journey.filter((stage) => stage.id.startsWith('vc')).length,
      label: t.about.card.virtualCompany,
      className: 'bg-[#E0A800] text-white',
    },
    {
      // By role, not category: a project led as Full Stack still counts. English roles, so Khmer counts the same
      count: PROJECTS.filter((project) => project.role.includes('Team Lead')).length,
      label: t.about.card.teamLead,
      className: 'bg-[#2D6DA3] text-white',
    },
    {
      count: projects.filter((project) => project.liveUrl).length,
      label: t.about.card.liveDemo,
      className: 'bg-[#12B33F] text-white',
    },
  ].filter((achievement) => achievement.count > 0);

  // Quiet outlines at rest, so they don't compete with the photo and badges; each fills with its brand color on hover
  const socials = [
    { id: 'github', label: 'GitHub', href: profile.githubUrl, className: 'hover:bg-[#171717] hover:text-white dark:hover:bg-white dark:hover:text-[#171717]', icon: <BrandIcon icon={siGithub} /> },
    { id: 'linkedin', label: 'LinkedIn', href: profile.linkedinUrl, className: 'hover:bg-[#0A66C2] hover:text-white', icon: <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" /> },
    { id: 'telegram', label: 'Telegram', href: profile.telegramUrl, className: 'hover:bg-[#229ED9] hover:text-white', icon: <BrandIcon icon={siTelegram} /> },
    { id: 'email', label: t.contact.email, href: `mailto:${profile.email}`, className: 'hover:bg-[#EA580C] hover:text-white', icon: <Mail className="h-[18px] w-[18px]" aria-hidden="true" /> },
  ].filter((social) => social.href);

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
      // Sharp corners, so the photo in the corner of the card is square-edged too
      className="overflow-hidden border border-line bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,400px)_1fr]">
        {/* Photo panel: the cutout portrait stands on a dark stage, like a player card */}
        {/* @container lets the cube size its depth from the panel width (cqw) */}
        <div
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          className="@container relative h-[360px] overflow-hidden bg-[radial-gradient(circle_at_50%_30%,#3B4656_0%,#1F2731_55%,#141A21_100%)] md:h-auto md:min-h-[420px]"
        >
          <span
            style={{ backgroundColor: CARD_BLUE }}
            className="absolute left-0 top-0 z-20 px-3.5 py-1.5 text-sm font-semibold text-white"
          >
            {t.about.card.tag}
          </span>

          <div className="absolute left-4 top-14 z-20 flex flex-col items-center gap-3">
            <CambodiaFlag className="h-[22px] w-[33px] rounded-[3px] shadow-[0_2px_6px_rgba(0,0,0,0.4)]" />
            <span
              title={profile.educationSchool}
              className="block h-9 w-9 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.4)] ring-2 ring-white/25"
            >
              <img src={pncLogo} alt="" loading="lazy" decoding="async" className="h-full w-full rounded-full" />
            </span>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { scale: 1.08, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, delay: 0.2, ease: EDITORIAL_EASE }}
            className="absolute inset-0"
          >
            <div ref={pullBackRef} className="absolute inset-0">
              {/* Dragging pulls the cube back too, as far as the drag has turned it */}
              <div
                style={{
                  transform: `scale(${1 - Math.min(Math.abs(dragDegrees ?? 0) / faceAngle, 1) * 0.2})`,
                  transition: dragDegrees !== null ? 'none' : 'transform 0.4s ease-out',
                }}
                className="absolute inset-0 [perspective:900px]"
              >
                {/* Drag or swipe sideways to turn the cube; vertical swipes still scroll the page */}
                <div
                  onPointerDown={onCubePointerDown}
                  onPointerMove={onCubePointerMove}
                  onPointerUp={onCubePointerUp}
                  onPointerCancel={onCubePointerCancel}
                  onContextMenu={(e) => e.preventDefault()}
                  style={{
                    // Pushed back by its depth so the front side sits flat in the panel at full size
                    transform: `translateZ(-${faceDepth}) rotateY(${cubeRotation}deg)`,
                    transition: dragDegrees !== null || shouldReduceMotion ? 'none' : 'transform 1s cubic-bezier(0.65, 0, 0.35, 1)',
                  }}
                  className="absolute inset-0 cursor-grab touch-pan-y select-none [transform-style:preserve-3d] active:cursor-grabbing"
                >
                  {photos.map((photo, index) => {
                    // Sides turned away from the front are shaded, so the cube reads as solid
                    const offFront = Math.abs(((((index * faceAngle + cubeRotation) % 360) + 540) % 360) - 180);
                    return (
                      <div
                        key={photo.src}
                        style={{ transform: `rotateY(${index * faceAngle}deg) translateZ(${faceDepth})` }}
                        className="absolute inset-0 overflow-hidden [backface-visibility:hidden]"
                      >
                        <img
                          src={photo.src}
                          loading="lazy"
                          decoding="async"
                          alt={index === photoIndex ? photo.alt : ''}
                          aria-hidden={index !== photoIndex}
                          referrerPolicy="no-referrer"
                          // Block right-click "Save image", drag-out and the mobile long-press menu
                          draggable={false}
                          className={`pointer-events-none h-full w-full object-cover ${photo.position} [-webkit-touch-callout:none]`}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            opacity: Math.min(offFront / faceAngle, 1) * 0.55,
                            transition: dragDegrees !== null ? 'none' : 'opacity 1s cubic-bezier(0.65, 0, 0.35, 1)',
                          }}
                          className="pointer-events-none absolute inset-0 bg-black"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="absolute bottom-2.5 right-3 z-20 flex items-center">
            {photos.map((photo, index) => {
              const active = index === photoIndex;
              return (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => showPhoto(index)}
                  aria-label={t.about.card.showPhoto(index + 1, photos.length)}
                  aria-pressed={active}
                  className="group p-1.5 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span
                    className={`block h-2 overflow-hidden rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.5)] transition-all duration-300 ${
                      active
                        ? `w-7 ${shouldReduceMotion ? 'bg-white' : 'bg-white/40'}`
                        : 'w-2 bg-white/55 group-hover:bg-white/80'
                    }`}
                  >
                    {active && !shouldReduceMotion && (
                      <span
                        // Keyed by turn so the fill starts over for each photo; when it ends, the cube turns on
                        key={turn}
                        onAnimationEnd={() => setTurn((value) => value + 1)}
                        style={{ animationPlayState: progressPaused ? 'paused' : 'running' }}
                        className="animate-photo-progress block h-full w-full bg-white"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            ref={photoButtonRef}
            type="button"
            onClick={() => onOpenProfile(photos[photoIndex])}
            aria-haspopup="dialog"
            aria-label={t.about.viewProfile(profile.name)}
            style={{ backgroundColor: CARD_BLUE }}
            className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2 px-5 py-2 text-[15px] font-medium text-white transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            {t.about.card.viewProfile}
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15, ease: EDITORIAL_EASE }}
                className="font-display text-[clamp(2.4rem,4.4vw,3.4rem)] font-bold leading-none tracking-[-0.02em] text-ink"
              >
                {profile.brand}
              </motion.p>
              <p className="mt-2 text-lg text-muted">{profile.name}</p>
            </div>

            <StaggerGroup stagger={0.06} delay={0.25} className="flex gap-2">
              {socials.map((social) => (
                <motion.a
                  key={social.id}
                  variants={STAGGER_ITEM_VARIANTS}
                  href={social.href}
                  // mailto: opens the email app in place; a new tab would just be left blank
                  target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-[background-color,color,border-color,box-shadow] duration-200 hover:border-transparent hover:shadow-[0_8px_18px_rgba(0,0,0,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${social.className}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </StaggerGroup>
          </div>

          <StaggerGroup stagger={0.07} delay={0.2} className="mt-5">
            <dl>
              <InfoRow label={t.about.card.role}>{profile.role}</InfoRow>
              <InfoRow label={t.about.card.basedIn}>
                <span className="inline-flex items-center gap-2">
                  <CambodiaFlag className="h-3.5 w-[21px] rounded-[2px]" />
                  {profile.location}
                </span>
              </InfoRow>
              {currentStage && (
                <InfoRow label={t.about.card.currentStage}>
                  {/* Dot pinned to the first line so it stays beside the text when it wraps */}
                  <span className="inline-flex items-start gap-2">
                    <span className="relative mt-[0.55em] flex h-2 w-2 shrink-0">
                      <span className="absolute inset-0 animate-ping rounded-full bg-[#12B33F]/60 motion-reduce:animate-none" />
                      <span className="relative h-2 w-2 rounded-full bg-[#12B33F]" />
                    </span>
                    <span>
                      {currentStage.place
                        ? t.about.card.stageAt(currentStage.stage, currentStage.place)
                        : currentStage.stage}{' '}
                      <span className="text-muted">({currentStage.date})</span>
                    </span>
                  </span>
                </InfoRow>
              )}
              <InfoRow label={t.about.card.education}>
                <span className="block">{profile.educationSchool}</span>
                <span className="block text-sm text-muted">{profile.educationPeriod}</span>
              </InfoRow>
              <InfoRow label={t.about.card.projectsShipped}>
                <span className="font-display text-xl font-semibold text-ink">
                  <CountUp value={projects.length} />
                </span>
              </InfoRow>
              <InfoRow label={t.about.card.achievements}>
                <span className="flex flex-wrap justify-start gap-2 sm:justify-end">
                  {achievements.map((achievement) => (
                    <span
                      key={achievement.label}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-sm shadow-sm ${achievement.className}`}
                    >
                      <strong className="font-bold">
                        <CountUp value={achievement.count} />
                      </strong>{' '}
                      × {achievement.label}
                    </span>
                  ))}
                </span>
              </InfoRow>
            </dl>
          </StaggerGroup>
        </div>
      </div>

      {/* Trophy strip: every project as a tile, with its year and any special marker */}
      <div style={{ backgroundColor: CARD_BLUE }} className="h-1" />
      <StaggerGroup
        as="ul"
        stagger={0.05}
        delay={0.3}
        className="flex overflow-x-auto bg-subtle [scrollbar-width:thin]"
      >
        {trophies.map((project) => {
          const mark = TROPHY_MARKS[project.id];
          return (
            <motion.li
              key={project.id}
              variants={STAGGER_ITEM_VARIANTS}
              // Tiles stretch to fill the card; below their minimum width the strip scrolls instead
              className="group relative min-w-[104px] flex-1 border-r border-line last:border-r-0"
            >
              <button
                type="button"
                onClick={() => document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })}
                title={`${project.title} · ${project.year}`}
                aria-label={`${project.title}, ${project.year}`}
                className="relative flex h-[124px] w-full flex-col items-center justify-center gap-2 overflow-hidden px-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
              >
                <span className="h-[64px] w-[64px] shrink-0 overflow-hidden rounded-full shadow-[0_6px_14px_rgba(0,0,0,0.2)] ring-2 ring-surface transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                  <img src={project.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </span>
                {/* Project name under its thumbnail, so the strip reads without hovering */}
                <span className="block max-w-full truncate font-display text-[12px] font-medium text-body transition-colors group-hover:text-ink">
                  {project.title}
                </span>
                {/* Light sweep across the tile on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-[left] duration-700 group-hover:left-[150%]"
                />
                {mark && (
                  <span className="absolute right-1.5 top-1.5 rounded bg-[#E0A800] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                    {mark}
                  </span>
                )}
                <span
                  style={{ backgroundColor: CARD_BLUE }}
                  className="absolute left-1.5 top-1.5 rounded-full px-1.5 py-0.5 text-xs font-bold leading-none text-white ring-2 ring-subtle"
                >
                  '{project.year.slice(-2)}
                </span>
              </button>
            </motion.li>
          );
        })}
      </StaggerGroup>
    </motion.article>
  );
}
