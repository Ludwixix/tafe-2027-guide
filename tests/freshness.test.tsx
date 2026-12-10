import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { FreshnessBanner } from '../src/components/FreshnessBanner';
import { ComparatorView } from '../src/components/ComparatorView';
import { DEFAULT_STATE } from '../src/hooks/usePersistentState';
import {
  FRESHNESS,
  freshnessVerdict,
  latestVerification,
  verificationAge,
} from '../src/lib/freshness';
import { PLAN_META } from '../src/data/planData';

// The guide carries two recorded verification dates; age is measured from the newest.
const LATEST = latestVerification();

function isoPlusDays(days: number, from: string = LATEST.iso): string {
  const d = new Date(`${from}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

describe('Freshness guard for verified figures', () => {
  it('uses the newest recorded verification date, not the older anchor', () => {
    expect(latestVerification().iso).toBe(PLAN_META.deepDiveVerifiedIso);
    expect(latestVerification().display).toBe(PLAN_META.deepDiveVerifiedDisplay);
  });

  it('measures whole days from the verification date', () => {
    expect(verificationAge(LATEST.iso, LATEST.iso)).toBe(0);
    // 08/12/2026 (anchor) -> 10/12/2026 (deep dives): the two recorded dates are 2 days apart.
    const anchorToLatest = verificationAge(PLAN_META.anchorDate, LATEST.iso);
    expect(anchorToLatest).toBe(2);
    expect(verificationAge(PLAN_META.anchorDate, isoPlusDays(60))).toBe(60 + anchorToLatest);
  });

  it('never reports a negative age when the date is in the future', () => {
    expect(verificationAge(LATEST.iso, isoPlusDays(-10))).toBe(0);
    expect(freshnessVerdict(isoPlusDays(-10)).level).toBe('fresh');
  });

  it('stays quiet while the figures are fresh', () => {
    expect(freshnessVerdict(isoPlusDays(FRESHNESS.warnAfter - 1)).level).toBe('fresh');
  });

  it('warns at the policy boundary and keeps warning until the stale threshold', () => {
    const atBoundary = freshnessVerdict(isoPlusDays(FRESHNESS.warnAfter));
    expect(atBoundary.level).toBe('ageing');
    expect(atBoundary.message).toContain(LATEST.display);
    expect(freshnessVerdict(isoPlusDays(FRESHNESS.staleAfter - 1)).level).toBe('ageing');
  });

  it('calls the figures stale at and past the stale threshold', () => {
    expect(freshnessVerdict(isoPlusDays(FRESHNESS.staleAfter)).level).toBe('stale');
    const veryOld = freshnessVerdict('2027-06-30');
    expect(veryOld.level).toBe('stale');
    expect(veryOld.ageDays).toBeGreaterThan(200);
  });

  it('fails safe: an unreadable verification date is stale, never fresh', () => {
    const verdict = freshnessVerdict('2026-12-11', 'not-a-date', 'unknown');
    expect(verdict.level).toBe('stale');
    expect(verdict.message).toContain('could not be read');
  });

  it('renders nothing while fresh and an announced banner once ageing', () => {
    expect(renderToStaticMarkup(<FreshnessBanner todayIso={isoPlusDays(3)} />)).toBe('');
    const ageing = renderToStaticMarkup(<FreshnessBanner todayIso={isoPlusDays(45)} />);
    expect(ageing).toContain('role="status"');
    expect(ageing).toContain('FIGURES AGEING');
    expect(ageing).toContain(LATEST.display);
    const stale = renderToStaticMarkup(<FreshnessBanner todayIso={isoPlusDays(400)} />);
    expect(stale).toContain('FIGURES STALE');
    expect(stale).toContain('data-freshness="stale"');
  });

  it('stamps the deep-dive card from data, so both dates cannot drift apart', () => {
    const html = renderToStaticMarkup(
      <ComparatorView weights={DEFAULT_STATE.weights} onUpdateWeights={() => {}} />,
    );
    expect(html).toContain(`DEEP DIVE — VERIFIED ${PLAN_META.deepDiveVerifiedDisplay}`);
  });
});

