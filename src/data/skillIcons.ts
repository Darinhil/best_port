import {
  siCss,
  siFigma,
  siGithub,
  siHtml5,
  siJavascript,
  siJira,
  siLaravel,
  siMysql,
  siNodedotjs,
  siPhp,
  siPostman,
  siReact,
  siRedis,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from 'simple-icons';

// Keyed by SkillItem.id in ./portfolio
export const SKILL_ICONS: Record<string, SimpleIcon> = {
  html5: siHtml5,
  css3: siCss,
  javascript: siJavascript,
  typescript: siTypescript,
  vuejs: siVuedotjs,
  reactjs: siReact,
  tailwindcss: siTailwindcss,
  php: siPhp,
  laravel: siLaravel,
  nodejs: siNodedotjs,
  mysql: siMysql,
  redis: siRedis,
  git: siGithub,
  postman: siPostman,
  jira: siJira,
  figma: siFigma,
};

/** Brand color for hover/active icons; near-black brands (GitHub) use the theme ink so they show in dark mode. */
export function brandColor(icon: SimpleIcon): string {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(icon.hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.15 ? 'var(--color-ink)' : `#${icon.hex}`;
}
