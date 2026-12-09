import { useState } from 'react';
import { TIMELINE_MILESTONES, type TimelineMilestone } from '../data/planData';
import { downloadIcs } from '../lib/ics';
import { CalendarIcon, ExternalLinkIcon } from './Icons';

interface Props {
  completedMilestones: Record<string, boolean>;
  onToggleMilestone: (id: string) => void;
}

const CATEGORIES: Array<{ id: 'all' | TimelineMilestone['category']; label: string }> = [
  { id: 'all', label: `All (${TIMELINE_MILESTONES.length})` },
  { id: 'urgent', label: 'Urgent Dec' },
  { id: 'enrolment', label: 'RMIT Enrolment' },
  { id: 'financial', label: 'Centrelink / Census' },
  { id: 'bolt-on', label: 'Optional Bolt-On' },
  { id: 'fallback', label: 'Fallbacks' },
  { id: 'career', label: 'Mid-Year Transition' },
];

export function TimelineView({ completedMilestones, onToggleMilestone }: Props) {
  const [filter, setFilter] = useState<'all' | TimelineMilestone['category']>('all');

  const visible = [
    ...(filter === 'all'
      ? TIMELINE_MILESTONES
      : TIMELINE_MILESTONES.filter((m) => m.category === filter)),
  ].sort((a, b) => a.sortDate.localeCompare(b.sortDate));

  const doneCount = TIMELINE_MILESTONES.filter((m) => completedMilestones[m.id]).length;

  const handleExportIcs = () => {
    downloadIcs(
      TIMELINE_MILESTONES.map((m) => ({
        uid: m.id,
        date: m.sortDate,
        summary: m.title,
        description: `${m.dateLabel} — ${m.action}`,
        url: m.portalUrl,
      })),
      'tafe-2027-key-dates.ics',
    );
  };

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow mono">CHRONOLOGICAL ROADMAP · MELBOURNE DD/MM/YYYY</div>
          <h1 className="page-title">2027 Execution Timeline</h1>
          <p className="page-desc">
            Verified RMIT, Swinburne, and Services Australia dates from{' '}
            <strong className="mono">09/12/2026</strong> through{' '}
            <strong className="mono">12/2027</strong>. Mark milestones complete as you execute.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <span className="badge badge-ochre mono">
            {doneCount} / {TIMELINE_MILESTONES.length} COMPLETE
          </span>
          <button type="button" className="btn btn-sm" onClick={handleExportIcs}>
            <CalendarIcon size={14} />
            Export .ics
          </button>
        </div>
      </div>

      <div className="tab-strip" role="group" aria-label="Filter timeline by category">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className="tab-chip"
            aria-pressed={filter === c.id}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <section className="timeline-rail" aria-label="Chronological 2027 milestones">
        {visible.map((m) => {
          const isDone = Boolean(completedMilestones[m.id]);
          return (
            <article
              key={m.id}
              className={`timeline-item ${isDone ? 'is-done' : ''} ${
                m.isCriticalDeadline ? 'is-critical' : ''
              }`}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => onToggleMilestone(m.id)}
                      style={{
                        width: 18,
                        height: 18,
                        accentColor: 'var(--status-ok)',
                        cursor: 'pointer',
                      }}
                    />
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--accent-ochre)' }}>
                      {m.dateLabel}
                    </span>
                  </label>
                  {m.isCriticalDeadline && (
                    <span className="badge badge-warn mono">CRITICAL DEADLINE</span>
                  )}
                  <span className="badge badge-neutral mono">{m.category.toUpperCase()}</span>
                </div>
                {m.portalUrl && (
                  <a
                    className="btn btn-sm"
                    href={m.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {m.portalLabel}
                    <ExternalLinkIcon size={13} />
                  </a>
                )}
              </div>

              <h2
                style={{
                  fontSize: '1.06rem',
                  textDecoration: isDone ? 'line-through' : 'none',
                }}
              >
                {m.title}
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{m.action}</p>
              <div style={{ fontSize: '0.8rem', color: 'var(--status-ok)' }}>
                <strong>Exit Gate:</strong> {m.decisionGate}
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
