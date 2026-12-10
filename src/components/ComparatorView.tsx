import { useState, type CSSProperties } from 'react';
import {
  COURSE_DEEP_DIVES,
  COURSE_PATHWAYS,
  PLAN_META,
  RUBRIC_DIMENSIONS,
  type ShortlistTier,
} from '../data/planData';
import {
  DEFAULT_WEIGHTS,
  rankPathways,
  type RubricWeights,
} from '../lib/calculations';
import {
  ChevronDownIcon,
  ExternalLinkIcon,
  RotateCcwIcon,
  SlidersIcon,
} from './Icons';

interface Props {
  weights: RubricWeights;
  onUpdateWeights: (weights: RubricWeights) => void;
}

function tierBadgeClass(tier: ShortlistTier): string {
  switch (tier) {
    case 'winner':
      return 'badge-ochre';
    case 'runner-up':
      return 'badge-ok';
    case 'tactical-addon':
      return 'badge-info';
    case 'reserve':
      return 'badge-warn';
    default:
      return 'badge-danger';
  }
}

export function ComparatorView({ weights, onUpdateWeights }: Props) {
  const [bucketFilter, setBucketFilter] = useState<'all' | 'B' | 'A'>('all');
  const [tierFilter, setTierFilter] = useState<'all' | 'shortlist' | 'reserves' | 'excluded'>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string>('B5');
  const [showTuner, setShowTuner] = useState(false);

  const isDefaultWeights =
    weights.d1Enjoyment === DEFAULT_WEIGHTS.d1Enjoyment &&
    weights.d2Leverage === DEFAULT_WEIGHTS.d2Leverage &&
    weights.d3Availability === DEFAULT_WEIGHTS.d3Availability &&
    weights.d4Demand === DEFAULT_WEIGHTS.d4Demand &&
    weights.d5Cashflow === DEFAULT_WEIGHTS.d5Cashflow;

  const ranked = rankPathways(COURSE_PATHWAYS, weights);

  const needle = query.trim().toLowerCase();
  const visible = ranked.filter((c) => {
    if (bucketFilter !== 'all' && c.bucket !== bucketFilter) return false;
    if (tierFilter === 'shortlist' && c.tier !== 'winner' && c.tier !== 'runner-up') return false;
    if (tierFilter === 'reserves' && c.tier !== 'reserve' && c.tier !== 'tactical-addon') return false;
    if (tierFilter === 'excluded' && c.tier !== 'gated-out' && c.tier !== 'eliminated') return false;
    if (needle) {
      const hay = `${c.id} ${c.name} ${c.code} ${c.provider} ${c.campus}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });

  const bucketBCount = COURSE_PATHWAYS.filter((c) => c.bucket === 'B').length;
  const bucketACount = COURSE_PATHWAYS.filter((c) => c.bucket === 'A').length;
  const shortlistCount = COURSE_PATHWAYS.filter(
    (c) => c.tier === 'winner' || c.tier === 'runner-up',
  ).length;
  const reservesCount = COURSE_PATHWAYS.filter(
    (c) => c.tier === 'reserve' || c.tier === 'tactical-addon',
  ).length;
  const excludedCount = COURSE_PATHWAYS.filter(
    (c) => c.tier === 'gated-out' || c.tier === 'eliminated',
  ).length;

  const weightSum =
    weights.d1Enjoyment +
    weights.d2Leverage +
    weights.d3Availability +
    weights.d4Demand +
    weights.d5Cashflow;

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow mono">12 VERIFIED CROSS-DISCIPLINARY PATHWAYS · ZERO HOSPITALITY</div>
          <h1 className="page-title">Course Comparator &amp; Rubric Lab</h1>
          <p className="page-desc">
            Inspect every evaluated Bucket A (Adjacent Tech) and Bucket B (Non-IT Pivot) course from{' '}
            <span className="mono">02_course_evaluation_matrix.md</span>, or test how rankings shift
            if you weight enjoyment, proximity, or cashflow differently.
          </p>
        </div>
        <button
          type="button"
          className={`btn ${showTuner ? 'btn-primary' : ''}`}
          onClick={() => setShowTuner((v) => !v)}
        >
          <SlidersIcon size={16} />
          {showTuner ? 'Hide Weight Tuner' : 'Tune Rubric Weights'}
          {!isDefaultWeights && <span className="badge badge-neutral mono">CUSTOM</span>}
        </button>
      </div>

      {showTuner && (
        <section className="card" aria-label="Custom rubric weight sensitivity lab">
          <div className="card-header">
            <div>
              <h2 className="card-title">Sensitivity Weight Lab</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', marginTop: 3 }}>
                Adjust relative weights (normalised automatically to 100 pts). Verified report
                baseline is <span className="mono">25 / 20 / 20 / 20 / 15</span>.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => onUpdateWeights({ ...DEFAULT_WEIGHTS })}
              disabled={isDefaultWeights}
            >
              <RotateCcwIcon size={14} />
              Reset to Verified Baseline
            </button>
          </div>
          <div className="grid-3">
            {RUBRIC_DIMENSIONS.map((dim) => {
              const val = weights[dim.key];
              const pct = weightSum > 0 ? Math.round((val / weightSum) * 100) : 0;
              return (
                <div className="slider-group" key={dim.key}>
                  <div className="slider-label">
                    <label htmlFor={`w-${dim.key}`}>{dim.label}</label>
                    <strong className="mono">
                      {val} ({pct}%)
                    </strong>
                  </div>
                  <input
                    id={`w-${dim.key}`}
                    type="range"
                    min={0}
                    max={40}
                    step={1}
                    value={val}
                    onChange={(e) =>
                      onUpdateWeights({
                        ...weights,
                        [dim.key]: Number(e.target.value),
                      })
                    }
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* FILTER CONTROLS */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between' }}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search course, code or provider…"
          aria-label="Search courses"
          style={{
            flex: '1 1 220px',
            minWidth: 180,
            padding: '8px 10px',
            borderRadius: 8,
            border: '1px solid var(--line, #334)',
            background: 'transparent',
            color: 'inherit',
          }}
        />
        <div className="tab-strip" role="group" aria-label="Filter by bucket">
          <button
            type="button"
            className="tab-chip"
            aria-pressed={bucketFilter === 'all'}
            onClick={() => setBucketFilter('all')}
          >
            All Buckets ({COURSE_PATHWAYS.length})
          </button>
          <button
            type="button"
            className="tab-chip"
            aria-pressed={bucketFilter === 'B'}
            onClick={() => setBucketFilter('B')}
          >
            Bucket B: Non-IT Pivots ({bucketBCount})
          </button>
          <button
            type="button"
            className="tab-chip"
            aria-pressed={bucketFilter === 'A'}
            onClick={() => setBucketFilter('A')}
          >
            Bucket A: Adjacent Tech ({bucketACount})
          </button>
        </div>

        <div className="tab-strip" role="group" aria-label="Filter by shortlist status">
          <button
            type="button"
            className="tab-chip"
            aria-pressed={tierFilter === 'all'}
            onClick={() => setTierFilter('all')}
          >
            All Statuses
          </button>
          <button
            type="button"
            className="tab-chip"
            aria-pressed={tierFilter === 'shortlist'}
            onClick={() => setTierFilter('shortlist')}
          >
            Winner &amp; Runner-Ups ({shortlistCount})
          </button>
          <button
            type="button"
            className="tab-chip"
            aria-pressed={tierFilter === 'reserves'}
            onClick={() => setTierFilter('reserves')}
          >
            Reserves &amp; Bolt-On ({reservesCount})
          </button>
          <button
            type="button"
            className="tab-chip"
            aria-pressed={tierFilter === 'excluded'}
            onClick={() => setTierFilter('excluded')}
          >
            Gated / Eliminated ({excludedCount})
          </button>
        </div>
      </div>

      {/* COURSE CARDS */}
      <div
        className="mono"
        style={{
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          fontSize: '0.72rem',
          color: 'var(--ink-muted)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        <span>
          Showing {visible.length} of {COURSE_PATHWAYS.length}
        </span>
        <span>· Verified {PLAN_META.deepDiveVerifiedDisplay}</span>
      </div>

      {visible.length === 0 ? (
        <section className="card empty-state" role="status" aria-live="polite">
          <div className="mono" style={{ color: 'var(--accent-ochre)' }}>
            NO MATCHES
          </div>
          <h2 style={{ fontSize: '1.15rem' }}>No courses match these filters</h2>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
            {query.trim() ? `Nothing matches “${query.trim()}”. ` : ''}
            Clear the search or filters to see all {COURSE_PATHWAYS.length} pathways.
          </p>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setQuery('');
              setBucketFilter('all');
              setTierFilter('all');
            }}
          >
            Clear filters
          </button>
        </section>
      ) : (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }} aria-label="Evaluated TAFE pathways">
        {visible.map((c) => {
          const isExpanded = expandedId === c.id;
          const globalRank = ranked.findIndex((x) => x.id === c.id) + 1;
          const deep = COURSE_DEEP_DIVES[c.id];
          return (
            <article
              key={c.id}
              className={`course-card ${c.tier === 'winner' ? 'is-winner' : ''} ${
                isExpanded ? 'is-expanded' : ''
              }`}
              style={{ '--score-pct': `${Math.round(c.computedScore)}%` } as CSSProperties}
            >
              <div className="course-head">
                <div className="score-box">
                  <span className="score-num mono">{c.computedScore}</span>
                  <span className="score-denom mono">/100</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                      #{globalRank} · {c.id}
                    </span>
                    <span className={`badge ${tierBadgeClass(c.tier)}`}>{c.tierLabel}</span>
                    <span className="badge badge-neutral mono">{c.gate}</span>
                    <span className="badge badge-neutral">{c.bucketLabel}</span>
                  </div>
                  <h2 style={{ fontSize: '1.08rem' }}>
                    {c.name}{' '}
                    <span className="mono" style={{ fontSize: '0.9rem', color: 'var(--accent-ochre)' }}>
                      ({c.code})
                    </span>
                  </h2>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    {c.provider} · {c.campus} · Year 3–5:{' '}
                    <strong className="mono" style={{ color: 'var(--ink-primary)' }}>
                      {c.year3to5Salary}
                    </strong>
                  </div>
                </div>

                <div
                  className="course-head-right"
                  style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                >
                  <span
                    className={`badge mono ${
                      c.meetsBenchmark === 'Yes'
                        ? 'badge-ok'
                        : c.meetsBenchmark === 'Borderline'
                          ? 'badge-warn'
                          : 'badge-danger'
                    }`}
                  >
                    $100k+ {c.meetsBenchmark.toUpperCase()}
                  </span>
                  <button
                    type="button"
                    className="course-toggle"
                    aria-expanded={isExpanded}
                    aria-controls={`course-body-${c.id}`}
                    aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${c.name} details`}
                    onClick={() => setExpandedId(isExpanded ? '' : c.id)}
                  >
                    <ChevronDownIcon
                      size={18}
                      style={{
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 160ms ease',
                        color: 'var(--ink-muted)',
                      }}
                    />
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="course-body" id={`course-body-${c.id}`}>
                  {/* D1 - D5 SCORE BARS */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {RUBRIC_DIMENSIONS.map((dim) => {
                      const raw = c.scores[dim.key];
                      const pct = Math.round((raw / dim.maxRaw) * 100);
                      const fillClass =
                        pct >= 80 ? 'ok' : pct >= 60 ? '' : pct >= 45 ? 'info' : 'danger';
                      return (
                        <div className="bar-row" key={dim.key}>
                          <span style={{ color: 'var(--ink-secondary)' }}>{dim.label}</span>
                          <div className="bar-track">
                            <div className={`bar-fill ${fillClass}`} style={{ width: `${pct}%` }} />
                          </div>
                          <span className="mono" style={{ textAlign: 'right', fontWeight: 600 }}>
                            {raw}/{dim.maxRaw}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* DETAILS GRID */}
                  <div className="grid-2">
                    <div className="callout">
                      <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                        2027 INTAKE, DURATION &amp; COMMUTE
                      </div>
                      <p style={{ marginTop: 4 }}>
                        <strong>Intake:</strong> {c.intake2027}
                      </p>
                      <p style={{ marginTop: 4 }}>
                        <strong>Duration / Mode:</strong> {c.duration} · {c.delivery}
                      </p>
                      <p style={{ marginTop: 4 }}>
                        <strong>From Inner-South:</strong> {c.commuteSummary}
                      </p>
                    </div>
                    <div className="callout">
                      <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                        FUNDING, CASHFLOW &amp; SALARY
                      </div>
                      <p style={{ marginTop: 4 }}>
                        <strong>Funding:</strong> {c.freeTafeStatus}
                      </p>
                      <p style={{ marginTop: 4 }}>
                        <strong>Fees:</strong> {c.tuitionSummary}
                      </p>
                      <p style={{ marginTop: 4 }}>
                        <strong>Cashflow:</strong> {c.cashflowReality}
                      </p>
                      <p style={{ marginTop: 4 }}>
                        <strong>Salaries:</strong> Year 1 {c.year1Salary} → Year 3–5 {c.year3to5Salary}
                      </p>
                    </div>
                  </div>

                  <div className="callout">
                    <p>
                      <strong style={{ color: 'var(--ink-primary)' }}>Strategic Verdict:</strong>{' '}
                      {c.whyRankedHere}
                    </p>
                    <p style={{ marginTop: 6 }}>
                      <strong style={{ color: 'var(--ink-primary)' }}>JSA / VIC Demand:</strong>{' '}
                      {c.jsaDemandSignal}
                    </p>
                    {c.pickInsteadTrigger && (
                      <p style={{ marginTop: 6, color: 'var(--accent-ochre)' }}>
                        <strong>Decision Trigger:</strong> {c.pickInsteadTrigger}
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {c.urls.map((u) => (
                      <a
                        key={u.url}
                        className="btn btn-sm"
                        href={u.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {u.label}
                        <ExternalLinkIcon size={13} />
                      </a>
                    ))}
                  </div>

                  {deep && (
                    <div className="callout" style={{ marginTop: 4 }}>
                      <div
                        className="mono"
                        style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}
                      >
                        DEEP DIVE — VERIFIED {PLAN_META.deepDiveVerifiedDisplay}
                      </div>
                      <p style={{ marginTop: 6 }}>
                        <strong>{deep.headline}</strong>
                      </p>
                      {deep.structure && (
                        <p style={{ marginTop: 8 }}>
                          <strong>Structure:</strong> {deep.structure}
                        </p>
                      )}
                      {deep.delivery && (
                        <p style={{ marginTop: 6 }}>
                          <strong>Delivery:</strong> {deep.delivery}
                        </p>
                      )}
                      {deep.fees && deep.fees.length > 0 && (
                        <div style={{ marginTop: 8 }}>
                          <strong>Fees &amp; funding</strong>
                          <ul style={{ marginTop: 4 }}>
                            {deep.fees.map((f) => (
                              <li key={f}>{f}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {deep.timeline && deep.timeline.length > 0 && (
                        <div style={{ marginTop: 8 }}>
                          <strong>2027 timeline</strong>
                          <ul style={{ marginTop: 4 }}>
                            {deep.timeline.map((t) => (
                              <li key={t}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {deep.outcomes && deep.outcomes.length > 0 && (
                        <div style={{ marginTop: 8 }}>
                          <strong>Outcomes</strong>
                          <ul style={{ marginTop: 4 }}>
                            {deep.outcomes.map((o) => (
                              <li key={o.role}>
                                {o.role}
                                {o.salary ? ` — ${o.salary}` : ''}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {deep.tips && deep.tips.length > 0 && (
                        <div style={{ marginTop: 8 }}>
                          <strong>Tips &amp; gotchas</strong>
                          <ul style={{ marginTop: 4 }}>
                            {deep.tips.map((t) => (
                              <li key={t}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {deep.unverified && deep.unverified.length > 0 && (
                        <p style={{ marginTop: 8, fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                          <em>Unverified: {deep.unverified.join(' ')}</em>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
        </section>
      )}
    </>
  );
}
