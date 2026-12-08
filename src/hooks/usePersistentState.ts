import { useEffect, useState } from 'react';
import type { ContingencyScenario } from '../data/planData';
import {
  DEFAULT_WEIGHTS,
  type CashflowInputs,
  type RubricWeights,
} from '../lib/calculations';

export type ThemeMode = 'dark' | 'light';

export interface NavigatorState {
  theme: ThemeMode;
  checkedSubsteps: Record<string, boolean>;
  gateNotes: Record<string, string>;
  completedMilestones: Record<string, boolean>;
  activeScenario: ContingencyScenario['id'];
  weights: RubricWeights;
  cashflow: CashflowInputs;
}

export const STORAGE_KEY = 'vic_2027_tafe_field_guide_v1';

export const DEFAULT_STATE: NavigatorState = {
  theme: 'dark',
  checkedSubsteps: {},
  gateNotes: {},
  completedMilestones: {},
  activeScenario: 'default',
  weights: { ...DEFAULT_WEIGHTS },
  cashflow: {
    centrelinkMode: 'jobseeker',
    trackBHoursPerWeek: 18,
    trackBHourlyRate: 33.85,
    hasHealthCareCard: true,
    includeFibreBoltOn: false,
    includeFirstAidRenewal: false,
    includeEwpRenewal: false,
    ppeBudget: 250,
  },
};

export function useNavigatorState() {
  const [state, setState] = useState<NavigatorState>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      const parsed = JSON.parse(raw) as Partial<NavigatorState>;
      return {
        ...DEFAULT_STATE,
        ...parsed,
        weights: { ...DEFAULT_WEIGHTS, ...(parsed.weights ?? {}) },
        cashflow: { ...DEFAULT_STATE.cashflow, ...(parsed.cashflow ?? {}) },
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [state]);

  return { state, setState };
}
