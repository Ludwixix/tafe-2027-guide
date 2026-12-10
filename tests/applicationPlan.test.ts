import { describe, expect, it } from 'vitest';
import { PHASES, PLAN_TASKS } from '../src/data/applicationPlan';

describe('application plan (public)', () => {
  it('has unique ids and valid phases/statuses', () => {
    const ids = PLAN_TASKS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    const phaseIds = new Set(PHASES.map((p) => p.id));
    for (const t of PLAN_TASKS) {
      expect(phaseIds.has(t.phase)).toBe(true);
      expect(['done', 'in-progress', 'todo', 'blocked']).toContain(t.status);
      expect(t.detail.length).toBeGreaterThan(10);
    }
    for (const p of PHASES) {
      expect(PLAN_TASKS.some((t) => t.phase === p.id)).toBe(true);
    }
    expect(PLAN_TASKS.find((t) => t.id === 'apply-rmit')).toBeTruthy();
  });

  it('contains no personal identifiers', () => {
    const blob = JSON.stringify({ PHASES, PLAN_TASKS }).toLowerCase();
    for (const token of ['t63375', 't46679', 'hawkmoon', 'laura@', 'sam.ludwig', 'usi_vet_transcript']) {
      expect(blob).not.toContain(token);
    }
  });
});
