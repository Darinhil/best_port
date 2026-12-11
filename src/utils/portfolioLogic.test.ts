import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SERVICES, SKILLS } from '../data/portfolio';
import {
  computeNavCollapsed,
  filterProjects,
  formatIndex,
  validateContactForm,
} from './portfolioLogic';

test('formatIndex pads single digits with leading zero', () => {
  assert.equal(formatIndex(1), '01');
  assert.equal(formatIndex(9), '09');
  assert.equal(formatIndex(10), '10');
});

test('every What I do card has tools, and every tool belongs to a card', () => {
  for (const service of SERVICES) {
    assert.ok(
      SKILLS.some((skill) => skill.category === service.category),
      `${service.id} has no tools in category ${service.category}`
    );
  }
  const cardCategories = new Set(SERVICES.map((service) => service.category));
  const orphans = SKILLS.filter((skill) => !cardCategories.has(skill.category));
  assert.deepEqual(orphans, []);
});

test('filterProjects filters by category and preserves all on All', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, PROJECTS.length);
  for (const category of ['Full Stack', 'Frontend', 'Team Lead']) {
    const filtered = filterProjects(PROJECTS, category);
    assert.ok(filtered.length > 0);
    assert.ok(filtered.every((p) => p.category === category));
    assert.equal(filtered.length, PROJECTS.filter((p) => p.category === category).length);
  }
});

test('validateContactForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const invalid = validateContactForm({ name: '', email: 'bad-email', message: 'hi' });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Sokha Chen',
    email: 'sokha@example.com',
    message: 'Interested in discussing a full-time web developer role this quarter.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('computeNavCollapsed collapses on scroll down and expands on scroll up', () => {
  assert.equal(
    computeNavCollapsed({ currentY: 40, previousY: 0, wasCollapsed: true }),
    false
  );
  assert.equal(
    computeNavCollapsed({ currentY: 400, previousY: 120, wasCollapsed: false }),
    true
  );
  assert.equal(
    computeNavCollapsed({ currentY: 360, previousY: 400, wasCollapsed: true }),
    false
  );
  assert.equal(
    computeNavCollapsed({ currentY: 398, previousY: 400, wasCollapsed: true }),
    true
  );
});
