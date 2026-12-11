import footerHammer from '../assets/images/footer_hammer.png';

interface LightningBoltProps {
  className: string;
  delay: string;
  flip?: boolean;
}

/** Small jagged bolt: rare idle crackle, fast flicker while the hammer is hovered. */
function LightningBolt({ className, delay, flip = false }: LightningBoltProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 22"
      style={{ animationDelay: delay }}
      className={`pointer-events-none absolute h-[22px] w-[10px] animate-lightning-idle opacity-0 drop-shadow-[0_0_4px_rgba(125,211,252,0.95)] group-hover:animate-lightning motion-reduce:animate-none ${
        flip ? '-scale-x-100' : ''
      } ${className}`}
    >
      <path d="M7 0 L2 10 L5.5 10 L1 22 L9 8 L5.5 8 L9.5 0 Z" fill="#E0F2FE" />
    </svg>
  );
}

/** Decorative hammer at the footer's left: hover makes it rumble with lightning, but it won't lift. */
export function FooterHammer() {
  return (
    <span aria-hidden="true" className="group relative inline-flex h-24 shrink-0 items-end">
      {/* Electric glow behind the head, only while hovered */}
      <span className="absolute bottom-1 left-1/2 h-10 w-16 -translate-x-1/2 rounded-full bg-sky-400/40 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />
      <img
        src={footerHammer}
        loading="lazy"
        decoding="async"
        alt=""
        draggable={false}
        className="relative block h-24 w-auto origin-bottom select-none transition-[filter] duration-300 group-hover:animate-hammer-rumble group-hover:drop-shadow-[0_0_8px_rgba(125,211,252,0.7)] motion-reduce:animate-none"
      />
      {/* Bolts crackle off either side of the hammer head */}
      <LightningBolt className="-left-2 bottom-[14%]" delay="0s" />
      <LightningBolt className="-right-2 bottom-[20%]" delay="0.35s" flip />
    </span>
  );
}
