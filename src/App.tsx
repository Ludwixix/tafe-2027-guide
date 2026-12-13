import { useCallback, useEffect, useRef, useState } from 'react';
import { ApplicationPlanView } from './components/ApplicationPlanView';
import { CashflowView } from './components/CashflowView';
import { ComparatorView } from './components/ComparatorView';
import { GatesView } from './components/GatesView';
import { FreshnessBanner } from './components/FreshnessBanner';
import {
  CalendarIcon,
  ClipboardIcon,
  CompassIcon,
  MapPinIcon,
  MoonIcon,
  ShieldCheckIcon,
  SlidersIcon,
  SunIcon,
  WalletIcon,
} from './components/Icons';
import { LogisticsDossierView } from './components/LogisticsDossierView';
import { MissionControlView, type ViewId } from './components/MissionControlView';
import { TimelineView } from './components/TimelineView';
import { PLAN_META, PRE_ENROLMENT_GATES, TIMELINE_MILESTONES } from './data/planData';
import {
  DEFAULT_STATE,
  sanitizeNavigatorState,
  useNavigatorState,
} from './hooks/usePersistentState';
import { daysBetween } from './lib/calculations';
import { localIsoDate } from './lib/date';

const NAV_ITEMS: Array<{
  id: ViewId;
  label: string;
  shortLabel: string;
  keyHint: string;
  Icon: typeof CompassIcon;
}> = [
  { id: 'mission', label: 'Mission Control', shortLabel: 'Guide', keyHint: '1', Icon: CompassIcon },
  { id: 'gates', label: 'Pre-Enrolment Gates', shortLabel: 'Gates', keyHint: '2', Icon: ShieldCheckIcon },
  { id: 'timeline', label: '2027 Timeline', shortLabel: 'Timeline', keyHint: '3', Icon: CalendarIcon },
  { id: 'compare', label: '12-Course Matrix', shortLabel: 'Courses', keyHint: '4', Icon: SlidersIcon },
  { id: 'cashflow', label: 'Cashflow & Budget', shortLabel: 'Budget', keyHint: '5', Icon: WalletIcon },
  { id: 'dossier', label: 'Logistics & RPL', shortLabel: 'Dossier', keyHint: '6', Icon: MapPinIcon },
  { id: 'apply', label: 'Application Plan', shortLabel: 'Apply', keyHint: '7', Icon: ClipboardIcon },
];

export function App() {
  const { state, setState } = useNavigatorState();
  const [view, setView] = useState<ViewId>('mission');
  const [toast, setToast] = useState<string>('');
  const mainRef = useRef<HTMLElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const match = NAV_ITEMS.find((item) => item.keyHint === e.key);
      if (match) {
        if (e.repeat) return;
        setView(match.id);
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        requestAnimationFrame(() => mainRef.current?.focus());
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Escape leaves focus mode — always give an obvious way back out (ADHD wayfinding).
  useEffect(() => {
    if (!state.focus) return;
    function onEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setState((prev) => ({ ...prev, focus: false }));
    }
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [state.focus, setState]);

  const clearedGates = PRE_ENROLMENT_GATES.filter((g) =>
    g.substeps.every((s) => state.checkedSubsteps[s.id]),
  ).length;
  const doneMilestones = TIMELINE_MILESTONES.filter(
    (m) => state.completedMilestones[m.id],
  ).length;

  const todayIso = localIsoDate();
  const refIso = todayIso >= PLAN_META.anchorDate ? todayIso : PLAN_META.anchorDate;
  const daysToStart = daysBetween(refIso, '2027-02-08');

  const navigate = (next: ViewId) => {
    setView(next);
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    requestAnimationFrame(() => mainRef.current?.focus());
  };

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const toggleCalm = () => setState((prev) => ({ ...prev, calm: !prev.calm }));
  const toggleFocus = () => setState((prev) => ({ ...prev, focus: !prev.focus }));

  const toggleSubstep = (substepId: string) => {
    setState((prev) => ({
      ...prev,
      checkedSubsteps: {
        ...prev.checkedSubsteps,
        [substepId]: !prev.checkedSubsteps[substepId],
      },
    }));
  };

  const updateGateNote = (gateId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      gateNotes: { ...prev.gateNotes, [gateId]: note },
    }));
  };

  const toggleMilestone = (id: string) => {
    setState((prev) => ({
      ...prev,
      completedMilestones: {
        ...prev.completedMilestones,
        [id]: !prev.completedMilestones[id],
      },
    }));
  };

  const handleImport = (imported: unknown) => {
    setState((prev) => sanitizeNavigatorState(imported, prev));
    showToast('Progress backup imported.');
  };

  const handleReset = () => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
    }));
    showToast('Checklists and simulator reset to baseline.');
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="app-shell">
        <aside className="rail" aria-label="Primary navigation">
          <div className="brand">
            <div className="brand-eyebrow mono">
              <CompassIcon size={14} />
              FIELD GUIDE 2027
            </div>
            <div className="brand-title">VIC TAFE Navigator</div>
            <div className="brand-sub">{PLAN_META.region}</div>
          </div>

          <nav className="rail-nav">
            {NAV_ITEMS.map(({ id, label, keyHint, Icon }) => {
              const badge =
                id === 'gates'
                  ? `${clearedGates}/5`
                  : id === 'timeline'
                    ? `${doneMilestones}/${TIMELINE_MILESTONES.length}`
                    : keyHint;
              return (
                <button
                  key={id}
                  type="button"
                  className="nav-btn"
                  aria-current={view === id ? 'page' : undefined}
                  onClick={() => navigate(id)}
                >
                  <span className="nav-btn-left">
                    <Icon size={17} />
                    <span>{label}</span>
                  </span>
                  <span className="nav-pill mono">{badge}</span>
                </button>
              );
            })}
          </nav>

          <div className="rail-kpi">
            <div className="rail-kpi-row">
              <span>Target Start</span>
              <strong className="mono">08/02/2027</strong>
            </div>
            <div className="rail-kpi-row">
              <span>Countdown</span>
              <strong className="mono" style={{ color: 'var(--accent-ochre)' }}>
                {daysToStart >= 0 ? `${daysToStart} days` : 'Started'}
              </strong>
            </div>
            <div className="rail-kpi-row">
              <span>#1 Course</span>
              <strong className="mono">CPP41721</strong>
            </div>
            <div className="rail-kpi-row">
              <span>Casual Floor</span>
              <strong className="mono">$33.05/hr</strong>
            </div>
          </div>

          <div className="rail-footer">
            <button
              type="button"
              className="btn btn-sm"
              style={{ flex: 1 }}
              onClick={toggleTheme}
              aria-label={`Switch to ${state.theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {state.theme === 'dark' ? <SunIcon size={14} /> : <MoonIcon size={14} />}
              {state.theme === 'dark' ? 'Light Sheet' : 'Field Night'}
            </button>
          </div>
        </aside>

        <div className="main-col">
          <header className="topbar">
            <div className="coord-strip mono">
              <span className="coord-dot" aria-hidden="true" />
              <span>{PLAN_META.coordinates}</span>
              <span>·</span>
              <span>RMIT CPP41721 → CPP50121</span>
              <span>·</span>
              <span>VERIFIED {PLAN_META.anchorDisplay}</span>
            </div>
            <div className="topbar-actions">
              <span className="badge badge-ochre mono">GATES {clearedGates}/5</span>
              <button
                type="button"
                className={`btn btn-sm ${state.calm ? 'btn-primary' : 'btn-ghost'}`}
                onClick={toggleCalm}
                aria-pressed={state.calm}
                aria-label={
                  state.calm
                    ? 'Calm mode is on — switch to vivid motion'
                    : 'Switch to calm, low-distraction mode'
                }
                title="Calm mode: quiet the scenery and motion (ADHD-friendly)"
              >
                <SlidersIcon size={15} /> {state.calm ? 'Calm' : 'Vivid'}
              </button>
              <button
                type="button"
                className={`btn btn-sm ${state.focus ? 'btn-primary' : 'btn-ghost'}`}
                onClick={toggleFocus}
                aria-pressed={state.focus}
                aria-label={
                  state.focus ? 'Focus mode is on — exit focus' : 'Enter focus mode'
                }
                title="Focus mode: hide scenery and side metrics, keep only the task"
              >
                <CompassIcon size={15} /> {state.focus ? 'Exit focus' : 'Focus'}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={toggleTheme}
                aria-label={`Switch to ${state.theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {state.theme === 'dark' ? <SunIcon size={15} /> : <MoonIcon size={15} />}
              </button>
            </div>
          </header>

          <main id="main-content" ref={mainRef} tabIndex={-1} className="content-wrap">
            <FreshnessBanner todayIso={todayIso} />
            {view === 'mission' && (
              <MissionControlView
                checkedSubsteps={state.checkedSubsteps}
                completedMilestones={state.completedMilestones}
                activeScenario={state.activeScenario}
                onSelectScenario={(id) =>
                  setState((prev) => ({ ...prev, activeScenario: id }))
                }
                onNavigate={navigate}
              />
            )}

            {view === 'gates' && (
              <GatesView
                checkedSubsteps={state.checkedSubsteps}
                gateNotes={state.gateNotes}
                onToggleSubstep={toggleSubstep}
                onUpdateNote={updateGateNote}
              />
            )}

            {view === 'timeline' && (
              <TimelineView
                completedMilestones={state.completedMilestones}
                onToggleMilestone={toggleMilestone}
              />
            )}

            {view === 'compare' && (
              <ComparatorView
                weights={state.weights}
                onUpdateWeights={(weights) =>
                  setState((prev) => ({ ...prev, weights }))
                }
              />
            )}

            {view === 'cashflow' && (
              <CashflowView
                inputs={state.cashflow}
                onChange={(cashflow) =>
                  setState((prev) => ({ ...prev, cashflow }))
                }
              />
            )}

            {view === 'dossier' && (
              <LogisticsDossierView
                state={state}
                onImportState={handleImport}
                onResetProgress={handleReset}
              />
            )}

            {view === 'apply' && <ApplicationPlanView />}
          </main>
        </div>
      </div>

      <nav className="mobile-tabs" aria-label="Mobile navigation">
        {NAV_ITEMS.map(({ id, shortLabel, Icon }) => (
          <button
            key={id}
            type="button"
            className="mobile-tab-btn"
            aria-current={view === id ? 'page' : undefined}
            onClick={() => navigate(id)}
          >
            <Icon size={18} />
            <span>{shortLabel}</span>
          </button>
        ))}
      </nav>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}

export default App;
