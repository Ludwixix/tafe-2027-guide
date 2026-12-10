import { describe, expect, it } from 'vitest';
import { buildIcs } from '../src/lib/ics';
import {
  KEY_DATES,
  PRE_ENROLMENT_GATES,
  TIMELINE_MILESTONES,
} from '../src/data/planData';

/**
 * KEY_DATES drives the four countdown tiles on Mission Control; TIMELINE_MILESTONES
 * drives the roadmap and the exported .ics. They are separate lists, so a deadline
 * could live in one and be missing from the calendar — the 15/01/2027 gates cutoff
 * was, which is the date every other step depends on.
 */
describe('Cross-source deadline consistency', () => {
  const milestoneDates = new Set(TIMELINE_MILESTONES.map((m) => m.sortDate));

  it('carries every Mission Control key date into the timeline and the .ics export', () => {
    const ics = buildIcs(
      TIMELINE_MILESTONES.map((m) => ({
        uid: m.id,
        date: m.sortDate,
        summary: m.title,
        description: m.dateLabel,
      })),
    );
    for (const keyDate of KEY_DATES) {
      expect(milestoneDates.has(keyDate.iso), `${keyDate.label} (${keyDate.iso}) is not on the timeline`).toBe(true);
      expect(ics).toContain(`DTSTART;VALUE=DATE:${keyDate.iso.replace(/-/g, '')}`);
    }
  });

  it('keeps every gate deadline before the RMIT start date', () => {
    const rmitStart = KEY_DATES.find((d) => d.id === 'rmit-start');
    expect(rmitStart).toBeDefined();
    for (const gate of PRE_ENROLMENT_GATES) {
      expect(
        gate.deadlineIso <= rmitStart!.iso,
        `Gate ${gate.number} deadline ${gate.deadlineIso} is after classes start ${rmitStart!.iso}`,
      ).toBe(true);
    }
  });

  it('scopes the 15/01 cutoff to the gates that actually fall on or before it', () => {
    // The cutoff label names USI, Skills First, prior RTO and concession — gates 1–3.
    // Gates 4–5 are dated 22–23/01 in the gate data, so the cutoff must not claim them.
    const cutoff = KEY_DATES.find((d) => d.id === 'gates-cutoff');
    const covered = PRE_ENROLMENT_GATES.filter((g) => g.deadlineIso <= cutoff!.iso).map((g) => g.number);
    expect(covered).toEqual([1, 2, 3]);
    const others = PRE_ENROLMENT_GATES.filter((g) => g.deadlineIso > cutoff!.iso);
    expect(others.map((g) => g.number)).toEqual([4, 5]);
  });
});
