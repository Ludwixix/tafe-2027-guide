import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ApplicationPlanView } from '../src/components/ApplicationPlanView';
import { CashflowView } from '../src/components/CashflowView';
import { ComparatorView } from '../src/components/ComparatorView';
import { GatesView } from '../src/components/GatesView';
import { LogisticsDossierView } from '../src/components/LogisticsDossierView';
import { MissionControlView } from '../src/components/MissionControlView';
import { TimelineView } from '../src/components/TimelineView';
import { DEFAULT_STATE } from '../src/hooks/usePersistentState';
import { PLAN_META } from '../src/data/planData';

describe('All 6 Navigator Views Render Cleanly', () => {
  it('renders MissionControlView with #1 CPP41721 recommendation and Track A offer router', () => {
    const html = renderToStaticMarkup(
      <MissionControlView
        checkedSubsteps={{}}
        completedMilestones={{}}
        activeScenario="default"
        onSelectScenario={() => {}}
        onNavigate={() => {}}
      />,
    );
    expect(html).toContain('CPP41721');
    expect(html).toContain('CPP50121');
    expect(html).toContain('08/02/2027');
    expect(html).toContain('Track A Offer Contingency Router');
  });

  it('renders GatesView with all 5 mandatory pre-enrolment gates and Work-Refusal Checker', () => {
    const html = renderToStaticMarkup(
      <GatesView
        checkedSubsteps={{}}
        gateNotes={{}}
        onToggleSubstep={() => {}}
        onUpdateNote={() => {}}
      />,
    );
    expect(html).toContain('GATE 1');
    expect(html).toContain('GATE 5');
    expect(html).toContain('Work-Refusal Gate Checker');
    expect(html).toContain('3.11.3.10');
  });

  it('renders TimelineView with Dec 2026 to Dec 2027 verified dates', () => {
    const html = renderToStaticMarkup(
      <TimelineView completedMilestones={{}} onToggleMilestone={() => {}} />,
    );
    expect(html).toContain('09/12/2026');
    expect(html).toContain('15/01/2027');
    expect(html).toContain('Gates 1–3 Cleared');
    expect(html).toContain('08/02/2027');
    expect(html).toContain('24/02/2027');
    expect(html).toContain('31/03/2027');
    expect(html).toContain('12/07/2027');
    expect(html).toContain('Export .ics');
  });

  it('renders ComparatorView with all 12 pathways and sensitivity tuner trigger', () => {
    const html = renderToStaticMarkup(
      <ComparatorView weights={DEFAULT_STATE.weights} onUpdateWeights={() => {}} />,
    );
    expect(html).toContain('CPP41721');
    expect(html).toContain('UEE62122');
    expect(html).toContain('MEM50222');
    expect(html).toContain('UEE22025');
    expect(html).toContain('Tune Rubric Weights');
    expect(html).toContain(`DEEP DIVE — VERIFIED ${PLAN_META.deepDiveVerifiedDisplay}`);
    expect(html).toContain('Search course');
    expect(html).toContain('Bundoora field days');
  });

  it('renders the Application Plan checklist', () => {
    const html = renderToStaticMarkup(<ApplicationPlanView />);
    expect(html).toContain('Application Plan');
    expect(html).toContain('Lodge RMIT Direct application');
    expect(html).toContain('TO DO');
  });

  it('renders CashflowView with Stage 1 concession math and apprentice comparisons', () => {
    const html = renderToStaticMarkup(
      <CashflowView inputs={DEFAULT_STATE.cashflow} onChange={() => {}} />,
    );
    expect(html).toContain('$1,350.00');
    expect(html).toContain('$25.87/hr');
    expect(html).toContain('$27.53/hr');
    expect(html).toContain('VSL');
  });

  it('renders LogisticsDossierView with Inner-South commutes, existing registration audit, and RPL table', () => {
    const html = renderToStaticMarkup(
      <LogisticsDossierView
        state={DEFAULT_STATE}
        onImportState={() => {}}
        onResetProgress={() => {}}
      />,
    );
    expect(html).toContain('RMIT Bundoora Field Station');
    expect(html).toContain('existing registration');
    expect(html).toContain('CPCCWHS101');
    expect(html).toContain('Export Progress JSON');
  });
});
