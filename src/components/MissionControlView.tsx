import {
  CONTINGENCY_SCENARIOS,
  KEY_DATES,
  PLAN_META,
  PRE_ENROLMENT_GATES,
  TIMELINE_MILESTONES,
  type ContingencyScenario,
} from '../data/planData';
import { daysBetween } from '../lib/calculations';
import { localIsoDate } from '../lib/date';
import {
  ArrowRightIcon,
  CompassIcon,
  ExternalLinkIcon,
  ShieldCheckIcon,
} from './Icons';

export type ViewId = 'mission' | 'gates' | 'timeline' | 'compare' | 'cashflow' | 'dossier' | 'apply';

interface Props {
  checkedSubsteps: Record<string, boolean>;
  completedMilestones: Record<string, boolean>;
  activeScenario: ContingencyScenario['id'];
  onSelectScenario: (id: ContingencyScenario['id']) => void;
  onNavigate: (view: ViewId) => void;
}

export function MissionControlView({
  checkedSubsteps,
  completedMilestones,
  activeScenario,
  onSelectScenario,
  onNavigate,
}: Props) {
  const clearedGates = PRE_ENROLMENT_GATES.filter((g) =>
    g.substeps.every((s) => checkedSubsteps[s.id]),
  ).length;
  const totalSubsteps = PRE_ENROLMENT_GATES.reduce((acc, g) => acc + g.substeps.length, 0);
  const doneSubsteps = PRE_ENROLMENT_GATES.reduce(
    (acc, g) => acc + g.substeps.filter((s) => checkedSubsteps[s.id]).length,
    0,
  );
  const doneMilestones = TIMELINE_MILESTONES.filter((m) => completedMilestones[m.id]).length;

  const readinessPct = Math.round(
    ((doneSubsteps / Math.max(1, totalSubsteps)) * 0.6 +
      (doneMilestones / Math.max(1, TIMELINE_MILESTONES.length)) * 0.4) *
      100,
  );

  // Determine single highest-priority next action
  const nextGate = PRE_ENROLMENT_GATES.find((g) =>
    g.substeps.some((s) => !checkedSubsteps[s.id]),
  );
  const nextMilestone = TIMELINE_MILESTONES.find((m) => !completedMilestones[m.id]);

  const scenario =
    CONTINGENCY_SCENARIOS.find((s) => s.id === activeScenario) ?? CONTINGENCY_SCENARIOS[0];

  const todayIso = localIsoDate();
  const refIso = todayIso >= PLAN_META.anchorDate ? todayIso : PLAN_META.anchorDate;

  const ringRadius = 56;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - readinessPct / 100);

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow mono">2027 CAREER COMPASS · INNER-SOUTH MELBOURNE</div>
          <h1 className="page-title">Mission Control</h1>
          <p className="page-desc">
            Your step-by-step guide from <strong>08/12/2026</strong> into RMIT{' '}
            <span className="mono">CPP41721 → CPP50121</span> Surveying, with live pre-enrolment
            gates, cashflow protection, and Track A offer fallback triggers.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('gates')}
          >
            <ShieldCheckIcon size={16} />
            Open Pre-Enrolment Gates ({clearedGates}/5)
          </button>
          <a
            className="btn"
            href="https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/certificates/certificate-iv-in-surveying-and-spatial-information-services-c4417"
            target="_blank"
            rel="noopener noreferrer"
          >
            RMIT Direct C4417
            <ExternalLinkIcon size={15} />
          </a>
        </div>
      </div>

      {/* NEXT ACTION SPOTLIGHT */}
      <section className="spotlight-bar" aria-label="Next priority action">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxWidth: '72ch' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-ochre mono">NEXT ACTION NOW</span>
            {nextGate ? (
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                Gate {nextGate.number} · {nextGate.deadline}
              </span>
            ) : nextMilestone ? (
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                {nextMilestone.dateLabel}
              </span>
            ) : null}
          </div>
          <strong style={{ fontSize: '1rem' }}>
            {nextGate
              ? `Gate ${nextGate.number}: ${nextGate.title}`
              : nextMilestone
                ? nextMilestone.title
                : 'All 5 Pre-Enrolment Gates & 12 Milestones Complete'}
          </strong>
          <span style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
            {nextGate
              ? nextGate.summary
              : nextMilestone
                ? nextMilestone.action
                : 'Every verified 2027 step has been checked off.'}
          </span>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate(nextGate ? 'gates' : 'timeline')}
        >
          {nextGate ? `Work Gate ${nextGate.number}` : 'Open Timeline'}
          <ArrowRightIcon size={15} />
        </button>
      </section>

      {/* HERO SPEC SHEET + AZIMUTH READINESS COMPASS */}
      <section className="hero-grid">
        <article className="card card-accent">
          <div className="card-header">
            <div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                <span className="badge badge-ochre mono">#1 WINNER · 84/100</span>
                <span className="badge badge-ok">GENUINE NON-IT PIVOT</span>
                <span className="badge badge-info mono">DIRECT TAFE</span>
              </div>
              <h2 style={{ fontSize: '1.35rem' }}>
                CPP41721 Cert IV Surveying &amp; Spatial → CPP50121 Diploma of Surveying
              </h2>
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: 14 }}>
            <div className="callout">
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                PROVIDER &amp; 2027 INTAKE
              </div>
              <div style={{ fontWeight: 600, marginTop: 3 }}>
                RMIT University (Plan C4417 → C5416)
              </div>
              <div style={{ fontSize: '0.82rem', marginTop: 4 }}>
                Sem 1 starts <strong className="mono">08/02/2027</strong> · Orientation{' '}
                <span className="mono">01–05/02/2027</span> · 2d/wk Bundoora Field Station
                (25–45m SUV) + 2d/wk online.
              </div>
            </div>
            <div className="callout">
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                FUNDING &amp; SALARY ARC
              </div>
              <div style={{ fontWeight: 600, marginTop: 3 }}>
                Skills First ($1,350 conc. / $6,750 std) + VSL ($12k)
              </div>
              <div style={{ fontSize: '0.82rem', marginTop: 4 }}>
                Preserves Free TAFE limit. Year 1 <strong className="mono">$75k–$95k</strong> →
                Years 2–4 <strong className="mono">$95k–$130k+</strong> (Surveyors ANZSCO 232212
                National Shortage).
              </div>
            </div>
          </div>

          <ul className="bullet-list" style={{ marginBottom: 14 }}>
            <li>
              <strong>High stickability:</strong> Outdoor precision gear (Total Stations, GNSS,
              laser scanning) + CAD/Python processing — zero L1/L2 ticket queues and zero 4-year{' '}
              <span className="mono">$25.87–$28.90/hr</span> apprentice wage cut.
            </li>
            <li>
              <strong>Cashflow protected:</strong> 3 days/wk open for{' '}
              <span className="mono">&gt;= $33.85/hr</span> local Track B shifts;{' '}
              <span className="mono">DSS 3.11.3.10</span> JobSeeker (<span className="mono">$824.90/fn</span>{' '}
              discretionary) with Austudy (<span className="mono">$677.20/fn</span> + automatic
              Health Care Card) backup locking the <span className="mono">$1,350</span> rate.
            </li>
            <li>
              <strong>Optional tactical bolt-on:</strong> 2-day <span className="mono">$550</span>{' '}
              <span className="mono">ICTCBL322</span> Optical Fibre (FST North Melbourne +{' '}
              <span className="mono">$25</span> TITAB) <em>only</em> if a Track A offer or fibre casual
              bridge shifts advance.
            </li>
          </ul>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-sm" onClick={() => onNavigate('compare')}>
              Compare All 12 Pathways
            </button>
            <button type="button" className="btn btn-sm" onClick={() => onNavigate('cashflow')}>
              Simulate Cashflow &amp; Budget
            </button>
            <button type="button" className="btn btn-sm" onClick={() => onNavigate('dossier')}>
              Commute &amp; RPL Dossier
            </button>
          </div>
        </article>

        <aside className="card compass-card" aria-label="2027 Enrolment Readiness">
          <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--ink-muted)' }}>
            ENROLMENT READINESS AZIMUTH
          </div>
          <svg className="compass-svg" viewBox="0 0 140 140" role="img" aria-label={`Readiness ${readinessPct}%`}>
            <circle
              cx="70"
              cy="70"
              r="65"
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <line x1="70" y1="2" x2="70" y2="10" stroke="var(--accent-ochre)" strokeWidth="2" />
            <line x1="70" y1="130" x2="70" y2="138" stroke="var(--border-control)" strokeWidth="1.5" />
            <line x1="2" y1="70" x2="10" y2="70" stroke="var(--border-control)" strokeWidth="1.5" />
            <line x1="130" y1="70" x2="138" y2="70" stroke="var(--border-control)" strokeWidth="1.5" />
            <circle
              cx="70"
              cy="70"
              r={ringRadius}
              fill="none"
              stroke="var(--bg-inset)"
              strokeWidth="10"
            />
            <circle
              cx="70"
              cy="70"
              r={ringRadius}
              fill="none"
              stroke={readinessPct === 100 ? 'var(--status-ok)' : 'var(--accent-ochre)'}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={ringCirc}
              strokeDashoffset={ringOffset}
              transform="rotate(-90 70 70)"
              style={{ transition: 'stroke-dashoffset 280ms ease' }}
            />
            <text
              x="70"
              y="66"
              textAnchor="middle"
              fill="var(--ink-primary)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="24"
              fontWeight="700"
            >
              {readinessPct}%
            </text>
            <text
              x="70"
              y="84"
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontFamily="IBM Plex Sans, sans-serif"
              fontSize="10"
              fontWeight="600"
            >
              READY FOR FEB 2027
            </text>
          </svg>
          <div
            style={{
              width: '100%',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 8,
              textAlign: 'left',
            }}
          >
            <div className="callout" style={{ padding: '9px 11px' }}>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
                GATES
              </div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                {clearedGates} / 5
              </div>
            </div>
            <div className="callout" style={{ padding: '9px 11px' }}>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
                MILESTONES
              </div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                {doneMilestones} / {TIMELINE_MILESTONES.length}
              </div>
            </div>
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
            Progress saves automatically in your browser.
          </div>
        </aside>
      </section>

      {/* 4 KEY DATE COUNTDOWNS */}
      <section className="grid-4" aria-label="2027 critical deadlines">
        {KEY_DATES.map((d) => {
          const days = daysBetween(refIso, d.iso);
          return (
            <div className="countdown-tile" key={d.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                  {d.dateDisplay}
                </span>
                <span className={`badge ${days <= 45 ? 'badge-warn' : 'badge-info'} mono`}>
                  {days >= 0 ? `${days}d` : 'PAST'}
                </span>
              </div>
              <div className="countdown-label">{d.label}</div>
              <div className="countdown-detail">{d.detail}</div>
            </div>
          );
        })}
      </section>

      {/* INTERACTIVE TRACK A OFFER CONTINGENCY ROUTER */}
      <section className="card" aria-label="Track A offer contingency router">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              <CompassIcon size={18} />
              Track A Offer Contingency Router
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
              Select your current situation to see the exact playbook:
            </p>
          </div>
        </div>

        <div className="tab-strip" role="group" aria-label="Contingency scenario selector">
          {CONTINGENCY_SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              className="tab-chip"
              aria-pressed={activeScenario === s.id}
              onClick={() => onSelectScenario(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div
          className="callout"
          style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span className="badge badge-ochre mono">{scenario.window}</span>
            <span className="badge badge-info">{scenario.feeRisk}</span>
          </div>
          <h3 style={{ fontSize: '1.05rem', color: 'var(--ink-primary)' }}>{scenario.headline}</h3>
          <p style={{ fontSize: '0.87rem', color: 'var(--ink-secondary)' }}>
            {scenario.primaryAction}
          </p>
          <ul className="bullet-list">
            {scenario.steps.map((st, idx) => (
              <li key={idx}>{st}</li>
            ))}
          </ul>
          <div
            style={{
              paddingTop: 8,
              borderTop: '1px solid var(--border-subtle)',
              fontSize: '0.82rem',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              flexWrap: 'wrap',
            }}
          >
            <strong style={{ color: 'var(--ink-primary)' }}>Study Route:</strong>
            <span className="mono" style={{ color: 'var(--accent-ochre)' }}>
              {scenario.recommendedStudyPath}
            </span>
          </div>
        </div>

      </section>
    </>
  );
}
