import { describe, expect, it } from 'vitest';
import { DEFAULT_STATE, sanitizeNavigatorState } from '../src/hooks/usePersistentState';

describe('ADHD calm defaults', () => {
  it('defaults to calm on and focus off', () => {
    expect(DEFAULT_STATE.calm).toBe(true);
    expect(DEFAULT_STATE.focus).toBe(false);
  });

  it('round-trips calm/focus booleans from a persisted backup', () => {
    const kept = sanitizeNavigatorState({ calm: false, focus: true });
    expect(kept.calm).toBe(false);
    expect(kept.focus).toBe(true);
  });

  it('rejects junk calm/focus values and falls back to the calm defaults', () => {
    const junk = sanitizeNavigatorState({ calm: 'yes', focus: 1 });
    expect(junk.calm).toBe(DEFAULT_STATE.calm);
    expect(junk.focus).toBe(DEFAULT_STATE.focus);
  });
});
