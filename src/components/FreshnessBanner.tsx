import { freshnessVerdict } from '../lib/freshness';
import { AlertTriangleIcon } from './Icons';

/**
 * Shows nothing while the guide is fresh, then warns honestly as the verified
 * figures age. Rendered from a prop (not `new Date()`) so the behaviour is testable.
 */
export function FreshnessBanner({ todayIso }: { todayIso: string }) {
  const verdict = freshnessVerdict(todayIso);
  if (verdict.level === 'fresh') return null;
  const stale = verdict.level === 'stale';
  return (
    <div
      className="callout freshness-banner"
      role="status"
      data-freshness={verdict.level}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
        marginBottom: 16,
        borderLeft: `3px solid ${stale ? '#b4402a' : '#b8860b'}`,
      }}
    >
      <AlertTriangleIcon size={16} />
      <div>
        <strong className="mono" style={{ fontSize: '0.78rem', letterSpacing: '0.04em' }}>
          {stale ? 'FIGURES STALE' : 'FIGURES AGEING'}
        </strong>
        <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{verdict.message}</div>
      </div>
    </div>
  );
}
