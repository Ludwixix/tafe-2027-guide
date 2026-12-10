import { PHASES, PLAN_TASKS, type PlanTask, type TaskStatus } from '../data/applicationPlan';
import { CalendarIcon, ExternalLinkIcon, ShieldCheckIcon } from './Icons';

const STATUS_LABEL: Record<TaskStatus, string> = {
  done: 'DONE',
  'in-progress': 'IN PROGRESS',
  todo: 'TO DO',
  blocked: 'BLOCKED',
};

function statusClass(status: TaskStatus): string {
  switch (status) {
    case 'done':
      return 'badge-ok';
    case 'in-progress':
      return 'badge-info';
    case 'blocked':
      return 'badge-warn';
    default:
      return 'badge-neutral';
  }
}

export function ApplicationPlanView() {
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow mono">CLEAR-CUT COURSE APPLICATION PLAN · CPP41721 → CPP50121</div>
          <h1 className="page-title">Application Plan &amp; Checklist</h1>
          <p className="page-desc">
            A dated, phase-by-phase checklist for applying to the RMIT Surveying pathway — from
            evidence and application through enrolment, funding, start and field tickets.
          </p>
        </div>
        <span className="badge badge-neutral mono">{PLAN_TASKS.length} ITEMS</span>
      </div>

      <section className="card" aria-label="How to use this checklist">
        <div className="card-header">
          <h2 className="card-title">
            <ShieldCheckIcon size={18} />
            How to use it
          </h2>
        </div>
        <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: -4 }}>
          Work top to bottom. Dates are the verified 2027 RMIT/Skills First milestones; confirm fees
          and intake details on the official pages before paying.
        </p>
      </section>

      {PHASES.map((phase) => {
        const tasks = PLAN_TASKS.filter((t) => t.phase === phase.id);
        if (tasks.length === 0) return null;
        return (
          <section className="card" key={phase.id} aria-label={phase.label}>
            <div className="card-header">
              <h2 className="card-title">
                <CalendarIcon size={18} />
                {phase.label}
              </h2>
              <span className="badge badge-neutral mono">{tasks.length} ITEMS</span>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: -4 }}>
              {phase.blurb}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {tasks.map((task: PlanTask) => (
                <div
                  key={task.id}
                  className="callout"
                  style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <strong style={{ color: 'var(--ink-primary)' }}>{task.title}</strong>
                    <span className={`badge mono ${statusClass(task.status)}`}>
                      {STATUS_LABEL[task.status]}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{task.detail}</p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                    {task.due && (
                      <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                        DUE: {task.due}
                      </span>
                    )}
                    {task.link && (
                      <a
                        className="btn btn-sm"
                        href={task.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {task.link.label}
                        <ExternalLinkIcon size={13} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
