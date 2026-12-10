import type { ProjectItem, ServiceItem } from '../data/portfolio';

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function formatIndex(index: number): string {
  const safe = Math.max(1, Math.floor(index));
  return safe < 10 ? `0${safe}` : `${safe}`;
}

export function getHighlightedSkillsForService(
  serviceId: string | null,
  services: ServiceItem[]
): Set<string> {
  if (!serviceId) {
    return new Set();
  }
  const found = services.find((service) => service.id === serviceId);
  return found ? new Set(found.relatedSkillIds) : new Set();
}

export function filterProjects(
  projects: ProjectItem[],
  category: string
): ProjectItem[] {
  if (!category || category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function computeNavCollapsed(params: {
  currentY: number;
  previousY: number;
  wasCollapsed: boolean;
  topThreshold?: number;
  jitterThreshold?: number;
}): boolean {
  const { currentY, previousY, wasCollapsed, topThreshold = 80, jitterThreshold = 4 } = params;
  if (currentY <= topThreshold) {
    return false;
  }
  const delta = currentY - previousY;
  if (delta > jitterThreshold) {
    return true;
  }
  if (delta < -jitterThreshold) {
    return false;
  }
  return wasCollapsed;
}
