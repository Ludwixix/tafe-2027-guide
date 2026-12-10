import { PLAN_META } from '../data/planData';
import { daysBetween } from './calculations';

/**
 * Honesty guard for a dated field guide.
 *
 * Every funding, award and tuition figure in this app was verified on
 * `PLAN_META.anchorDate`. That date is stamped in the UI, but nothing stopped the
 * stamp from looking as authoritative in March 2027 as it did on the day it was
 * written. These thresholds are a *policy*, not a fact: past them the app must say
 * the figures are ageing instead of showing a fresh-looking `VERIFIED` chip.
 */
export const FRESHNESS = {
  /** Days after verification before the guide starts warning. */
  warnAfter: 30,
  /** Days after verification before the figures are called stale outright. */
  staleAfter: 90,
} as const;

export type FreshnessLevel = 'fresh' | 'ageing' | 'stale';

export interface FreshnessVerdict {
  level: FreshnessLevel;
  ageDays: number;
  verifiedIso: string;
  verifiedDisplay: string;
  message: string;
}

/** Whole days between the verification date and today; 0 when the anchor is in the future. */
export function verificationAge(
  verifiedIso: string = PLAN_META.anchorDate,
  todayIso: string,
): number {
  const age = daysBetween(verifiedIso, todayIso);
  return Number.isFinite(age) ? Math.max(0, age) : Number.NaN;
}

/** The most recent verification date anywhere in the guide, so age is measured from the freshest work. */
export function latestVerification(): { iso: string; display: string } {
  const anchor = { iso: PLAN_META.anchorDate, display: PLAN_META.anchorDisplay };
  const deepDive = {
    iso: PLAN_META.deepDiveVerifiedIso,
    display: PLAN_META.deepDiveVerifiedDisplay,
  };
  return daysBetween(anchor.iso, deepDive.iso) >= 0 ? deepDive : anchor;
}

/**
 * Fail-safe verdict: an unparseable date is treated as `stale`, never as fresh.
 * A guide that cannot prove when it was verified may not claim to be current.
 */
export function freshnessVerdict(
  todayIso: string,
  verifiedIso: string = latestVerification().iso,
  verifiedDisplay: string = latestVerification().display,
): FreshnessVerdict {
  const ageDays = verificationAge(verifiedIso, todayIso);
  if (Number.isNaN(ageDays)) {
    return {
      level: 'stale',
      ageDays: Number.NaN,
      verifiedIso,
      verifiedDisplay,
      message:
        'Verification date could not be read — treat every award, funding and tuition figure below as unverified.',
    };
  }
  if (ageDays >= FRESHNESS.staleAfter) {
    return {
      level: 'stale',
      ageDays,
      verifiedIso,
      verifiedDisplay,
      message: `Figures verified ${verifiedDisplay} — ${ageDays} days ago. Re-check Fair Work award rates, Skills First / Free TAFE eligibility and Centrelink rates before relying on these numbers.`,
    };
  }
  if (ageDays >= FRESHNESS.warnAfter) {
    return {
      level: 'ageing',
      ageDays,
      verifiedIso,
      verifiedDisplay,
      message: `Figures verified ${verifiedDisplay} — ${ageDays} days ago. Award and funding rates change on 01/07 and 01/01; confirm the current figures before committing money.`,
    };
  }
  return {
    level: 'fresh',
    ageDays,
    verifiedIso,
    verifiedDisplay,
    message: `Figures verified ${verifiedDisplay} (${ageDays} day${ageDays === 1 ? '' : 's'} old).`,
  };
}
