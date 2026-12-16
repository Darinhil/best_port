import {
  Bot,
  Braces,
  Cloud,
  Code,
  Globe,
  ImageIcon,
  Package,
  Palette,
  Shapes,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import {
  siApache,
  siBootstrap,
  siCss,
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siGithubcopilot,
  siGitlab,
  siHtml5,
  siJavascript,
  siJira,
  siLaravel,
  siLinux,
  siMysql,
  siNginx,
  siNodedotjs,
  siNotion,
  siNpm,
  siPhp,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siRedis,
  siSqlite,
  siTailwindcss,
  siTrello,
  siTypescript,
  siUbuntu,
  siVite,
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
  bootstrap: siBootstrap,
  vite: siVite,
  php: siPhp,
  laravel: siLaravel,
  nodejs: siNodedotjs,
  express: siExpress,
  python: siPython,
  mysql: siMysql,
  postgresql: siPostgresql,
  sqlite: siSqlite,
  redis: siRedis,
  git: siGit,
  github: siGithub,
  gitlab: siGitlab,
  postman: siPostman,
  npm: siNpm,
  docker: siDocker,
  linux: siLinux,
  ubuntu: siUbuntu,
  nginx: siNginx,
  apache: siApache,
  figma: siFigma,
  jira: siJira,
  trello: siTrello,
  notion: siNotion,
  copilot: siGithubcopilot,
};

// Tools with no usable brand logo (several were removed from simple-icons at the brand
// owner's request) get a generic icon in the brand's color
export const SKILL_FALLBACK_ICONS: Record<string, { icon: LucideIcon; color: string }> = {
  'rest-api': { icon: Braces, color: '#6366F1' },
  vscode: { icon: Code, color: '#007ACC' },
  // Composer's real logo is a 39 KB illustration that is unreadable at chip size
  composer: { icon: Package, color: '#885630' },
  'aws-ec2': { icon: Cloud, color: '#FF9900' },
  ssl: { icon: ShieldCheck, color: '#16A34A' },
  dns: { icon: Globe, color: '#2563EB' },
  canva: { icon: Palette, color: '#00C4CC' },
  photoshop: { icon: ImageIcon, color: '#31A8FF' },
  figjam: { icon: Shapes, color: '#A259FF' },
  chatgpt: { icon: Bot, color: '#10A37F' },
};

/** Brand color for hover/active icons; near-black brands (GitHub) use the theme ink so they show in dark mode. */
export function brandColor(icon: SimpleIcon): string {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(icon.hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.15 ? 'var(--color-ink)' : `#${icon.hex}`;
}
