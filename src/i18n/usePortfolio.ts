import { PROFILE, PROJECTS, SERVICES, SKILLS } from '../data/portfolio';
import { PROFILE_KM, PROJECTS_KM, SERVICES_KM } from '../data/portfolio.km';
import { useLanguage } from './LanguageContext';
import type { Language } from './translations';

const PORTFOLIO_BY_LANGUAGE = {
  en: { profile: PROFILE, skills: SKILLS, projects: PROJECTS, services: SERVICES },
  km: {
    profile: { ...PROFILE, ...PROFILE_KM },
    skills: SKILLS,
    projects: PROJECTS.map((item) => ({ ...item, ...PROJECTS_KM[item.id] })),
    services: SERVICES.map((item) => ({ ...item, ...SERVICES_KM[item.id] })),
  },
} satisfies Record<Language, unknown>;

/** Portfolio data in the active language; ids and categories stay the same across languages. */
export function usePortfolio() {
  const { lang } = useLanguage();
  return PORTFOLIO_BY_LANGUAGE[lang];
}
