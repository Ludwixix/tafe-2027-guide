import { useEffect, useState } from 'react';
import { CONTINGENCY_SCENARIOS, type ContingencyScenario } from '../data/planData';
import {
  DEFAULT_WEIGHTS,
  type CashflowInputs,
  type RubricWeights,
} from '../lib/calculations';

export type ThemeMode = 'dark' | 'light';

export interface NavigatorState {
  theme: ThemeMode;
  /** Calm, low-distraction presentation (ADHD-friendly default). */
  calm: boolean;
  /** Focus mode: hide scenery and side metrics, keep only the current task. */
  focus: boolean;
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
  calm: true,
  focus: false,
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

const CENTRELINK_MODES: ReadonlyArray<CashflowInputs['centrelinkMode']> = [
  'jobseeker',
  'austudy',
  'none',
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function num(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function boolMap(value: unknown, fallback: Record<string, boolean>): Record<string, boolean> {
  const out: Record<string, boolean> = { ...fallback };
  if (isRecord(value)) {
    for (const [key, val] of Object.entries(value)) {
      if (typeof val === 'boolean') out[key] = val;
    }
  }
  return out;
}

function strMap(value: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (isRecord(value)) {
    for (const [key, val] of Object.entries(value)) {
      if (typeof val === 'string') out[key] = val;
    }
  }
  return out;
}

/** Validates persisted/imported data, falling back per field. */
export function sanitizeNavigatorState(
  raw: unknown,
  fallback: NavigatorState = DEFAULT_STATE,
): NavigatorState {
  const source = isRecord(raw) ? raw : {};

  const theme: ThemeMode =
    source.theme === 'light' || source.theme === 'dark' ? source.theme : fallback.theme;

  const activeScenario = CONTINGENCY_SCENARIOS.some((s) => s.id === source.activeScenario)
    ? (source.activeScenario as ContingencyScenario['id'])
    : fallback.activeScenario;

  const weights: RubricWeights = { ...fallback.weights };
  const rawWeights = isRecord(source.weights) ? source.weights : {};
  for (const key of Object.keys(DEFAULT_WEIGHTS) as Array<keyof RubricWeights>) {
    weights[key] = num(rawWeights[key], fallback.weights[key]);
  }

  const d = fallback.cashflow;
  const c = isRecord(source.cashflow) ? source.cashflow : {};
  const cashflow: CashflowInputs = {
    centrelinkMode: CENTRELINK_MODES.includes(
      c.centrelinkMode as CashflowInputs['centrelinkMode'],
    )
      ? (c.centrelinkMode as CashflowInputs['centrelinkMode'])
      : d.centrelinkMode,
    trackBHoursPerWeek: num(c.trackBHoursPerWeek, d.trackBHoursPerWeek),
    trackBHourlyRate: num(c.trackBHourlyRate, d.trackBHourlyRate),
    hasHealthCareCard:
      typeof c.hasHealthCareCard === 'boolean' ? c.hasHealthCareCard : d.hasHealthCareCard,
    includeFibreBoltOn:
      typeof c.includeFibreBoltOn === 'boolean' ? c.includeFibreBoltOn : d.includeFibreBoltOn,
    includeFirstAidRenewal:
      typeof c.includeFirstAidRenewal === 'boolean'
        ? c.includeFirstAidRenewal
        : d.includeFirstAidRenewal,
    includeEwpRenewal:
      typeof c.includeEwpRenewal === 'boolean' ? c.includeEwpRenewal : d.includeEwpRenewal,
    ppeBudget: num(c.ppeBudget, d.ppeBudget),
  };

  const calm = typeof source.calm === 'boolean' ? source.calm : fallback.calm;
  const focus = typeof source.focus === 'boolean' ? source.focus : fallback.focus;

  return {
    theme,
    calm,
    focus,
    checkedSubsteps: boolMap(source.checkedSubsteps, fallback.checkedSubsteps),
    gateNotes: strMap(source.gateNotes),
    completedMilestones: boolMap(source.completedMilestones, fallback.completedMilestones),
    activeScenario,
    weights,
    cashflow,
  };
}

export function useNavigatorState() {
  const [state, setState] = useState<NavigatorState>(() => {
    if (typeof window === 'undefined') return DEFAULT_STATE;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      return sanitizeNavigatorState(JSON.parse(raw));
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', state.theme);
    root.setAttribute('data-calm', state.calm ? 'on' : 'off');
    root.setAttribute('data-focus', state.focus ? 'on' : 'off');
  }, [state.theme, state.calm, state.focus]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Ignore storage quota errors in private browsing
      }
    }, 350);
    return () => window.clearTimeout(id);
  }, [state]);

  // Keep multiple tabs in sync without a write loop.
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        const raw = JSON.parse(e.newValue) as unknown;
        setState((prev) => {
          const next = sanitizeNavigatorState(raw, prev);
          return JSON.stringify(next) === JSON.stringify(prev) ? prev : next;
        });
      } catch {
        // ignore malformed cross-tab payloads
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return { state, setState };
}
