import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Linkedin, Mail } from 'lucide-react';
import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'motion/react';
import { siGithub, siTelegram, type SimpleIcon } from 'simple-icons';

const CANVAS_SIZE = 220;
const PORTAL_RADIUS = 68;
const MAX_SPARKS = 420;
// Sparks per frame at rest; hovering and clicking multiply this
const BASE_SPAWN_RATE = 6;

interface Spark {
  angle: number;
  radius: number;
  spin: number;
  drift: number;
  life: number;
  maxLife: number;
  hue: number;
}

function createSpark(ringRadius: number, spinBoost: number): Spark {
  const maxLife = 22 + Math.random() * 30;
  return {
    angle: Math.random() * Math.PI * 2,
    radius: ringRadius + (Math.random() - 0.5) * 6,
    // Every spark streams the same way round, like a spinning portal edge
    spin: (0.035 + Math.random() * 0.04) * spinBoost,
    // Most fling outward; a few curl inward over the rim
    drift: Math.random() < 0.85 ? 0.25 + Math.random() * 1.1 : -(0.2 + Math.random() * 0.4),
    life: maxLife,
    maxLife,
    hue: 30 + Math.random() * 16,
  };
}

interface PortalCanvasProps {
  openProgress: () => number;
  intensity: React.MutableRefObject<number>;
  burst: React.MutableRefObject<number>;
  animated: boolean;
}

/** Draws the glowing ring and its streaming sparks; runs only while on screen. */
function PortalCanvas({ openProgress, intensity, burst, animated }: PortalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isVisible = useInView(canvasRef);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = CANVAS_SIZE * dpr;
    canvas.height = CANVAS_SIZE * dpr;
    ctx.scale(dpr, dpr);
    const center = CANVAS_SIZE / 2;

    const sparks: Spark[] = [];
    let currentIntensity = intensity.current;
    let frameId = 0;
    let lastTime = performance.now();

    const drawRing = (radius: number, glow: number) => {
      if (radius < 1) return;
      // Soft outer halo, then the hot bright rim. The inner edge is clamped at 0: while the
      // portal opens from a point, radius - 14 goes negative and canvas throws, killing the loop.
      const halo = ctx.createRadialGradient(center, center, Math.max(0, radius - 14), center, center, radius + 22);
      halo.addColorStop(0, 'rgba(255,150,40,0)');
      halo.addColorStop(0.4, `rgba(255,160,50,${0.35 * glow})`);
      halo.addColorStop(1, 'rgba(255,120,20,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(center, center, radius + 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = 3;
      ctx.strokeStyle = `rgba(255,236,190,${0.9 * glow})`;
      ctx.shadowColor = 'rgba(255,170,60,0.95)';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(center, center, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    if (!animated) {
      ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      drawRing(PORTAL_RADIUS, 1);
      return;
    }
    if (!isVisible) return;

    const frame = (now: number) => {
      // Normalise to 60fps steps so the speed is the same on any refresh rate
      const step = Math.min((now - lastTime) / 16.67, 3);
      lastTime = now;
      currentIntensity += (intensity.current - currentIntensity) * 0.08 * step;

      const open = openProgress();
      const ringRadius = PORTAL_RADIUS * open;

      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      ctx.globalCompositeOperation = 'lighter';
      drawRing(ringRadius, 0.6 + 0.4 * Math.min(currentIntensity, 1.6));

      if (open > 0.02) {
        // Extra sparks while the portal is still opening, plus any click burst
        const opening = open < 1 ? 3 : 1;
        let toSpawn = BASE_SPAWN_RATE * currentIntensity * opening * step + burst.current;
        burst.current = 0;
        while (toSpawn > 0 && sparks.length < MAX_SPARKS) {
          if (toSpawn < 1 && Math.random() > toSpawn) break;
          sparks.push(createSpark(ringRadius, Math.max(1, currentIntensity * 0.8)));
          toSpawn -= 1;
        }
      }

      ctx.lineCap = 'round';
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const spark = sparks[i];
        spark.angle += spark.spin * step;
        spark.radius += spark.drift * step;
        spark.spin *= Math.pow(0.985, step);
        spark.life -= step;
        if (spark.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        // Each spark is a short streak trailing behind its direction of travel
        const tailAngle = spark.angle - spark.spin * 4;
        const tailRadius = spark.radius - spark.drift * 4;
        const fade = spark.life / spark.maxLife;
        ctx.strokeStyle = `hsla(${spark.hue}, 100%, ${55 + fade * 25}%, ${fade})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(center + Math.cos(tailAngle) * tailRadius, center + Math.sin(tailAngle) * tailRadius);
        ctx.lineTo(center + Math.cos(spark.angle) * spark.radius, center + Math.sin(spark.angle) * spark.radius);
        ctx.stroke();
      }

      frameId = requestAnimationFrame(frame);
    };

    frameId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(frameId);
  }, [animated, isVisible, openProgress, intensity, burst]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ width: CANVAS_SIZE, height: CANVAS_SIZE }}
      className="pointer-events-none absolute inset-0"
    />
  );
}

function BrandIcon({ icon }: { icon: SimpleIcon }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[15px] w-[15px] fill-current">
      <path d={icon.path} />
    </svg>
  );
}

interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface SocialPortalProps {
  label: string;
  githubUrl: string;
  linkedinUrl: string;
  telegramUrl: string;
  email: string;
  emailLabel: string;
}

/** Spark portal in the footer; the social links wait inside and "teleport" away when clicked. */
export function SocialPortal({
  label,
  githubUrl,
  linkedinUrl,
  telegramUrl,
  email,
  emailLabel,
}: SocialPortalProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const hasScrolledIntoView = useInView(containerRef, { once: true, amount: 0.6 });

  const openProgress = useMotionValue(shouldReduceMotion ? 1 : 0);
  const getOpenProgress = useRef(() => openProgress.get()).current;
  const intensity = useRef(1);
  const burst = useRef(0);
  const [isOpen, setIsOpen] = useState(Boolean(shouldReduceMotion));
  const [teleportingId, setTeleportingId] = useState<string | null>(null);

  useEffect(() => {
    if (shouldReduceMotion || !hasScrolledIntoView) return;
    // Open from a single point, like a ring being spun into existence
    const controls = animate(openProgress, 1, {
      duration: 1.1,
      ease: [0.22, 1.2, 0.36, 1],
      onComplete: () => setIsOpen(true),
    });
    const revealIcons = window.setTimeout(() => setIsOpen(true), 650);
    return () => {
      controls.stop();
      window.clearTimeout(revealIcons);
    };
  }, [hasScrolledIntoView, shouldReduceMotion, openProgress]);

  const links: SocialLink[] = [
    { id: 'linkedin', label: 'LinkedIn', href: linkedinUrl, icon: <Linkedin className="h-[15px] w-[15px]" aria-hidden="true" /> },
    { id: 'telegram', label: 'Telegram', href: telegramUrl, icon: <BrandIcon icon={siTelegram} /> },
    { id: 'github', label: 'GitHub', href: githubUrl, icon: <BrandIcon icon={siGithub} /> },
    { id: 'email', label: emailLabel, href: email ? `mailto:${email}` : '', icon: <Mail className="h-[15px] w-[15px]" aria-hidden="true" /> },
  ].filter((link) => link.href);

  const teleport = (id: string) => {
    if (shouldReduceMotion) return;
    burst.current += 90;
    setTeleportingId(id);
    window.setTimeout(() => setTeleportingId(null), 900);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => (intensity.current = 2.4)}
      onMouseLeave={() => (intensity.current = 1)}
      style={{ width: CANVAS_SIZE, height: CANVAS_SIZE } as CSSProperties}
      className="relative shrink-0"
    >
      {/* Through the portal: a dim, warm glimpse of somewhere else */}
      <motion.div
        aria-hidden="true"
        style={{ scale: openProgress }}
        className="absolute left-1/2 top-1/2 h-[136px] w-[136px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#2a1406_0%,#140904_55%,#080808_100%)] shadow-[inset_0_0_24px_rgba(255,150,40,0.35)]"
      />

      <PortalCanvas
        openProgress={getOpenProgress}
        intensity={intensity}
        burst={burst}
        animated={!shouldReduceMotion}
      />

      {/* A row only fits three inside the ring; four sit in a 2×2 grid instead */}
      <ul
        aria-label={label}
        className={`absolute inset-0 ${
          links.length > 3
            ? 'grid grid-cols-[repeat(2,34px)] place-content-center gap-2'
            : 'flex items-center justify-center gap-2.5'
        }`}
      >
        {links.map((link, index) => {
          const isTeleporting = teleportingId === link.id;
          return (
            <motion.li
              key={link.id}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.2, rotate: -90 }}
              animate={
                isTeleporting
                  ? { opacity: [1, 1, 0, 0, 1], scale: [1, 1.2, 0, 0, 1], rotate: [0, -30, 540, 540, 0] }
                  : isOpen
                    ? { opacity: 1, scale: 1, rotate: 0 }
                    : { opacity: 0, scale: 0.2, rotate: -90 }
              }
              transition={
                isTeleporting
                  ? { duration: 0.9, times: [0, 0.15, 0.5, 0.7, 1], ease: 'easeInOut' }
                  : { delay: isOpen ? index * 0.1 : 0, type: 'spring', stiffness: 320, damping: 18 }
              }
            >
              <a
                href={link.href}
                // mailto: opens the email app in place; a new tab would just be left blank
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={link.label}
                title={link.label}
                onClick={() => teleport(link.id)}
                className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-orange-300/35 bg-black/50 text-orange-100 shadow-[0_0_10px_rgba(255,150,40,0.25)] backdrop-blur-sm transition-all duration-200 hover:scale-115 hover:border-orange-200 hover:bg-orange-400/25 hover:text-white hover:shadow-[0_0_18px_rgba(255,170,60,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-200"
              >
                {link.icon}
              </a>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
