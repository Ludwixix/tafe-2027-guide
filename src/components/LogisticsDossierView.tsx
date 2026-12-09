import { useRef, useState, type ChangeEvent } from 'react';
import {
  CAMPUS_ROUTES,
  CREDENTIAL_AUDIT,
  RPL_RECORDS,
  SOURCE_DOCS,
  TICKET_BOOKINGS,
  TICKET_OUTLAY,
  type CredentialItem,
} from '../data/planData';
import type { NavigatorState } from '../hooks/usePersistentState';
import { localIsoDate } from '../lib/date';
import {
  DownloadIcon,
  MapPinIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  UploadIcon,
} from './Icons';

interface Props {
  state: NavigatorState;
  onImportState: (imported: unknown) => void;
  onResetProgress: () => void;
}

export function LogisticsDossierView({ state, onImportState, onResetProgress }: Props) {
  const [credFilter, setCredFilter] = useState<'all' | CredentialItem['status']>('all');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const visibleCreds =
    credFilter === 'all'
      ? CREDENTIAL_AUDIT
      : CREDENTIAL_AUDIT.filter((c) => c.status === credFilter);

  function handleExport() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tafe-2027-guide-backup-${localIsoDate()}.json`;
    try {
      document.body.appendChild(a);
      a.click();
    } finally {
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }

  function handleFileSelected(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const ok = window.confirm(
      'Importing a backup overwrites your current checklists, notes and simulator settings. Continue?',
    );
    if (!ok) return;
    const reader = new FileReader();
    reader.onerror = () => window.alert('Import failed: could not read the file.');
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as unknown;
        onImportState(parsed);
      } catch {
        window.alert('Import failed: invalid backup file.');
      }
    };
    reader.readAsText(file);
  }

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow mono">INNER-SOUTH MELBOURNE · CREDENTIAL HYGIENE &amp; RPL</div>
          <h1 className="page-title">Logistics, Credentials &amp; RPL Dossier</h1>
          <p className="page-desc">
            Door-to-door PTV vs. personal vehicle logistics, verified active/expired/never-claim
            truthfulness guardrails, Credit Transfer rules, and local backup controls.
          </p>
        </div>
      </div>

      {/* CAMPUS COMMUTE MATRIX */}
      <section className="card" aria-label="Inner-South Melbourne campus logistics">
        <div className="card-header">
          <h2 className="card-title">
            <MapPinIcon size={18} />
            Campus Commute Matrix from Inner-South Melbourne
          </h2>
          <span className="badge badge-neutral mono">SANDRINGHAM LINE · TRAMS 16/64/78 · PERSONAL VEHICLE</span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Campus &amp; Course</th>
                <th scope="col">Dist.</th>
                <th scope="col">PTV Route</th>
                <th scope="col">personal vehicle &amp; Parking</th>
                <th scope="col">Verdict</th>
              </tr>
            </thead>
            <tbody>
              {CAMPUS_ROUTES.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>{r.campus}</strong>
                    <div style={{ fontSize: '0.77rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                      {r.courses}
                    </div>
                  </td>
                  <td className="mono">{r.distanceKm}</td>
                  <td>{r.ptvRoute}</td>
                  <td>
                    {r.driveRoute}
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 3 }}>
                      {r.parkingCost}
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge mono ${
                        r.verdict === 'VEHICLE'
                          ? 'badge-ochre'
                          : r.verdict === 'PTV'
                            ? 'badge-ok'
                            : 'badge-info'
                      }`}
                    >
                      USE {r.verdict}
                    </span>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                      {r.verdictNote}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* VERIFIED CREDENTIAL GUARDRAIL AUDIT */}
      <section className="card" aria-label="Verified credential and ticket audit">
        <div className="card-header">
          <h2 className="card-title">
            <ShieldCheckIcon size={18} />
            Truthfulness &amp; Credential Guardrail Audit
          </h2>
          <div className="tab-strip" role="group" aria-label="Filter credentials">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'active', label: 'Active' },
                { id: 'verify', label: 'Verify' },
                { id: 'expired', label: 'Expired' },
                { id: 'never-claim', label: 'NEVER Claim' },
              ] as Array<{ id: 'all' | CredentialItem['status']; label: string }>
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                className="tab-chip"
                aria-pressed={credFilter === f.id}
                onClick={() => setCredFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visibleCreds.map((c) => {
            const cls =
              c.status === 'active'
                ? 'badge-ok'
                : c.status === 'verify'
                  ? 'badge-warn'
                  : c.status === 'expired'
                    ? 'badge-neutral'
                    : 'badge-danger';
            return (
              <div
                key={c.id}
                className={`callout ${c.status === 'never-claim' ? 'callout-danger' : ''}`}
                style={{ display: 'flex', flexDirection: 'column', gap: 5 }}
              >
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className={`badge mono ${cls}`}>{c.status.toUpperCase()}</span>
                  <strong style={{ color: 'var(--ink-primary)' }}>{c.name}</strong>
                </div>
                <span>{c.detail}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* TICKETS & TRAINING BOOKING PLAN */}
      <section className="card" aria-label="Melbourne tickets and training booking plan">
        <div className="card-header">
          <h2 className="card-title">
            <ShieldCheckIcon size={18} />
            Melbourne Tickets &amp; Training Booking Plan
          </h2>
          <span className="badge badge-neutral mono">TRACK B · FIELD READINESS · FROM 10/12/2026</span>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', marginTop: -4 }}>
          Five field tickets for telecom/utility/construction work (separate from the 2027 TAFE study
          pathway). Estimated outlay: <strong>{TICKET_OUTLAY.lean}</strong>, or{' '}
          <strong>{TICKET_OUTLAY.full}</strong> with full Austroads TC1+TMI1.
        </p>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Ticket &amp; Unit</th>
                <th scope="col">Provider / Location</th>
                <th scope="col">Cost</th>
                <th scope="col">Status &amp; Notes</th>
              </tr>
            </thead>
            <tbody>
              {TICKET_BOOKINGS.map((t) => {
                const cls =
                  t.status === 'registered' || t.status === 'done'
                    ? 'badge-ok'
                    : t.status === 'blocked'
                      ? 'badge-warn'
                      : 'badge-info';
                return (
                  <tr key={t.id}>
                    <td className="mono" style={{ fontSize: '0.78rem' }}>{t.dateLabel}</td>
                    <td>
                      <strong>{t.ticket}</strong>
                      <div
                        className="mono"
                        style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', marginTop: 2 }}
                      >
                        {t.unit}
                      </div>
                    </td>
                    <td>
                      {t.provider}
                      <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                        {t.location}
                      </div>
                    </td>
                    <td className="mono">{t.cost}</td>
                    <td>
                      <span className={`badge mono ${cls}`}>{t.status.toUpperCase()}</span>
                      <div
                        style={{ fontSize: '0.77rem', color: 'var(--ink-secondary)', marginTop: 4 }}
                      >
                        {t.note}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="callout callout-warn" style={{ marginTop: 12 }}>
          <strong>Before paying for Traffic Control / EWP:</strong> confirm the exact stream and unit
          with the employer. Utilities TTM requires a signed employer letter + current White Card;
          full TC1+TMI1 requires a 20-hour supervised live placement.
        </div>
      </section>

      {/* RPL & CREDIT TRANSFER DOSSIER */}
      <section className="card" aria-label="Credit transfer versus fee-based RPL dossier">
        <div className="card-header">
          <h2 className="card-title">Unit-by-Unit Credit Transfer vs. Fee-Based RPL</h2>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Prior Record</th>
                <th scope="col">Units / Package</th>
                <th scope="col">Transfer Verdict</th>
                <th scope="col">Actionable Guidance</th>
              </tr>
            </thead>
            <tbody>
              {RPL_RECORDS.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>{r.title}</strong>
                    <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                      {r.issued}
                    </div>
                  </td>
                  <td className="mono" style={{ fontSize: '0.78rem' }}>
                    {r.unitsOrCode}
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        r.transferType === 'Free Credit Transfer'
                          ? 'badge-ok'
                          : r.transferType === 'Fee-Based RPL / Gap'
                            ? 'badge-warn'
                            : 'badge-neutral'
                      }`}
                    >
                      {r.transferType}
                    </span>
                  </td>
                  <td>{r.guidance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SOURCE DOCUMENT VAULT & PROGRESS BACKUP */}
      <section className="grid-2">
        <article className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>
            Verified Research Vault (/Users/s/2027)
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {SOURCE_DOCS.map((doc) => (
              <div
                key={doc.file}
                className="callout"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div>
                  <div className="mono" style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
                    {doc.file}
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--ink-secondary)' }}>{doc.title}</div>
                </div>
                <span className="badge badge-neutral mono">{doc.size}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 className="card-title">Backup &amp; Privacy Controls</h2>
          <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
            All gate checklists, reference notes, timeline progress, and simulator sliders stay{' '}
            <strong>100% local in your browser</strong> (<code>localStorage</code>) — zero cloud tracking or
            external upload. Export a JSON snapshot anytime.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={handleExport}>
              <DownloadIcon size={15} />
              Export Progress JSON
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => fileInputRef.current?.click()}
            >
              <UploadIcon size={15} />
              Import Backup
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleFileSelected}
              style={{ display: 'none' }}
            />
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                if (window.confirm('Reset all checklists, notes and simulator settings to baseline?')) {
                  onResetProgress();
                }
              }}
            >
              <RotateCcwIcon size={15} />
              Reset Checklists
            </button>
          </div>
          <div className="callout callout-warn">
            <strong>Repo Privacy Reminder:</strong> This repository holds personal Centrelink,
            TITAB (<span className="mono">existing registration</span>), and career details. If you push to GitHub,
            always create a <strong>private</strong> repository (`gh repo create --private`).
          </div>
        </article>
      </section>
    </>
  );
}
