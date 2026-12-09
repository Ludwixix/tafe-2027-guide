import { describe, expect, it } from 'vitest';
import {
  COURSE_DEEP_DIVES,
  COURSE_PATHWAYS,
  CREDENTIAL_AUDIT,
  PLAN_META,
  PRE_ENROLMENT_GATES,
  TICKET_BOOKINGS,
  TICKET_OUTLAY,
  TIMELINE_MILESTONES,
} from '../src/data/planData';
import {
  calculateCashflow,
  computeWeightedScore,
  daysBetween,
  DEFAULT_WEIGHTS,
  evaluateWorkRefusalGate,
  rankPathways,
} from '../src/lib/calculations';

describe('2027 TAFE Plan Data Invariants', () => {
  it('contains all 12 evaluated cross-disciplinary pathways with exact verified rubric totals', () => {
    expect(COURSE_PATHWAYS).toHaveLength(12);
    const bucketA = COURSE_PATHWAYS.filter((c) => c.bucket === 'A');
    const bucketB = COURSE_PATHWAYS.filter((c) => c.bucket === 'B');
    expect(bucketA).toHaveLength(4);
    expect(bucketB).toHaveLength(8);

    for (const c of COURSE_PATHWAYS) {
      const sum =
        c.scores.d1Enjoyment +
        c.scores.d2Leverage +
        c.scores.d3Availability +
        c.scores.d4Demand +
        c.scores.d5Cashflow;
      expect(sum).toBe(c.totalScore);
      expect(computeWeightedScore(c, DEFAULT_WEIGHTS)).toBe(c.totalScore);
    }
  });

  it('ranks B5 Surveying (CPP41721 -> CPP50121) #1 at 84/100 under default weights', () => {
    const ranked = rankPathways(COURSE_PATHWAYS, DEFAULT_WEIGHTS);
    expect(ranked[0].id).toBe('B5');
    expect(ranked[0].code).toContain('CPP41721');
    expect(ranked[0].computedScore).toBe(84);
    expect(ranked[1].id).toBe('A1');
    expect(ranked[1].computedScore).toBe(83);
  });

  it('excludes all hospitality courses from the 12 pathways', () => {
    const forbiddenHospitality = /cookery|patisserie|barista|bartend|hospitality|sit30622|sit30821|sit40521/i;
    for (const c of COURSE_PATHWAYS) {
      expect(c.name).not.toMatch(forbiddenHospitality);
      expect(c.code).not.toMatch(forbiddenHospitality);
    }
  });

  it('uses https:// primary URLs across all gates, courses, and milestones', () => {
    for (const c of COURSE_PATHWAYS) {
      expect(c.urls.length).toBeGreaterThan(0);
      for (const u of c.urls) {
        expect(u.url).toMatch(/^https:\/\//);
      }
    }
    for (const g of PRE_ENROLMENT_GATES) {
      for (const l of g.links) {
        expect(l.url).toMatch(/^https:\/\//);
      }
    }
    for (const m of TIMELINE_MILESTONES) {
      if (m.portalUrl) {
        expect(m.portalUrl).toMatch(/^https:\/\//);
      }
    }
  });

  it('keeps forbidden credentials strictly in never-claim status', () => {
    const activeItems = CREDENTIAL_AUDIT.filter((c) => c.status === 'active');
    const neverTokens = ['RSA', 'WWCC', 'MS-102', 'MD-102', 'SC-300', 'CompTIA', 'CCNA'];
    for (const active of activeItems) {
      for (const token of neverTokens) {
        expect(active.name).not.toContain(token);
      }
    }
  });
});

describe('Cashflow Simulator & Work-Refusal Gate Math', () => {
  it('computes exact Stage 1 concession vs standard RMIT out-of-pocket costs', () => {
    const concession = calculateCashflow({
      centrelinkMode: 'jobseeker',
      trackBHoursPerWeek: 18,
      trackBHourlyRate: 33.85,
      hasHealthCareCard: true,
      includeFibreBoltOn: false,
      includeFirstAidRenewal: false,
      includeEwpRenewal: false,
      ppeBudget: 250,
    });
    // 1350 + 335 + 97.90 + 137.50 + 250 = 2170.40
    expect(concession.stage1Tuition).toBe(1350);
    expect(concession.stage1OutOfPocket).toBe(2170.4);
    expect(concession.stage2VslDeferred).toBe(12000);
    expect(concession.meetsCasualFloor).toBe(true);
    expect(concession.burnoutRisk).toBe('sustainable');

    const standard = calculateCashflow({
      centrelinkMode: 'none',
      trackBHoursPerWeek: 18,
      trackBHourlyRate: 33.85,
      hasHealthCareCard: false,
      includeFibreBoltOn: true,
      includeFirstAidRenewal: false,
      includeEwpRenewal: false,
      ppeBudget: 250,
    });
    // 6750 + 335 + 193 + 137.50 + 250 + 575 = 8240.50
    expect(standard.stage1Tuition).toBe(6750);
    expect(standard.stage1OutOfPocket).toBe(8240.5);
  });

  it('flags Austudy automatic Health Care Card preservation', () => {
    const austudy = calculateCashflow({
      centrelinkMode: 'austudy',
      trackBHoursPerWeek: 18,
      trackBHourlyRate: 33.85,
      hasHealthCareCard: false,
      includeFibreBoltOn: false,
      includeFirstAidRenewal: false,
      includeEwpRenewal: false,
      ppeBudget: 250,
    });
    expect(austudy.stage1Tuition).toBe(1350);
    expect(austudy.weeklySupportMax).toBe(338.6);
  });

  it('enforces Work-Refusal Gate boundaries ($33.05 floor, zero hospitality, Bundoora clash)', () => {
    const good = evaluateWorkRefusalGate({
      hourlyRate: 33.85,
      employmentType: 'casual',
      isHospitalityOrRsa: false,
      distanceKm: 9,
      clashesWithBundooraDays: false,
    });
    expect(good.passed).toBe(true);

    const bad = evaluateWorkRefusalGate({
      hourlyRate: 30.0,
      employmentType: 'casual',
      isHospitalityOrRsa: true,
      distanceKm: 32,
      clashesWithBundooraDays: true,
    });
    expect(bad.passed).toBe(false);
    expect(bad.reasons).toHaveLength(4);
  });

  it('calculates exact anchor-to-milestone days (08/12/2026 to 08/02/2027 = 62 days)', () => {
    expect(daysBetween(PLAN_META.anchorDate, '2027-02-08')).toBe(62);
  });
});

describe('Ticket plan & structural invariants', () => {
  it('keeps ticket ids unique and statuses valid', () => {
    const ids = TICKET_BOOKINGS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const t of TICKET_BOOKINGS) {
      expect(['registered', 'planned', 'blocked', 'done']).toContain(t.status);
      expect(t.note.length).toBeGreaterThan(0);
    }
    expect(TICKET_BOOKINGS.find((t) => t.id === 'tk-whitecard')?.status).toBe('registered');
  });

  it('keeps the outlay figures consistent', () => {
    expect(TICKET_OUTLAY.lean).toContain('$889');
    expect(TICKET_OUTLAY.lean).toContain('$919');
    expect(TICKET_OUTLAY.full).toContain('$1,684');
  });

  it('has unique gate, substep, milestone and pathway identifiers', () => {
    expect(PRE_ENROLMENT_GATES.map((g) => g.number)).toEqual([1, 2, 3, 4, 5]);
    const substepIds = PRE_ENROLMENT_GATES.flatMap((g) => g.substeps.map((s) => s.id));
    expect(new Set(substepIds).size).toBe(substepIds.length);

    const milestoneIds = TIMELINE_MILESTONES.map((m) => m.id);
    expect(new Set(milestoneIds).size).toBe(milestoneIds.length);
    const dates = TIMELINE_MILESTONES.map((m) => m.sortDate);
    expect([...dates].sort()).toEqual(dates);

    const pids = COURSE_PATHWAYS.map((c) => c.id);
    expect(new Set(pids).size).toBe(pids.length);
    const ranks = COURSE_PATHWAYS.map((c) => c.rank).sort((a, b) => a - b);
    expect(ranks).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });
});

describe('Course deep dives', () => {
  it('cover all 12 pathways and ship a usable surveying deep dive', () => {
    const ids = new Set(COURSE_PATHWAYS.map((c) => c.id));
    for (const [id, d] of Object.entries(COURSE_DEEP_DIVES)) {
      expect(ids.has(id)).toBe(true);
      expect(d.headline.length).toBeGreaterThan(10);
    }
    for (const c of COURSE_PATHWAYS) {
      expect(COURSE_DEEP_DIVES[c.id]).toBeTruthy();
    }
    const b5 = COURSE_DEEP_DIVES.B5;
    expect(b5.tips?.length ?? 0).toBeGreaterThanOrEqual(5);
    expect(b5.fees?.length ?? 0).toBeGreaterThanOrEqual(2);
    expect(b5.timeline?.length ?? 0).toBeGreaterThanOrEqual(3);
  });
});
