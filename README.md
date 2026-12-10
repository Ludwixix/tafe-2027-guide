# 2027 Victorian TAFE Field Guide

An interactive, local-first web application for planning a 2027 Victorian TAFE pathway from Inner-South Melbourne — comparing 12 cross-disciplinary pathways (adjacent technical evolutions and non-IT pivots), verifying Skills First / Free TAFE / VSL funding rules, simulating Fair Work (`01/07/2026`) and Services Australia (`20/09/2026`) cashflow, and tracking pre-enrolment verification gates.

## Features (Keyboard Shortcuts `1`–`6`)

1. **Mission Control (`1`):** Readiness azimuth compass, Next Action spotlight, critical 2027 intake/census countdowns, `#1` `CPP41721 → CPP50121` Surveying specification, and interactive full-time job offer contingency router.
2. **Pre-Enrolment Gates (`2`):** 5-gate verification checklist (USI transcript, Skills First/concession audit, prior 2026 RTO status clearance, DSS `3.11.3.10` JobSeeker vs. Austudy HCC backup, ACMA cabling scope) + interactive Work-Refusal Gate checker (`>= $33.05/hr` casual floor).
3. **2027 Timeline (`3`):** Filterable chronological roadmap (`09/12/2026 – 12/2027`) with direct official TAFE & government portal links.
4. **12-Course Matrix (`4`):** Verified 100-point rubric across 12 Bucket A & B pathways, primary source links, and live Rubric Weight Sensitivity Lab.
5. **Cashflow & Budget (`5`):** Interactive weekly cashflow comparison against adult electrical (`MA000025`) and HVAC (`MA000036`) apprentice award minimums, weekly time-load meter, and itemised out-of-pocket/VSL budget.
6. **Logistics & RPL (`6`):** Inner-South Melbourne PTV vs. vehicle commute matrix, qualification & ticket guardrail checklist, Credit Transfer vs. RPL currency reference, and local JSON export/import.

> All checklist progress and personal notes stay 100% local in your browser (`localStorage`).

## Local Development

```bash
npm install
npm test        # 39 unit, render and consistency tests
npm run build   # tsc --noEmit && vite build → dist/
npm run dev     # Vite dev server
```

## Building, opening and hosting the guide

`npm run build` writes `dist/`. Asset URLs are **relative** (`base: './'`), so the
built folder works from any mount path — GitHub Pages at `/tafe-2027-guide/`, a
plain `python3 -m http.server`, or a sub-folder on any static host.

```bash
npm run build && python3 -m http.server -d dist 8080   # then open http://localhost:8080/
```

Opening `dist/index.html` directly from the file system (`file://`) does **not**
work: browsers block ES module scripts over `file://`. Serve it (above) or use
`npm run build && npm run preview`. Tests assert this relative-base behaviour
(`tests/buildConfig.test.ts`), so it cannot regress silently.

## How current the figures are

Every award, funding and tuition figure was verified on a recorded date — the
gates/timeline anchor **08/12/2026** and the course deep dives **10/12/2026** —
both held once in `PLAN_META` and read from there by the UI.

The app ages itself instead of printing a permanent "VERIFIED" chip:

| Verification age | What the guide does |
|---|---|
| < 30 days | nothing — figures are current |
| ≥ 30 days | **FIGURES AGEING** banner naming the date and the rates to re-check |
| ≥ 90 days | **FIGURES STALE** banner; treat figures as unverified |

When you re-verify the data, update `PLAN_META.anchorDate` / `deepDiveVerifiedIso`
and the banner follows. An unreadable date is treated as stale, never as fresh.
Deadlines are cross-checked in `tests/deadlineConsistency.test.ts`: every Mission
Control key date must also exist on the timeline and in the exported `.ics`.

