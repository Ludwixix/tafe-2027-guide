import {
  COURSE_PATHWAYS,
  PLAN_META,
  type CoursePathway,
} from '../data/planData';

export interface RubricWeights {
  d1Enjoyment: number;
  d2Leverage: number;
  d3Availability: number;
  d4Demand: number;
  d5Cashflow: number;
}

export const DEFAULT_WEIGHTS: RubricWeights = {
  d1Enjoyment: 25,
  d2Leverage: 20,
  d3Availability: 20,
  d4Demand: 20,
  d5Cashflow: 15,
};

/**
 * Re-weights the verified rubric scores transparently against custom weights.
 * When weights match DEFAULT_WEIGHTS (25/20/20/20/15), returns exact verified totals.
 */
export function computeWeightedScore(
  pathway: CoursePathway,
  weights: RubricWeights = DEFAULT_WEIGHTS,
): number {
  const totalWeight =
    weights.d1Enjoyment +
    weights.d2Leverage +
    weights.d3Availability +
    weights.d4Demand +
    weights.d5Cashflow;

  if (totalWeight <= 0) return 0;

  // Normalize each verified dimension score to 0..1 of its native max (25, 20, 20, 20, 15)
  const raw =
    (pathway.scores.d1Enjoyment / 25) * weights.d1Enjoyment +
    (pathway.scores.d2Leverage / 20) * weights.d2Leverage +
    (pathway.scores.d3Availability / 20) * weights.d3Availability +
    (pathway.scores.d4Demand / 20) * weights.d4Demand +
    (pathway.scores.d5Cashflow / 15) * weights.d5Cashflow;

  return Math.round((raw / totalWeight) * 1000) / 10;
}

export function rankPathways(
  pathways: CoursePathway[] = COURSE_PATHWAYS,
  weights: RubricWeights = DEFAULT_WEIGHTS,
): Array<CoursePathway & { computedScore: number }> {
  return [...pathways]
    .map((p) => ({ ...p, computedScore: computeWeightedScore(p, weights) }))
    .sort((a, b) => b.computedScore - a.computedScore || a.rank - b.rank);
}

export type CentrelinkMode = 'jobseeker' | 'austudy' | 'none';

export interface CashflowInputs {
  centrelinkMode: CentrelinkMode;
  trackBHoursPerWeek: number;
  trackBHourlyRate: number;
  hasHealthCareCard: boolean;
  includeFibreBoltOn: boolean;
  includeFirstAidRenewal: boolean;
  includeEwpRenewal: boolean;
  ppeBudget: number;
}

export interface CashflowResult {
  weeklyCasualGross: number;
  weeklySupportMax: number;
  estimatedWeeklyTaperedSupport: number;
  estimatedWeeklyCombinedGross: number;
  apprenticeElecY1Weekly: number;
  apprenticeHvacY1Weekly: number;
  stage1Tuition: number;
  stage1OutOfPocket: number;
  stage2OutOfPocket: number;
  stage2VslDeferred: number;
  weeklyStudyHours: number;
  weeklyTotalCommittedHours: number;
  meetsCasualFloor: boolean;
  burnoutRisk: 'sustainable' | 'stretched' | 'overload';
  weeksToCoverStage1: number;
}

/**
 * Estimates Stage 1 (CPP41721) & Stage 2 (CPP50121) weekly cashflow and 2027 cash budget
 * using verified 01/07/2026 Fair Work and 20/09/2026 Services Australia rates.
 *
 * Centrelink income-test taper is an indicative single-rate estimate for planning
 * (exact fortnightly taper depends on Services Australia income bank & reporting).
 */
export function calculateCashflow(inputs: CashflowInputs): CashflowResult {
  const weeklyCasualGross = round2(inputs.trackBHoursPerWeek * inputs.trackBHourlyRate);

  const weeklySupportMax =
    inputs.centrelinkMode === 'jobseeker'
      ? round2(PLAN_META.rates2026.jobSeekerFn / 2)
      : inputs.centrelinkMode === 'austudy'
        ? round2(PLAN_META.rates2026.austudyFn / 2)
        : 0;

  // Indicative single-rate fortnightly income-test estimate (JobSeeker free area ~$150/fn, Austudy ~$528/fn)
  let estimatedWeeklyTaperedSupport = 0;
  if (inputs.centrelinkMode === 'jobseeker') {
    const fnGross = weeklyCasualGross * 2;
    const freeArea = 150;
    const band2 = 256;
    let reductionFn = 0;
    if (fnGross > freeArea) {
      const inBand1 = Math.min(fnGross, band2) - freeArea;
      reductionFn += inBand1 * 0.5;
    }
    if (fnGross > band2) {
      reductionFn += (fnGross - band2) * 0.6;
    }
    estimatedWeeklyTaperedSupport = round2(
      Math.max(0, PLAN_META.rates2026.jobSeekerFn - reductionFn) / 2,
    );
  } else if (inputs.centrelinkMode === 'austudy') {
    const fnGross = weeklyCasualGross * 2;
    const freeArea = 528;
    const band2 = 633;
    let reductionFn = 0;
    if (fnGross > freeArea) {
      const inBand1 = Math.min(fnGross, band2) - freeArea;
      reductionFn += inBand1 * 0.5;
    }
    if (fnGross > band2) {
      reductionFn += (fnGross - band2) * 0.6;
    }
    estimatedWeeklyTaperedSupport = round2(
      Math.max(0, PLAN_META.rates2026.austudyFn - reductionFn) / 2,
    );
  }

  const estimatedWeeklyCombinedGross = round2(
    weeklyCasualGross + estimatedWeeklyTaperedSupport,
  );

  // Health Care Card is automatic on JobSeeker or Austudy, or manually held
  const effectiveConcession =
    inputs.hasHealthCareCard ||
    inputs.centrelinkMode === 'jobseeker' ||
    inputs.centrelinkMode === 'austudy';

  const stage1Tuition = effectiveConcession ? 1350 : 6750;
  const stage1Ssaf = effectiveConcession ? 97.9 : 193;
  const stage1Materials = 335;
  const stage1Parking = 137.5;
  const boltOnCost = inputs.includeFibreBoltOn ? 575 : 0; // $550 FST + $25 TITAB

  const stage1OutOfPocket = round2(
    stage1Tuition +
      stage1Materials +
      stage1Ssaf +
      stage1Parking +
      inputs.ppeBudget +
      boltOnCost,
  );

  const stage2Materials = 335;
  const stage2Ssaf = 386;
  const stage2Parking = 137.5;
  const conditionalRenewals =
    (inputs.includeFirstAidRenewal ? 150 : 0) + (inputs.includeEwpRenewal ? 450 : 0);

  const stage2OutOfPocket = round2(
    stage2Materials + stage2Ssaf + stage2Parking + conditionalRenewals,
  );
  const stage2VslDeferred = 12000;

  // Bundoora 2d incl. commute (~16h) + Online coursework (~13h) = 29h/wk
  const weeklyStudyHours = 29;
  const weeklyTotalCommittedHours = round2(weeklyStudyHours + inputs.trackBHoursPerWeek);
  const burnoutRisk =
    weeklyTotalCommittedHours <= 50
      ? 'sustainable'
      : weeklyTotalCommittedHours <= 58
        ? 'stretched'
        : 'overload';

  const weeksToCoverStage1 =
    weeklyCasualGross > 0 ? round2(stage1OutOfPocket / weeklyCasualGross) : 0;

  return {
    weeklyCasualGross,
    weeklySupportMax,
    estimatedWeeklyTaperedSupport,
    estimatedWeeklyCombinedGross,
    apprenticeElecY1Weekly: round2(PLAN_META.rates2026.apprenticeElecY1Hr * 38),
    apprenticeHvacY1Weekly: round2(PLAN_META.rates2026.apprenticeHvacY1to3Hr * 38),
    stage1Tuition,
    stage1OutOfPocket,
    stage2OutOfPocket,
    stage2VslDeferred,
    weeklyStudyHours,
    weeklyTotalCommittedHours,
    meetsCasualFloor: inputs.trackBHourlyRate >= PLAN_META.casualFloorHourly,
    burnoutRisk,
    weeksToCoverStage1,
  };
}

export interface WorkRefusalInput {
  hourlyRate: number;
  employmentType: 'casual' | 'full-time';
  isHospitalityOrRsa: boolean;
  distanceKm: number;
  clashesWithBundooraDays: boolean;
}

export interface WorkRefusalVerdict {
  passed: boolean;
  reasons: string[];
}

export function evaluateWorkRefusalGate(input: WorkRefusalInput): WorkRefusalVerdict {
  const reasons: string[] = [];
  const floor =
    input.employmentType === 'casual'
      ? PLAN_META.casualFloorHourly
      : PLAN_META.ftMinHourly;

  if (input.isHospitalityOrRsa) {
    reasons.push('Hard exclusion violated: zero hospitality, kitchen, bar, café, or RSA roles.');
  }
  if (input.hourlyRate < floor) {
    reasons.push(
      `Below Fair Work minimum (${input.employmentType === 'casual' ? '$33.05/hr casual' : '$26.44/hr FT NMW'}).`,
    );
  }
  if (input.clashesWithBundooraDays) {
    reasons.push('Roster clashes with the 2 mandatory RMIT Bundoora Field Station lab days.');
  }
  if (input.distanceKm > 25) {
    reasons.push(
      `Commute (${input.distanceKm} km) exceeds the 25 km hard cap from Inner-South Melbourne (<= ${PLAN_META.nearRadiusKm} km preferred).`,
    );
  }

  return {
    passed: reasons.length === 0,
    reasons,
  };
}

export function daysBetween(fromIso: string, toIso: string): number {
  const a = new Date(`${fromIso}T00:00:00Z`).getTime();
  const b = new Date(`${toIso}T00:00:00Z`).getTime();
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
