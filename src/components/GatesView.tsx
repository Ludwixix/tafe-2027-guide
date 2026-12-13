import { useState } from 'react';
import { PRE_ENROLMENT_GATES } from '../data/planData';
import { evaluateWorkRefusalGate } from '../lib/calculations';
import {
  AlertTriangleIcon,
  ChevronDownIcon,
  ExternalLinkIcon,
  ShieldCheckIcon,
} from './Icons';

interface Props {
  checkedSubsteps: Record<string, boolean>;
  gateNotes: Record<string, string>;
  onToggleSubstep: (substepId: string) => void;
  onUpdateNote: (gateId: string, note: string) => void;
}

export function GatesView({
  checkedSubsteps,
  gateNotes,
  onToggleSubstep,
  onUpdateNote,
}: Props) {
  // Interactive Work-Refusal Gate Tester state
  const [rate, setRate] = useState(33.85);
  const [empType, setEmpType] = useState<'casual' | 'full-time'>('casual');
  const [isHosp, setIsHosp] = useState(false);
  const [distanceKm, setDistanceKm] = useState(9);
  const [clashesBundoora, setClashesBundoora] = useState(false);

  const verdict = evaluateWorkRefusalGate({
    hourlyRate: rate,
    employmentType: empType,
    isHospitalityOrRsa: isHosp,
    distanceKm,
    clashesWithBundooraDays: clashesBundoora,
  });

  const clearedCount = PRE_ENROLMENT_GATES.filter((g) =>
    g.substeps.every((s) => checkedSubsteps[s.id]),
  ).length;

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow mono">DO NOT PAY TUITION UNTIL ALL 5 CLEAR</div>
          <h1 className="page-title">Pre-Enrolment Verification Gates</h1>
          <p className="page-desc">
            Gates 1–3 by <strong className="mono">15/01/2027</strong>; Gate 4 by{' '}
            <strong className="mono">22/01/2027</strong>; Gate 5 by{' '}
            <strong className="mono">23/01/2027</strong>. Checking every substep automatically marks
            a gate cleared and saves your reference notes locally.
          </p>
        </div>
        <span className={`badge ${clearedCount === 5 ? 'badge-ok' : 'badge-ochre'} mono`}>
          {clearedCount} / 5 GATES CLEARED
        </span>
      </div>

      <div className="gate-progress" aria-label={`${clearedCount} of 5 gates cleared`}>
        <div className="gate-progress-bar" aria-hidden="true">
          <span style={{ width: `${(clearedCount / 5) * 100}%` }} />
        </div>
        <span className="gate-progress-label mono">
          {clearedCount} of 5 gates cleared · each unlocks as you tick every substep
        </span>
      </div>

      <section className="gate-list" aria-label="Five mandatory pre-enrolment gates">
        {PRE_ENROLMENT_GATES.map((gate) => {
          const doneCount = gate.substeps.filter((s) => checkedSubsteps[s.id]).length;
          const isCleared = doneCount === gate.substeps.length;
          const statusLabel = isCleared
            ? 'CLEARED'
            : doneCount > 0
              ? `IN PROGRESS (${doneCount}/${gate.substeps.length})`
              : 'PENDING';

          return (
            <article
              key={gate.id}
              className={`gate-card ${isCleared ? 'is-cleared' : ''}`}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: 10,
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span className="badge badge-neutral mono">GATE {gate.number}</span>
                  <h2 style={{ fontSize: '1.1rem' }}>{gate.title}</h2>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    {gate.deadline}
                  </span>
                  <span
                    className={`badge mono ${
                      isCleared ? 'badge-ok' : doneCount > 0 ? 'badge-warn' : 'badge-ochre'
                    }`}
                  >
                    {statusLabel}
                  </span>
                </div>
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{gate.summary}</p>

              <div className="callout">
                <strong style={{ color: 'var(--ink-primary)' }}>Rule verified (Dec 2026):</strong>{' '}
                {gate.ruleChecked}
              </div>

              <div className="substep-list">
                {gate.substeps.map((sub) => {
                  const checked = Boolean(checkedSubsteps[sub.id]);
                  return (
                    <label
                      key={sub.id}
                      className={`check-row ${checked ? 'checked' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleSubstep(sub.id)}
                      />
                      <span>{sub.text}</span>
                    </label>
                  );
                })}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div style={{ fontSize: '0.8rem', color: 'var(--status-ok)' }}>
                  <strong>Pass Criteria:</strong> {gate.passCriteria}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {gate.links.map((link) => (
                    <a
                      key={link.url}
                      className="btn btn-sm"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <ExternalLinkIcon size={13} />
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor={`note-${gate.id}`}
                  style={{
                    display: 'block',
                    fontSize: '0.75rem',
                    color: 'var(--ink-muted)',
                    marginBottom: 4,
                  }}
                >
                  Verification log / reference number (auto-saved):
                </label>
                <input
                  id={`note-${gate.id}`}
                  type="text"
                  className="note-input"
                  placeholder="e.g., USI PDF saved 11/12/2026 · RTO 88152 withdrawal email received..."
                  value={gateNotes[gate.id] ?? ''}
                  onChange={(e) => onUpdateNote(gate.id, e.target.value)}
                />
              </div>
            </article>
          );
        })}
      </section>

      {/* INTERACTIVE WORK-REFUSAL GATE CHECKER — secondary, so it lives behind a calm toggle */}
      <details className="calm-disclosure">
        <summary>
          <span>Track B Work-Refusal Gate Checker — test a casual or bridge offer</span>
          <ChevronDownIcon size={18} />
        </summary>
        <div className="calm-disclosure-body">
      <section className="card" aria-label="Services Australia Work-Refusal Gate Tester">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              <ShieldCheckIcon size={18} />
              Track B Shift &amp; Work-Refusal Gate Checker
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
              Test any casual or bridge offer before accepting to protect your{' '}
              <span className="mono">$33.05/hr</span> floor, Bundoora lab attendance, and Services
              Australia compliance.
            </p>
          </div>
          <span className={`badge mono ${verdict.passed ? 'badge-ok' : 'badge-danger'}`}>
            {verdict.passed ? 'SAFE TO ACCEPT' : `BLOCKED (${verdict.reasons.length} FLAGS)`}
          </span>
        </div>

        <div className="grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="slider-group">
              <div className="slider-label">
                <label htmlFor="wr-rate">Offered Hourly Rate (AUD)</label>
                <strong className="mono">${rate.toFixed(2)}/hr</strong>
              </div>
              <input
                id="wr-rate"
                type="range"
                min={22}
                max={55}
                step={0.05}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
              />
            </div>

            <div className="slider-group">
              <div className="slider-label">
                <label htmlFor="wr-dist">Distance from Inner-South Melbourne</label>
                <strong className="mono">{distanceKm} km</strong>
              </div>
              <input
                id="wr-dist"
                type="range"
                min={1}
                max={45}
                step={1}
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
              />
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="tab-chip"
                aria-pressed={empType === 'casual'}
                onClick={() => setEmpType('casual')}
              >
                Casual ($33.05/hr floor)
              </button>
              <button
                type="button"
                className="tab-chip"
                aria-pressed={empType === 'full-time'}
                onClick={() => setEmpType('full-time')}
              >
                Full-Time ($26.44/hr NMW)
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <label className="check-row">
              <input
                type="checkbox"
                checked={isHosp}
                onChange={(e) => setIsHosp(e.target.checked)}
              />
              <span>Involves hospitality (bar, café, restaurant, kitchen, or RSA venue)</span>
            </label>
            <label className="check-row">
              <input
                type="checkbox"
                checked={clashesBundoora}
                onChange={(e) => setClashesBundoora(e.target.checked)}
              />
              <span>Shift clashes with the 2 mandatory RMIT Bundoora Field Station lab days</span>
            </label>

            <div
              className={`callout ${verdict.passed ? 'callout-ok' : 'callout-danger'}`}
              style={{ marginTop: 4 }}
              role="status"
              aria-live="polite"
            >
              {verdict.passed ? (
                <div>
                  <strong>Compliant Track B Bridge Shift.</strong> Meets Fair Work{' '}
                  {empType === 'casual' ? '$33.05/hr' : '$26.44/hr'} floor, zero hospitality,
                  Inner-South-viable commute ({distanceKm} km), and clean around Bundoora labs.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <strong style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <AlertTriangleIcon size={15} /> Do NOT commit without resolving:
                  </strong>
                  <ul className="bullet-list" style={{ color: 'inherit' }}>
                    {verdict.reasons.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
        </div>
      </details>
    </>
  );
}
