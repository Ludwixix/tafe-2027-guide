import { describe, expect, it } from 'vitest';
import { DEFAULT_STATE, sanitizeNavigatorState } from '../src/hooks/usePersistentState';

describe('sanitizeNavigatorState', () => {
  it('falls back safely for malformed persisted state', () => {
    const state = sanitizeNavigatorState({
      checkedSubsteps: null,
      gateNotes: 'not-a-map',
      completedMilestones: 42,
      cashflow: { trackBHoursPerWeek: 'x', ppeBudget: null },
    });
    expect(state.checkedSubsteps).toEqual(DEFAULT_STATE.checkedSubsteps);
    expect(state.gateNotes).toEqual({});
    expect(state.completedMilestones).toEqual({});
    expect(state.cashflow.trackBHoursPerWeek).toBe(DEFAULT_STATE.cashflow.trackBHoursPerWeek);
    expect(state.cashflow.ppeBudget).toBe(DEFAULT_STATE.cashflow.ppeBudget);
  });

  it('preserves valid partial backups and fills missing fields', () => {
    const state = sanitizeNavigatorState({
      theme: 'light',
      checkedSubsteps: { 'g-extra': true },
      weights: { d1Enjoyment: 10 },
      cashflow: { ppeBudget: 400 },
    });
    expect(state.theme).toBe('light');
    expect(state.checkedSubsteps['g-extra']).toBe(true);
    expect(state.weights.d1Enjoyment).toBe(10);
    expect(state.weights.d2Leverage).toBe(DEFAULT_STATE.weights.d2Leverage);
    expect(state.cashflow.ppeBudget).toBe(400);
    expect(state.cashflow.trackBHoursPerWeek).toBe(DEFAULT_STATE.cashflow.trackBHoursPerWeek);
  });

  it('rejects invalid enum values', () => {
    const state = sanitizeNavigatorState({
      theme: 'blue',
      activeScenario: 'not-a-scenario',
      cashflow: { centrelinkMode: 'nope' },
    });
    expect(state.theme).toBe(DEFAULT_STATE.theme);
    expect(state.activeScenario).toBe(DEFAULT_STATE.activeScenario);
    expect(state.cashflow.centrelinkMode).toBe(DEFAULT_STATE.cashflow.centrelinkMode);
  });
});
