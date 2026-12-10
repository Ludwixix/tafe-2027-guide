import { describe, expect, it } from 'vitest';
import config from '../vite.config';

/**
 * The built guide must work when opened from a file system or served under any
 * sub-path (phone Files app, Drive, GitHub Pages project site). That only holds
 * while `base` is relative — an absolute base emits `/tafe-2027-guide/assets/…`,
 * which the browser resolves against the origin root and 404s.
 */
describe('Vite build base', () => {
  it('emits relative asset URLs so the built page opens anywhere', () => {
    const base = typeof config === 'function' ? undefined : config.base;
    expect(base).toBe('./');
  });
});
