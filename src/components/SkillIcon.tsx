import type { CSSProperties } from 'react';
import { SKILL_FALLBACK_ICONS, SKILL_ICONS, brandColor } from '../data/skillIcons';

interface SkillIconProps {
  skillId: string;
  isActive: boolean;
  className: string;
}

// Neutral at rest, official brand color on hover or when active
export function SkillIcon({ skillId, isActive, className }: SkillIconProps) {
  const icon = SKILL_ICONS[skillId];
  const colorClass = isActive ? 'text-[var(--brand)]' : 'text-neutral-500 group-hover:text-[var(--brand)]';

  if (!icon) {
    const fallback = SKILL_FALLBACK_ICONS[skillId];
    if (!fallback) return null;
    const FallbackIcon = fallback.icon;
    return (
      <FallbackIcon
        className={`${className} shrink-0 transition-colors duration-200 ${colorClass}`}
        style={{ '--brand': fallback.color } as CSSProperties}
        strokeWidth={2.2}
        aria-hidden="true"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} shrink-0 fill-current transition-colors duration-200 ${colorClass}`}
      style={{ '--brand': brandColor(icon) } as CSSProperties}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}
