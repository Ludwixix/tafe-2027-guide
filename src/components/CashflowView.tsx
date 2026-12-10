import { PLAN_META } from '../data/planData';
import {
  calculateCashflow,
  type CashflowInputs,
  type CentrelinkMode,
} from '../lib/calculations';
import { AlertTriangleIcon, WalletIcon } from './Icons';

interface Props {
  inputs: CashflowInputs;
  onChange: (next: CashflowInputs) => void;
}

function fmtAud(n: number): string {
  return `$${n.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function CashflowView({ inputs, onChange }: Props) {
  const res = calculateCashflow(inputs);

  const maxChartVal = Math.max(
    res.estimatedWeeklyCombinedGross,
    res.apprenticeElecY1Weekly,
    res.apprenticeHvacY1Weekly,
    1300,
  );

  const bars = [
    {
      label: `Your Stage 1 Plan (${inputs.trackBHoursPerWeek}h Track B + ${
        inputs.centrelinkMode === 'none'
          ? 'No Centrelink'
          : inputs.centrelinkMode === 'jobseeker'
            ? 'JobSeeker'
            : 'Austudy'
      })`,
      value: res.estimatedWeeklyCombinedGross,
      sub: `${fmtAud(res.weeklyCasualGross)} wages + ${fmtAud(res.estimatedWeeklyTaperedSupport)} est. support`,
      color: 'var(--status-ok)',
    },
    {
      label: 'Adult Electrician Apprentice Y1 (MA000025 · 38h FT)',
      value: res.apprenticeElecY1Weekly,
      sub: '$25.87/hr base · 4 years below $33.05/hr floor',
      color: 'var(--status-warn)',
    },
    {
      label: 'Adult HVAC Apprentice Y1–3 (MA000036 · 38h FT)',
      value: res.apprenticeHvacY1Weekly,
      sub: '$27.53/hr base · 4 years below $33.05/hr floor',
      color: 'var(--status-info)',
    },
  ];

  const effectiveConcession =
    inputs.hasHealthCareCard ||
    inputs.centrelinkMode === 'jobseeker' ||
    inputs.centrelinkMode === 'austudy';

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow mono">FAIR WORK 01/07/2026 &amp; SERVICES AUSTRALIA 20/09/2026</div>
          <h1 className="page-title">2027 Cashflow &amp; Out-of-Pocket Simulator</h1>
          <p className="page-desc">
            Model your Stage 1 (<span className="mono">CPP41721</span>, Feb–Jun 2027) weekly cashflow,
            time load, and total cash needed against adult-apprentice award minimums.
          </p>
        </div>
        <span
          className={`badge mono ${
            res.meetsCasualFloor ? 'badge-ok' : 'badge-danger'
          }`}
        >
          {res.meetsCasualFloor
            ? `FLOOR OK ($${inputs.trackBHourlyRate.toFixed(2)}/HR >= $33.05)`
            : `BELOW $33.05/HR FLOOR`}
        </span>
      </div>

      {/* SIMULATOR CONTROLS + LIVE OUTPUTS */}
      <section className="grid-2">
        <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 className="card-title">
            <WalletIcon size={18} />
            Income &amp; Budget Controls
          </h2>

          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: 6 }}>
              Centrelink Income Support Path (Stage 1, 6 months &lt; 12m):
            </div>
            <div className="tab-strip" role="group" aria-label="Centrelink mode">
              {(
                [
                  { id: 'jobseeker', label: 'JobSeeker ($824.90/fn)' },
                  { id: 'austudy', label: 'Austudy Backup ($677.20/fn)' },
                  { id: 'none', label: 'No Centrelink' },
                ] as Array<{ id: CentrelinkMode; label: string }>
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className="tab-chip"
                  aria-pressed={inputs.centrelinkMode === m.id}
                  onClick={() => onChange({ ...inputs, centrelinkMode: m.id })}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="slider-group">
            <div className="slider-label">
              <label htmlFor="cf-hours">Track B Casual Hours / Week (Fri–Sun / non-Bundoora)</label>
              <strong className="mono">{inputs.trackBHoursPerWeek} hrs/wk</strong>
            </div>
            <input
              id="cf-hours"
              type="range"
              min={0}
              max={38}
              step={1}
              value={inputs.trackBHoursPerWeek}
              onChange={(e) =>
                onChange({ ...inputs, trackBHoursPerWeek: Number(e.target.value) })
              }
            />
          </div>

          <div className="slider-group">
            <div className="slider-label">
              <label htmlFor="cf-rate">Track B Casual Hourly Rate (AUD)</label>
              <strong
                className="mono"
                style={{ color: res.meetsCasualFloor ? 'var(--status-ok)' : 'var(--status-danger)' }}
              >
                ${inputs.trackBHourlyRate.toFixed(2)}/hr
              </strong>
            </div>
            <input
              id="cf-rate"
              type="range"
              min={25}
              max={52}
              step={0.05}
              value={inputs.trackBHourlyRate}
              onChange={(e) =>
                onChange({ ...inputs, trackBHourlyRate: Number(e.target.value) })
              }
            />
            <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
              Verified awards: MA000038 Transport <span className="mono">$33.59</span> · MA000084
              Storage <span className="mono">$33.85</span> · MA000020 Labour{' '}
              <span className="mono">$35.55</span> · Fibre/DC <span className="mono">$45–$52</span>
            </div>
          </div>

          <div className="slider-group">
            <div className="slider-label">
              <label htmlFor="cf-ppe">Field PPE &amp; Wet-Weather Kit Budget</label>
              <strong className="mono">${inputs.ppeBudget}</strong>
            </div>
            <input
              id="cf-ppe"
              type="range"
              min={150}
              max={400}
              step={25}
              value={inputs.ppeBudget}
              onChange={(e) => onChange({ ...inputs, ppeBudget: Number(e.target.value) })}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label className="check-row">
              <input
                type="checkbox"
                checked={effectiveConcession}
                disabled={inputs.centrelinkMode !== 'none'}
                onChange={(e) =>
                  onChange({ ...inputs, hasHealthCareCard: e.target.checked })
                }
              />
              <span>
                Commonwealth Health Care Card concession active (
                <strong className="mono">$1,350</strong> vs <span className="mono">$6,750</span>{' '}
                tuition — auto-issued on JobSeeker or Austudy)
              </span>
            </label>
            <label className="check-row">
              <input
                type="checkbox"
                checked={inputs.includeFibreBoltOn}
                onChange={(e) =>
                  onChange({ ...inputs, includeFibreBoltOn: e.target.checked })
                }
              />
              <span>
                Add optional 2-day <span className="mono">ICTCBL322</span> Optical Fibre bolt-on (
                <strong className="mono">+$575</strong>: $550 FST + $25 TITAB)
              </span>
            </label>
            <label className="check-row">
              <input
                type="checkbox"
                checked={inputs.includeFirstAidRenewal}
                onChange={(e) =>
                  onChange({ ...inputs, includeFirstAidRenewal: e.target.checked })
                }
              />
              <span>
                Conditional Stage 2 renewal: <span className="mono">HLTAID011</span> First Aid (
                <strong className="mono">+$150</strong>, only if site-mandated)
              </span>
            </label>
            <label className="check-row">
              <input
                type="checkbox"
                checked={inputs.includeEwpRenewal}
                onChange={(e) => onChange({ ...inputs, includeEwpRenewal: e.target.checked })}
              />
              <span>
                Conditional Stage 2 renewal: <span className="mono">RIIHAN301E</span> EWP &lt;11m (
                <strong className="mono">+$450</strong>, only if site-mandated)
              </span>
            </label>
          </div>
        </article>

        {/* RIGHT COLUMN: LIVE NUMBERS + BAR CHART + TIME LOAD */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="grid-2">
            <div className="card">
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                EST. STAGE 1 WEEKLY GROSS
              </div>
              <div
                className="mono"
                style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--status-ok)', marginTop: 4 }}
              >
                {fmtAud(res.estimatedWeeklyCombinedGross)}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                {fmtAud(res.weeklyCasualGross)} Track B + {fmtAud(res.estimatedWeeklyTaperedSupport)}{' '}
                est. support
              </div>
            </div>

            <div className="card">
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                STAGE 1 CASH NEEDED
              </div>
              <div
                className="mono"
                style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--accent-ochre)', marginTop: 4 }}
              >
                {fmtAud(res.stage1OutOfPocket)}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                {res.weeksToCoverStage1 > 0
                  ? `Covered by ~${res.weeksToCoverStage1.toFixed(1)} wks of casual wages`
                  : 'Set casual hours > 0 to see wage payback'}
              </div>
            </div>
          </div>

          {/* WEEKLY COMPARISON VISUAL */}
          <article className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: 12 }}>
              Weekly Gross Comparison vs. 4-Year Adult Apprenticeships
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {bars.map((b) => {
                const widthPct = Math.min(100, Math.round((b.value / maxChartVal) * 100));
                return (
                  <div key={b.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 8,
                        fontSize: '0.82rem',
                      }}
                    >
                      <span>{b.label}</span>
                      <strong className="mono">{fmtAud(b.value)}/wk</strong>
                    </div>
                    <div className="bar-track" style={{ height: 11 }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${widthPct}%`,
                          background: b.color,
                          borderRadius: 999,
                          transition: 'width 200ms ease',
                        }}
                      />
                    </div>
                    <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>{b.sub}</span>
                  </div>
                );
              })}
            </div>
            <p style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginTop: 10 }}>
              Note: Centrelink taper uses indicative single-rate thresholds for planning. Confirm
              exact fortnightly income-bank rules via Services Australia before enrolment.
            </p>
          </article>

          {/* WEEKLY TIME LOAD METER */}
          <article className="card">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
                marginBottom: 10,
              }}
            >
              <h3 style={{ fontSize: '1rem' }}>Weekly Time Load (Feb–Jun 2027)</h3>
              <span
                className={`badge mono ${
                  res.burnoutRisk === 'sustainable'
                    ? 'badge-ok'
                    : res.burnoutRisk === 'stretched'
                      ? 'badge-warn'
                      : 'badge-danger'
                }`}
              >
                {res.weeklyTotalCommittedHours} HRS/WK · {res.burnoutRisk.toUpperCase()}
              </span>
            </div>
            <div className="bar-track" style={{ height: 14, display: 'flex' }}>
              <div
                style={{ width: `${(16 / 70) * 100}%`, background: 'var(--accent-ochre)' }}
                title="Bundoora Field Station + SUV commute (16h)"
              />
              <div
                style={{ width: `${(13 / 70) * 100}%`, background: 'var(--status-info)' }}
                title="RMIT Online Coursework & CAD/GIS (13h)"
              />
              <div
                style={{
                  width: `${Math.min(100, (inputs.trackBHoursPerWeek / 70) * 100)}%`,
                  background: 'var(--status-ok)',
                }}
                title={`Track B Casual Shifts (${inputs.trackBHoursPerWeek}h)`}
              />
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 12,
                marginTop: 8,
                fontSize: '0.76rem',
                color: 'var(--ink-secondary)',
              }}
            >
              <span>
                <strong className="mono" style={{ color: 'var(--accent-ochre)' }}>
                  16h
                </strong>{' '}
                Bundoora + SUV
              </span>
              <span>
                <strong className="mono" style={{ color: 'var(--status-info)' }}>
                  13h
                </strong>{' '}
                Online CAD/GIS
              </span>
              <span>
                <strong className="mono" style={{ color: 'var(--status-ok)' }}>
                  {inputs.trackBHoursPerWeek}h
                </strong>{' '}
                Track B Shifts
              </span>
            </div>
            {res.burnoutRisk !== 'sustainable' && (
              <div className="callout callout-warn" style={{ marginTop: 10, display: 'flex', gap: 8 }}>
                <AlertTriangleIcon size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Target <strong>15–22 hrs/wk</strong> casual work (44–51 hrs total load) to protect 1
                  full recovery day/week and prevent burnout during Stage 1.
                </span>
              </div>
            )}
          </article>
        </div>
      </section>

      {/* ITEMISED 2027 BUDGET TABLE */}
      <section className="card" aria-label="Itemised 2027 out-of-pocket budget">
        <div className="card-header">
          <h2 className="card-title">Itemised 2027 Out-of-Pocket &amp; VSL Budget</h2>
          <span className="badge badge-info mono">
            STAGE 2 VSL DEFERRED: {fmtAud(res.stage2VslDeferred)} (CAP $19,984)
          </span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Cost Item</th>
                <th scope="col">Stage 1 (CPP41721, Feb–Jun)</th>
                <th scope="col">Stage 2 (CPP50121, Jul 2027+)</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>RMIT Tuition (Skills First)</strong>
                </td>
                <td className="mono">{fmtAud(res.stage1Tuition)}</td>
                <td className="mono">$0.00 upfront (VSL $12,000)</td>
                <td>
                  {effectiveConcession
                    ? 'Concession active ($5,400 saved vs $6,750 standard)'
                    : 'Standard Skills First — confirm Health Care Card to drop to $1,350'}
                </td>
              </tr>
              <tr>
                <td>RMIT Materials Fee</td>
                <td className="mono">$335.00</td>
                <td className="mono">$335.00</td>
                <td>Mandatory lab &amp; surveying materials.</td>
              </tr>
              <tr>
                <td>RMIT SSAF</td>
                <td className="mono">{effectiveConcession ? '$97.90' : '$193.00'}</td>
                <td className="mono">$386.00</td>
                <td>Student Services &amp; Amenities Fee (verify half-yr invoice).</td>
              </tr>
              <tr>
                <td>Bundoora Student Parking Permit</td>
                <td className="mono">$137.50</td>
                <td className="mono">$137.50</td>
                <td>Saves ~2–2.5 hrs/day driving personal vehicle.</td>
              </tr>
              <tr>
                <td>Field PPE &amp; Wet-Weather Kit</td>
                <td className="mono">{fmtAud(inputs.ppeBudget)}</td>
                <td className="mono">$0.00</td>
                <td>Steel-cap boots, hi-vis, rain shell (White Card held).</td>
              </tr>
              <tr>
                <td>Optional ICTCBL322 + TITAB Upgrade</td>
                <td className="mono">{inputs.includeFibreBoltOn ? '$575.00' : '$0.00'}</td>
                <td className="mono">$0.00</td>
                <td>$550 FST North Melbourne (2d) + $25 TITAB upgrade on existing registration.</td>
              </tr>
              <tr>
                <td>Conditional Ticket Renewals</td>
                <td className="mono">$0.00</td>
                <td className="mono">
                  {fmtAud(
                    (inputs.includeFirstAidRenewal ? 150 : 0) +
                      (inputs.includeEwpRenewal ? 450 : 0),
                  )}
                </td>
                <td>Only renew expired HLTAID011 / RIIHAN301E when employer-mandated.</td>
              </tr>
              <tr>
                <td>
                  <strong>Total Non-VSL Cash Required</strong>
                </td>
                <td className="mono">
                  <strong style={{ color: 'var(--accent-ochre)' }}>
                    {fmtAud(res.stage1OutOfPocket)}
                  </strong>
                </td>
                <td className="mono">
                  <strong style={{ color: 'var(--status-info)' }}>
                    {fmtAud(res.stage2OutOfPocket)}
                  </strong>
                </td>
                <td>
                  Plus apply for RMIT Paul Tomkinson Scholarship (up to $10,000/yr) in June 2027.
                  JobSeeker vs. Austudy gap over 26 wks is{' '}
                  <span className="mono">
                    ~${Math.round((PLAN_META.rates2026.jobSeekerFn - PLAN_META.rates2026.austudyFn) * 13)}
                  </span>
                  .
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
