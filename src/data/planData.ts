export type GateType = '(a) Direct' | '(a)->(b)' | '(b) Apprenticeship' | '(b)/(c)' | '(c) Post-Trade' | '(d) Placement';

export type ShortlistTier =
  | 'winner'
  | 'runner-up'
  | 'tactical-addon'
  | 'reserve'
  | 'gated-out'
  | 'eliminated';

export interface RubricScores {
  d1Enjoyment: number; // max 25
  d2Leverage: number; // max 20
  d3Availability: number; // max 20
  d4Demand: number; // max 20
  d5Cashflow: number; // max 15
}

export interface CourseLink {
  label: string;
  url: string;
}

export interface CoursePathway {
  id: string;
  rank: number;
  name: string;
  code: string;
  aqf: string;
  bucket: 'A' | 'B';
  bucketLabel: string;
  gate: GateType;
  tier: ShortlistTier;
  tierLabel: string;
  provider: string;
  campus: string;
  commuteSummary: string;
  duration: string;
  delivery: string;
  intake2027: string;
  freeTafeStatus: string;
  tuitionSummary: string;
  cashflowReality: string;
  year1Salary: string;
  year3to5Salary: string;
  meetsBenchmark: 'Yes' | 'Borderline' | 'No';
  jsaDemandSignal: string;
  scores: RubricScores;
  totalScore: number;
  whyRankedHere: string;
  pickInsteadTrigger?: string;
  urls: CourseLink[];
}

export interface GateSubstep {
  id: string;
  text: string;
}

export interface PreEnrolmentGate {
  id: string;
  number: number;
  title: string;
  deadline: string;
  deadlineIso: string;
  criticality: 'blocking' | 'high';
  summary: string;
  ruleChecked: string;
  passCriteria: string;
  substeps: GateSubstep[];
  links: CourseLink[];
}

export interface TimelineMilestone {
  id: string;
  dateLabel: string;
  sortDate: string;
  title: string;
  category: 'urgent' | 'enrolment' | 'financial' | 'bolt-on' | 'fallback' | 'career';
  action: string;
  portalLabel: string;
  portalUrl?: string;
  decisionGate: string;
  isCriticalDeadline?: boolean;
}

export interface CampusRoute {
  id: string;
  campus: string;
  courses: string;
  distanceKm: string;
  ptvRoute: string;
  driveRoute: string;
  parkingCost: string;
  verdict: 'VEHICLE' | 'PTV' | 'EITHER';
  verdictNote: string;
}

export interface CredentialItem {
  id: string;
  name: string;
  detail: string;
  status: 'active' | 'expired' | 'verify' | 'never-claim';
  rplNote?: string;
}

export interface TicketBooking {
  id: string;
  dateLabel: string;
  ticket: string;
  unit: string;
  provider: string;
  location: string;
  cost: string;
  status: 'registered' | 'planned' | 'blocked' | 'done';
  note: string;
}

export interface RplRecord {
  id: string;
  title: string;
  issued: string;
  unitsOrCode: string;
  transferType: 'Free Credit Transfer' | 'Fee-Based RPL / Gap' | 'No Direct Transfer';
  guidance: string;
}

export interface ContingencyScenario {
  id: 'default' | 'pre-feb' | 'mid-sem' | 'post-census';
  label: string;
  window: string;
  headline: string;
  feeRisk: string;
  primaryAction: string;
  steps: string[];
  recommendedStudyPath: string;
}

export const PLAN_META = {
  region: 'Inner-South Melbourne, VIC',
  coordinates: 'MELBOURNE METRO · VIC',
  anchorDate: '2026-12-08',
  anchorDisplay: '08/12/2026',
  deepDiveVerifiedIso: '2026-12-10',
  deepDiveVerifiedDisplay: '10/12/2026',
  vehicle: 'Personal Vehicle / SUV (Full VIC Manual & Auto)',
  casualFloorHourly: 33.05,
  ftMinHourly: 26.44,
  targetBenchmark: '$100,000–$120,000+',
  nearRadiusKm: 15,
  rates2026: {
    jobSeekerFn: 824.9,
    austudyFn: 677.2,
    austudyTransitionalFn: 799.7,
    trackBStorageHr: 33.85,
    trackBTransportHr: 33.59,
    trackBLabourHr: 35.55,
    apprenticeElecY1Hr: 25.87,
    apprenticeElecY2to4Hr: 28.9,
    apprenticeHvacY1to3Hr: 27.53,
    apprenticeHvacY4Hr: 28.93,
    pbasMonthlyPoints: 100,
    pbasStudyWeeklyPoints: 20,
  },
} as const;

export const RUBRIC_DIMENSIONS = [
  { key: 'd1Enjoyment', label: 'Enjoyment & Stickability', defaultWeight: 25, maxRaw: 25 },
  { key: 'd2Leverage', label: 'Aptitude, RPL & Licences', defaultWeight: 20, maxRaw: 20 },
  { key: 'd3Availability', label: '2027 VIC TAFE & Cost', defaultWeight: 20, maxRaw: 20 },
  { key: 'd4Demand', label: 'VIC Demand & 3–5y Growth', defaultWeight: 20, maxRaw: 20 },
  { key: 'd5Cashflow', label: 'Format & Cashflow ROI', defaultWeight: 15, maxRaw: 15 },
] as const;

export const KEY_DATES = [
  {
    id: 'gates-cutoff',
    label: 'Pre-Enrolment Gates',
    dateDisplay: '15/01/2027',
    iso: '2027-01-15',
    detail: 'Complete USI, Skills First, prior RTO checks & concession/funding',
  },
  {
    id: 'rmit-start',
    label: 'RMIT Classes Start',
    dateDisplay: '08/02/2027',
    iso: '2027-02-08',
    detail: 'CPP41721 Semester 1 Day 1 (Orientation 01–05/02/2027)',
  },
  {
    id: 'swinburne-cutoff',
    label: 'Swinburne Fallback',
    dateDisplay: '24/02/2027',
    iso: '2027-02-24',
    detail: 'Hard cutoff for UEE62122 / MEM50222 (starts 01/03/2027)',
  },
  {
    id: 'rmit-census',
    label: 'RMIT Census Date',
    dateDisplay: '31/03/2027',
    iso: '2027-03-31',
    detail: 'Last day to withdraw without tuition liability',
  },
] as const;

export const PRE_ENROLMENT_GATES: PreEnrolmentGate[] = [
  {
    id: 'gate-1-usi',
    number: 1,
    title: 'Pull Full USI VET Transcript',
    deadline: 'Before 20/12/2026',
    deadlineIso: '2026-12-20',
    criticality: 'blocking',
    summary:
      'Download your verified VET transcript via myID to confirm conferral status and exact unit codes across all prior qualifications and partial coursework.',
    ruleChecked:
      'Confirms AQF 5 IT Diploma, AQF 3 Warehousing, AQF 2 Civil Construction, prior Telecoms coursework (15 ICT/BSB units — full Cert III vs. Statement of Attainment), and prior HVAC trade modules.',
    passCriteria: 'Verified USI PDF downloaded and saved for RMIT Credit Transfer & Skills First declaration.',
    substeps: [
      { id: 'g1-s1', text: 'Log in to usi.gov.au using myID and export full VET Transcript PDF' },
      { id: 'g1-s2', text: 'Verify whether prior Telecoms coursework (15 ICT/BSB units) conferred a full Cert III or Statement of Attainment only' },
      { id: 'g1-s3', text: 'Confirm White Card (CPCCOHS1001A / CPCCWHS101) and prior HVAC unit codes appear accurately' },
    ],
    links: [{ label: 'USI Transcript Portal', url: 'https://www.usi.gov.au' }],
  },
  {
    id: 'gate-2-skills-first',
    number: 2,
    title: 'Audit Skills First Caps & Concession Eligibility',
    deadline: 'Before 15/01/2027',
    deadlineIso: '2027-01-15',
    criticality: 'blocking',
    summary:
      'Confirm Victorian Skills First eligibility and active Commonwealth Health Care Card status to unlock the $1,350 concession rate (saving $5,400 vs. $6,750 standard).',
    ruleChecked:
      'Victoria permanently removed the upskilling block and two-at-a-level cap (01/01/2023), so an existing AQF 5 Diploma does NOT block funding. Active cap remains max 2 concurrent courses and max 2 commencements per calendar year. CPP41721 preserves the standalone Free TAFE limit.',
    passCriteria: 'Concession / Health Care Card status confirmed ($1,350 tuition rate) and <= 2 Skills First commencements confirmed for 2027.',
    substeps: [
      { id: 'g2-s1', text: 'Check Skills First eligibility & confirm max 2 concurrent / 2 per year cap is clear for 2027' },
      { id: 'g2-s2', text: 'Verify Health Care Card validity prior to RMIT enrolment ($1,350 vs $6,750 — $5,400 saving)' },
      { id: 'g2-s3', text: 'Confirm CPP41721 leaves standalone Free TAFE entitlement untouched' },
    ],
    links: [
      { label: 'VIC Skills First', url: 'https://www.vic.gov.au/skills-first' },
      { label: 'VIC Free TAFE Eligibility', url: 'https://www.vic.gov.au/free-tafe-eligibility' },
    ],
  },
  {
    id: 'gate-3-2026-records',
    number: 3,
    title: 'Clear Prior 2026 Enrolment Drafts (CPP41126 & UEE22020)',
    deadline: 'Before 15/01/2027',
    deadlineIso: '2027-01-15',
    criticality: 'blocking',
    summary:
      'Obtain written withdrawal or non-commencement confirmation from any 2026 private RTO or TAFE applications so no dormant record consumes a 2027 Skills First or Free TAFE slot.',
    ruleChecked:
      'Unclosed subsidised enrolments from 2026 could consume one of the 2 concurrent Skills First slots or affect Free TAFE records. Always confirm clean withdrawal in writing before lodging a new subsidised enrolment.',
    passCriteria: 'Written withdrawal / non-commencement confirmation saved for both prior 2026 course records.',
    substeps: [
      { id: 'g3-s1', text: 'Request written non-commencement or withdrawal confirmation on CPP41126 from the private RTO' },
      { id: 'g3-s2', text: 'Confirm with Holmesglen that UEE22020 did not consume a 2026 Free TAFE / Skills First slot' },
      { id: 'g3-s3', text: 'Cross-check USI transcript to ensure zero open 2026 subsidised enrolments remain' },
    ],
    links: [{ label: 'USI Transcript Portal', url: 'https://www.usi.gov.au' }],
  },
  {
    id: 'gate-4-centrelink',
    number: 4,
    title: 'Confirm Income Support Pathway (DSS 3.11.3.10 or Austudy HCC)',
    deadline: 'Before 22/01/2027',
    deadlineIso: '2027-01-22',
    criticality: 'blocking',
    summary:
      'Request Workforce Australia Job Plan approval for CPP41721 (<12m FT) to retain JobSeeker ($824.90/fn) — or lodge Austudy ($677.20/fn + automatic HCC) early so RMIT concession pricing is active before Day 1.',
    ruleChecked:
      'Under DSS Social Security Guide 3.11.3.10, keeping JobSeeker during <12m FT study is discretionary (not guaranteed when holding prior AQF 5 credentials). Approved >15 hrs/wk study earns 20 PBAS pts/wk. Enforce Work-Refusal Gate (>= $33.05/hr casual, zero hospitality, no Bundoora clash).',
    passCriteria: 'Written Job Plan approval OR processed Austudy + active Health Care Card locked prior to 08/02/2027.',
    substeps: [
      { id: 'g4-s1', text: 'Request Workforce Australia Job Plan inclusion for RMIT CPP41721 (6 months, <12-month threshold)' },
      { id: 'g4-s2', text: 'If JobSeeker study approval is declined, lodge Austudy transfer immediately to preserve automatic Health Care Card ($1,350 concession)' },
      { id: 'g4-s3', text: 'Confirm 20 PBAS pts/wk study credit and screen all casual shifts via Work-Refusal Gate (>= $33.05/hr, zero hospitality)' },
    ],
    links: [
      { label: 'Workforce Australia', url: 'https://www.workforceaustralia.gov.au' },
      { label: 'JobSeeker Payment', url: 'https://www.servicesaustralia.gov.au/jobseeker-payment' },
      { label: 'Austudy', url: 'https://www.servicesaustralia.gov.au/austudy' },
      { label: 'DSS Guide 3.11.3.10', url: 'https://guides.dss.gov.au/social-security-guide/3/11/3/10' },
    ],
  },
  {
    id: 'gate-5-acma',
    number: 5,
    title: 'Confirm ACMA Cabling Endorsements & Fibre Bolt-On Decision',
    deadline: 'Before 23/01/2027',
    deadlineIso: '2027-01-23',
    criticality: 'high',
    summary:
      'Verify active ACMA Open Cabler registration lists Coaxial (C) and Aerial (A) only, and decide whether to run the 2-day $550 ICTCBL322 Optical Fibre upgrade.',
    ruleChecked:
      'Structured (Cat5/Cat6) and Optical Fibre endorsements must not be claimed until completed and registered ($25.00 TITAB upgrade fee). ICTCBL322 is private fee-for-service and uses zero Skills First or Free TAFE allowance.',
    passCriteria: 'ACMA endorsements verified; ICTCBL322 booked ONLY if pursuing commercial fibre/data-centre work.',
    substeps: [
      { id: 'g5-s1', text: 'Confirm active ACMA Open Cabler registration endorsements (Coaxial & Aerial)' },
      { id: 'g5-s2', text: 'Decide based on active telecoms/field job leads whether to book $550 + $25 ICTCBL322 prior to Feb 2027' },
    ],
    links: [
      { label: 'TITAB Upgrade Forms', url: 'https://titab.com.au/forms' },
      { label: 'FST ICTCBL322 Optical Fibre', url: 'https://www.fst.edu.au/short-courses/optical-fibre-cabling/' },
    ],
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'm1-apply-rmit',
    dateLabel: '09/12/2026 – 20/12/2026',
    sortDate: '2026-12-09',
    title: 'Execute Gates 1–3 & Lodge RMIT Direct Application',
    category: 'urgent',
    action:
      'Pull USI transcript, confirm clean withdrawal/non-commencement of any 2026 course drafts, and submit RMIT Direct application for CPP41721 (Plan C4417) Sem 1 2027 (open since 03/08/2026).',
    portalLabel: 'RMIT CPP41721 (C4417)',
    portalUrl:
      'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/certificates/certificate-iv-in-surveying-and-spatial-information-services-c4417',
    decisionGate: 'RMIT application lodged; USI & Skills First declaration ready.',
    isCriticalDeadline: true,
  },
  {
    id: 'm2-fibre-bolton',
    dateLabel: '15/12/2026 – 23/01/2027',
    sortDate: '2026-12-15',
    title: 'Optional: 2-Day ICTCBL322 Optical Fibre Short Course',
    category: 'bolt-on',
    action:
      'Conditional tactical bridge ($550, 2 days F2F at Future Skills Training North Melbourne + $25 TITAB upgrade) ONLY if active telecoms/field opportunities advance or you target $45–$52/hr fibre/data-centre shifts.',
    portalLabel: 'Future Skills Training ICTCBL322',
    portalUrl: 'https://www.fst.edu.au/short-courses/optical-fibre-cabling/',
    decisionGate: 'Optical Fibre endorsement added prior to Semester 1.',
  },
  {
    id: 'm3-centrelink-trackb',
    dateLabel: '05/01/2027 – 22/01/2027',
    sortDate: '2027-01-05',
    title: 'Lock Income Support (DSS 3.11.3.10 or Austudy HCC) & Bridge Shifts',
    category: 'financial',
    action:
      'Request Workforce Australia Job Plan approval for CPP41721 (20 PBAS pts/wk). If declined, lodge Austudy ($677.20/fn) transfer immediately so automatic Health Care Card is active before enrolment. Secure 15–22 hrs/wk local non-hospitality casual shifts (>= $33.85/hr, Fri–Sun or non-Bundoora days).',
    portalLabel: 'Workforce Australia / Services Australia',
    portalUrl: 'https://www.workforceaustralia.gov.au',
    decisionGate: 'Approved Job Plan or Austudy + active Health Care Card verified for $1,350 RMIT fee.',
    isCriticalDeadline: true,
  },
  {
    // Derived from KEY_DATES 'gates-cutoff' (USI, Skills First, prior RTO, concession):
    // without this row the 15/01/2027 funding-and-records deadline was absent from the
    // timeline and the exported .ics. Gates 4–5 legitimately fall later (22–23/01).
    id: 'm-gates-cutoff',
    dateLabel: '15/01/2027',
    sortDate: '2027-01-15',
    title: 'Hard Deadline: Gates 1–3 Cleared (USI, Skills First, 2026 Records)',
    category: 'enrolment',
    action:
      'USI VET transcript pulled, Skills First caps plus Health Care Card concession confirmed, and prior 2026 RTO drafts closed in writing — all with evidence saved in the Gates checklist. Gates 4 (DSS income support) and 5 (ACMA cabling scope) are due 22–23/01/2027, before RMIT classes start on 08/02/2027.',
    portalLabel: 'Pre-Enrolment Gates (see Gates tab)',
    decisionGate: 'Gates 1–3 cleared with written evidence; gates 4–5 scheduled before 23/01/2027.',
    isCriticalDeadline: true,
  },
  {
    id: 'm4-enrol-ppe',
    dateLabel: '25/01/2027 – 31/01/2027',
    sortDate: '2027-01-25',
    title: 'RMIT Enrolment, Bundoora Parking Permit & Field PPE',
    category: 'enrolment',
    action:
      'Accept RMIT offer, upload Health Care Card for concession tuition ($1,350 + $335 materials + $97.90 SSAF), purchase Bundoora Sem 1 parking permit ($137.50), and prepare steel-cap boots, hi-vis, wet-weather shell, and White Card.',
    portalLabel: 'RMIT Enrolment & Parking',
    portalUrl:
      'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/certificates/certificate-iv-in-surveying-and-spatial-information-services-c4417',
    decisionGate: 'Timetable locked (2d Bundoora + 2d online); zero surprise upfront costs.',
  },
  {
    id: 'm5-orientation',
    dateLabel: '01/02/2027 – 05/02/2027',
    sortDate: '2027-02-01',
    title: 'RMIT Semester 1 Orientation Week',
    category: 'enrolment',
    action:
      'Attend VET Orientation, confirm Bundoora field station groupings, and submit White Card CPCCOHS1001A / CPCCWHS101 Credit Transfer evidence if any WHS induction unit overlaps.',
    portalLabel: 'RMIT Orientation',
    decisionGate: 'Ready for Day 1 attendance.',
  },
  {
    id: 'm6-classes-start',
    dateLabel: '08/02/2027 (Monday)',
    sortDate: '2027-02-08',
    title: 'RMIT Semester 1 Classes Begin — CPP41721 Day 1',
    category: 'enrolment',
    action:
      'Commence 6-month Certificate IV in Surveying and Spatial Information Services (2 days/wk Bundoora Field Station by vehicle + 2 days/wk online).',
    portalLabel: 'RMIT Bundoora Field Station',
    decisionGate: 'Course officially underway.',
    isCriticalDeadline: true,
  },
  {
    id: 'm7-last-add',
    dateLabel: '19/02/2027',
    sortDate: '2027-02-19',
    title: 'Last Day to Add Classes (RMIT Sem 1)',
    category: 'enrolment',
    action: 'Verify all CPP41721 units and Bundoora field lab streams are correctly enrolled in RMIT Enrolment Online.',
    portalLabel: 'RMIT Enrolment Online',
    decisionGate: 'Final timetable confirmed.',
  },
  {
    id: 'm8-swinburne-cutoff',
    dateLabel: '24/02/2027',
    sortDate: '2027-02-24',
    title: 'Fallback Cutoff: Swinburne March Intake (UEE62122 / MEM50222)',
    category: 'fallback',
    action:
      'Hard final day to apply to Swinburne Hawthorn (starts 01/03/2027) if a pre-March full-time job offer or plan pivot triggers Runner-Up 1 (UEE62122) or Runner-Up 3 (MEM50222).',
    portalLabel: 'Swinburne UEE62122',
    portalUrl: 'https://www.swinburne.edu.au/course/tafe/advanced-diploma-of-engineering-technology-electrical/',
    decisionGate: 'March fallback window closes.',
    isCriticalDeadline: true,
  },
  {
    id: 'm9-sem2-apps',
    dateLabel: '09/03/2027',
    sortDate: '2027-03-09',
    title: 'RMIT Semester 2 Applications Open (CPP50121 Diploma)',
    category: 'enrolment',
    action:
      'Lodge early progression application for CPP50121 Diploma of Surveying (Plan C5416) for July 2027 articulation, selecting part-time or full-time load based on mid-year job traction.',
    portalLabel: 'RMIT CPP50121 (C5416)',
    portalUrl:
      'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/diplomas/diploma-of-surveying-c5416',
    decisionGate: 'Stage 2 Diploma progression secured early.',
  },
  {
    id: 'm10-census',
    dateLabel: '31/03/2027 (Wednesday)',
    sortDate: '2027-03-31',
    title: 'RMIT Semester 1 Census Date (Liability Checkpoint)',
    category: 'financial',
    action:
      'Final day to withdraw from CPP41721 without incurring tuition liability. Critical checkpoint if a full-time tech/field offer lands during Weeks 1–7 without weekday flexibility.',
    portalLabel: 'RMIT Enrolment Online',
    decisionGate: 'Tuition liability locked post-31/03/2027.',
    isCriticalDeadline: true,
  },
  {
    id: 'm11-grad-job-push',
    dateLabel: '01/06/2027 – 30/06/2027',
    sortDate: '2027-06-01',
    title: 'CPP41721 Completion, VSL Setup & Direct Survey Job Push',
    category: 'career',
    action:
      'Complete final Bundoora assessments; apply directly to Melbourne civil/engineering survey firms for Survey Assistant roles ($75k–$95k); apply for RMIT Paul Tomkinson Scholarship (up to $10,000/yr) and lodge VSL eCAF for CPP50121 ($12,000 deferred under $19,984 cap).',
    portalLabel: 'RMIT Scholarships & VSL',
    portalUrl:
      'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/diplomas/diploma-of-surveying-c5416',
    decisionGate: 'AQF 4 Surveying conferred; transition into paid Survey Assistant work.',
  },
  {
    id: 'm12-sem2-diploma',
    dateLabel: '12/07/2027 – 12/2027',
    sortDate: '2027-07-12',
    title: 'RMIT Semester 2 Begins — CPP50121 Diploma of Surveying',
    category: 'career',
    action:
      'Commence Stage 2 Diploma on part-time (alongside Survey Assistant / full-time work) or full-time load, advancing toward Engineering / Site Surveyor tiers ($95k–$130k+ in Years 2–4).',
    portalLabel: 'RMIT City + Bundoora',
    portalUrl:
      'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/diplomas/diploma-of-surveying-c5416',
    decisionGate: 'Paid surveying career + Stage 2 Diploma underway.',
  },
];

export const COURSE_PATHWAYS: CoursePathway[] = [
  {
    id: 'B5',
    rank: 1,
    name: 'Surveying & Spatial Information Services',
    code: 'CPP41721 → CPP50121',
    aqf: 'AQF 4 → AQF 5',
    bucket: 'B',
    bucketLabel: 'Bucket B: Non-IT Pivot',
    gate: '(a) Direct',
    tier: 'winner',
    tierLabel: '#1 Recommended',
    provider: 'RMIT University',
    campus: 'Bundoora Field Station + Melbourne City',
    commuteSummary: 'Bundoora ~22–26 km (25–45m drive, $137.50 permit); City ~8 km (25–30m train)',
    duration: '6 mths FT (Cert IV) → 1 yr FT or PT (Diploma)',
    delivery: 'Stage 1: 2d/wk Bundoora field + 2d/wk online; Stage 2: City + Bundoora (PT option)',
    intake2027: 'Sem 1: 08/02/2027 (Orient. 01–05/02, apply Direct now); Sem 2: 12/07/2027',
    freeTafeStatus: 'Skills First (NOT Free TAFE — preserves 1-Free-TAFE limit)',
    tuitionSummary:
      'CPP41721: $1,350 conc. / $6,750 SF + $335 mat. + $97.90/$193 SSAF; CPP50121: $12,000 SF (VSL $0 upfront, $19,984 cap)',
    cashflowReality:
      '3 days/wk free for >= $33.85/hr casual bridge shifts + <12m JobSeeker ($824.90/fn discretionary) or Austudy ($677.20/fn + auto HCC)',
    year1Salary: '$75,000–$95,000',
    year3to5Salary: '$95,000–$130,000+',
    meetsBenchmark: 'Yes',
    jsaDemandSignal:
      'Surveyors (ANZSCO 232212) in National Shortage; Surveying Technicians (ANZSCO 3121) rated No Shortage on OSL despite strong IVI vacancies — articulation to CPP50121 is essential.',
    scores: { d1Enjoyment: 22, d2Leverage: 15, d3Availability: 15, d4Demand: 19, d5Cashflow: 13 },
    totalScore: 84,
    whyRankedHere:
      'Fastest 6-month direct exit into an outdoor precision-hardware + CAD/Python non-IT career, leverages White Card and personal vehicle, preserves Free TAFE, and avoids 4 years on $25.87–$28.90/hr apprentice rates.',
    pickInsteadTrigger: 'Default #1 undertaking for Semester 1, 2027.',
    urls: [
      {
        label: 'RMIT CPP41721 (C4417)',
        url: 'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/certificates/certificate-iv-in-surveying-and-spatial-information-services-c4417',
      },
      {
        label: 'RMIT CPP50121 (C5416)',
        url: 'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/diplomas/diploma-of-surveying-c5416',
      },
      { label: 'TGA CPP41721', url: 'https://training.gov.au/Training/Details/CPP41721' },
      { label: 'TGA CPP50121', url: 'https://training.gov.au/Training/Details/CPP50121' },
    ],
  },
  {
    id: 'A1',
    rank: 2,
    name: 'BMS / Electrical Engineering Technology',
    code: 'UEE62122',
    aqf: 'AQF 6',
    bucket: 'A',
    bucketLabel: 'Bucket A: Adjacent Tech',
    gate: '(a) Direct',
    tier: 'runner-up',
    tierLabel: 'Runner-Up 1',
    provider: 'Swinburne University of Technology',
    campus: 'Hawthorn (~9 km)',
    commuteSummary: '~27–30 min direct Route 16 tram from Inner-South (best PTV commute)',
    duration: '2 yrs FT or equiv. PT (3–4 yrs PT)',
    delivery: 'On-campus workshops, labs & online (verify PT timetable compatibility)',
    intake2027: 'Starts 01/03/2027 (Apply by 24/02/2027)',
    freeTafeStatus: 'NOT Free TAFE — Skills First + VSL eligible (no AQF 6 concession)',
    tuitionSummary: 'Skills First $16,130 (Full Fee $20,950); VSL cap $19,984 ($0 upfront tuition)',
    cashflowReality: 'PT compatible with full-time work or >= $33.85/hr bridge shifts; FT forces Austudy ($677.20/fn)',
    year1Salary: '$80,000–$100,000',
    year3to5Salary: '$105,000–$135,000+',
    meetsBenchmark: 'Yes',
    jsaDemandSignal: 'High metro demand across Melbourne data centres, hospitals & commercial BMS retrofits; Electrical Eng. Techs in shortage.',
    scores: { d1Enjoyment: 22, d2Leverage: 18, d3Availability: 15, d4Demand: 17, d5Cashflow: 11 },
    totalScore: 83,
    whyRankedHere:
      'Strongest leverage of commercial HVAC + ACMA cabling + automation/networking for BMS/SCADA/PLC commissioning without apprentice pay cuts, but takes 2–4 years and does not grant an A-Grade Electrician licence.',
    pickInsteadTrigger:
      'Pick instead if a full-time tech/field offer lands before 08/02/2027 (confirming PT timetable), you want the 27-min Route 16 tram commute, or you prefer BMS/controls over outdoor surveying.',
    urls: [
      {
        label: 'Swinburne UEE62122',
        url: 'https://www.swinburne.edu.au/course/tafe/advanced-diploma-of-engineering-technology-electrical/',
      },
    ],
  },
  {
    id: 'B4',
    rank: 3,
    name: 'Mechatronics / Engineering Technology',
    code: 'MEM50222',
    aqf: 'AQF 5',
    bucket: 'B',
    bucketLabel: 'Bucket B: Non-IT Pivot',
    gate: '(a) Direct',
    tier: 'runner-up',
    tierLabel: 'Runner-Up 3',
    provider: 'Swinburne University of Technology',
    campus: 'Hawthorn (~9 km)',
    commuteSummary: '~27–30 min direct Route 16 tram from Inner-South',
    duration: '12 mths FT or PT equivalent',
    delivery: 'Daytime campus labs (CAD, PLC, robotics, sensors, fluid power)',
    intake2027: '01/03 (apply 24/02), 03/05 (apply 28/04), 26/07 (apply 21/07), 04/10 (apply 29/09)',
    freeTafeStatus: 'NOT Free TAFE / Skills First N/A (Full fee via VSL)',
    tuitionSummary: 'Full Fee $12,900 (VSL eligible, $0 upfront; SSAF $386 included; zero SF cap use)',
    cashflowReality: 'PT compatible with >= $33.85/hr bridge work; 12 mths FT borders Austudy rule',
    year1Salary: '$70,000–$90,000',
    year3to5Salary: '$95,000–$130,000+',
    meetsBenchmark: 'Yes',
    jsaDemandSignal: 'VSA Advanced Manufacturing & Automation priority; steady Melbourne logistics, defence & industrial demand.',
    scores: { d1Enjoyment: 22, d2Leverage: 16, d3Availability: 15, d4Demand: 16, d5Cashflow: 12 },
    totalScore: 81,
    whyRankedHere:
      'Excellent indoor prototyping, CAD, PLC, and robotics balance with $0 upfront VSL and 4 intakes/year at Hawthorn, slightly behind Surveying on JSA shortage intensity and Year 1 pay.',
    pickInsteadTrigger:
      'Pick instead if you want indoor robotics/CAD/PLC lab prototyping at Hawthorn with $0 upfront VSL rather than outdoor civil surveying.',
    urls: [
      {
        label: 'Swinburne MEM50222',
        url: 'https://www.swinburne.edu.au/course/tafe/diploma-of-engineering-technology-mechatronics/',
      },
      {
        label: 'RMIT MEM50222 (Mech)',
        url: 'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/diplomas/diploma-of-engineering--technical-mechanical-c5443',
      },
    ],
  },
  {
    id: 'B1',
    rank: 4,
    name: 'Licensed Electrician Pathway',
    code: 'UEE22025 → UEE30820',
    aqf: 'AQF 2 → AQF 3',
    bucket: 'B',
    bucketLabel: 'Bucket B: Non-IT Trade',
    gate: '(a)->(b)',
    tier: 'runner-up',
    tierLabel: 'Runner-Up 2',
    provider: 'Holmesglen (Moorabbin) → Employer Apprenticeship',
    campus: 'Moorabbin (~14–16 km)',
    commuteSummary: '20–30 min drive along Nepean Hwy / South Rd',
    duration: 'UEE22025: 9 wks FT / 18 wks PT → UEE30820: 4 yrs Apprenticeship',
    delivery: 'UEE22025 PT: Tue & Thu 5:30–9:00 pm + Sat 8:00 am–3:30 pm (collides w/ Sat shifts)',
    intake2027: '⚠️ UEE22025 page says no longer accepting new applications — call Holmesglen 1300 639 888; UEE30820: monthly employer-contract intakes',
    freeTafeStatus: 'UEE22025 Free TAFE ($0 — consumes 1-Free-TAFE limit! Priority Pathways exclude pre-apprenticeships)',
    tuitionSummary: 'UEE22025: $0 FT or $456 conc. / $2,280 SF + $240 mat. + $85/sem GSF; UEE30820: $7,196 SF ($1,440 conc.)',
    cashflowReality:
      'Severe Y1–4 drag: MA000025 adult apprentice $25.87/hr Y1 ($982.95/wk), $28.90/hr Y2–4 ($1,098.29/wk) — below $33.05/hr floor',
    year1Salary: '$85,000–$115,000 (post-apprenticeship)',
    year3to5Salary: '$110,000–$145,000+',
    meetsBenchmark: 'Yes',
    jsaDemandSignal: 'JSA National Shortage ($2,191/wk national median ~$113.9k/yr); unlocks A-Grade licence, E&I (UEE40420) & EV/solar (22609VIC).',
    scores: { d1Enjoyment: 22, d2Leverage: 18, d3Availability: 17, d4Demand: 20, d5Cashflow: 4 },
    totalScore: 81,
    whyRankedHere:
      'Highest long-term licensed trade ceiling in Australia (20/20 demand), but D5 cashflow (4/15) drops sharply due to 4 years below the $33.05/hr casual floor and employer training-contract gate.',
    pickInsteadTrigger:
      'Pick instead ONLY if you decide a statutory A-Grade Electrician licence is worth 4 years at $25.87–$28.90/hr (or landing a commercial EBA intake + up to $10k KAP). Pay $456 conc. instead of burning Free TAFE.',
    urls: [
      {
        label: 'Holmesglen UEE22025',
        url: 'https://www.holmesglen.edu.au/explore-courses/building-and-construction/electrical/vocational-education/certificate-ii-in-electrotechnology-career-start-pre-apprenticeship',
      },
      {
        label: 'Swinburne UEE30820',
        url: 'https://www.swinburne.edu.au/course/tafe/certificate-iii-in-electrotechnology-electrician/',
      },
      {
        label: 'RMIT 22682VIC',
        url: 'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/certificates/certificate-ii-in-electrotechnology-prevocational-c2229',
      },
    ],
  },
  {
    id: 'B2',
    rank: 5,
    name: 'Commercial HVAC & Refrigeration Trade',
    code: 'UEE32225',
    aqf: 'AQF 3',
    bucket: 'B',
    bucketLabel: 'Bucket B: Non-IT Trade',
    gate: '(b) Apprenticeship',
    tier: 'reserve',
    tierLabel: 'Reserve Trade Pivot',
    provider: 'RMIT City / Box Hill Elgar',
    campus: 'Melbourne City (~8 km) / Box Hill (~16 km)',
    commuteSummary: 'City 25–30m train; Box Hill 30–40m drive',
    duration: '3.5–4 yrs Apprenticeship (supersedes UEE32220)',
    delivery: 'Employer-sponsored block or day release',
    intake2027: 'Employer Training Contract-based (rolling)',
    freeTafeStatus: 'Skills First Apprenticeship',
    tuitionSummary: 'RMIT SF $15,000 ($3,000 conc.) + SSAF; Box Hill est. ~$4,685 total',
    cashflowReality: 'MA000036 adult apprentice $27.53/hr Y1–3, $28.93/hr Y4 ordinary base (all below $33.05/hr floor)',
    year1Salary: '$80,000–$105,000 (qualified)',
    year3to5Salary: '$105,000–$135,000+',
    meetsBenchmark: 'Yes',
    jsaDemandSignal: 'JSA National Shortage ($2,100/wk median ~$109.2k/yr); aligns with prior commercial HVAC field skills.',
    scores: { d1Enjoyment: 20, d2Leverage: 18, d3Availability: 14, d4Demand: 19, d5Cashflow: 5 },
    totalScore: 76,
    whyRankedHere:
      'Strong trade match and JSA shortage, but requires a 4-year employer apprenticeship below the $33.05/hr floor and older UEE11 modules face RPL currency hurdles.',
    urls: [
      {
        label: 'RMIT UEE32225',
        url: 'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/certificates/certificate-iii-in-air-conditioning-and-refrigeration-c3419',
      },
      {
        label: 'Box Hill UEE32225',
        url: 'https://www.boxhill.edu.au/courses/certificate-iii-in-air-conditioning-and-refrigeration-etr25-app/',
      },
    ],
  },
  {
    id: 'B6',
    rank: 6,
    name: 'Building & Construction / BIM',
    code: 'CPC50220 / 22627VIC',
    aqf: 'AQF 5 / AQF 6',
    bucket: 'B',
    bucketLabel: 'Bucket B: Non-IT Pivot',
    gate: '(a) Direct',
    tier: 'reserve',
    tierLabel: 'Free TAFE Reserve',
    provider: 'Holmesglen Chadstone / RMIT City',
    campus: 'Chadstone (~11 km)',
    commuteSummary: '15–25 min drive from Inner-South',
    duration: 'CPC50220: 1.5–4 yrs PT (Holmesglen); 22627VIC: 4 yrs PT',
    delivery: 'Mixed / blended delivery',
    intake2027: 'CPC50220: Feb, Apr, Jul, Oct 2027; 22627VIC: Feb, Jul 2027',
    freeTafeStatus: 'CPC50220 Free TAFE ($0 tuition); 22627VIC NOT Free TAFE ($33,794)',
    tuitionSummary: 'CPC50220: $0 Free TAFE + $165 mat. + $85/sem GSF (Holmesglen)',
    cashflowReality: 'Part-time compatible with >= $33.85/hr work',
    year1Salary: '$65,000–$85,000',
    year3to5Salary: '$90,000–$120,000+',
    meetsBenchmark: 'Yes',
    jsaDemandSignal: 'Strong VSA Construction demand (64,500 projected new Victorian workers).',
    scores: { d1Enjoyment: 17, d2Leverage: 14, d3Availability: 19, d4Demand: 16, d5Cashflow: 10 },
    totalScore: 76,
    whyRankedHere:
      'Strong Free TAFE low-cost reserve, but skews toward construction contracts, site paperwork, and estimating rather than hands-on technical instrumentation, and takes 2–4 years.',
    urls: [
      {
        label: 'Holmesglen CPC50220',
        url: 'https://www.holmesglen.edu.au/explore-courses/building-and-construction/building-and-construction-management/vocational-education/diploma-of-building-and-construction-building-blended-delivery',
      },
      {
        label: 'Holmesglen 22627VIC',
        url: 'https://www.holmesglen.edu.au/explore-courses/building-and-construction/building-design-and-drafting/vocational-education/advanced-diploma-of-building-design-architectural',
      },
    ],
  },
  {
    id: 'A3',
    rank: 7,
    name: 'Telecoms & Optical Fibre Cabling',
    code: 'ICTCBL322 / ICT30524',
    aqf: 'Unit / AQF 3',
    bucket: 'A',
    bucketLabel: 'Bucket A: Adjacent Tech',
    gate: '(a) Direct',
    tier: 'tactical-addon',
    tierLabel: 'Tactical Bolt-On',
    provider: 'Future Skills Training (FST)',
    campus: 'North Melbourne (~10 km)',
    commuteSummary: '20–30 min drive or 30–35 min PTV to Langford St',
    duration: 'ICTCBL322: 2 days F2F; ICT30524: 52 wks F2F',
    delivery: 'Face-to-face hands-on splicing/testing (max 15 class)',
    intake2027: 'Rolling 2027 commercial intakes (enquire directly with FST)',
    freeTafeStatus: 'Private fee-for-service (zero impact on Skills First / Free TAFE caps)',
    tuitionSummary: 'ICTCBL322: $550 + $25 TITAB upgrade; ICT30524: $6,500',
    cashflowReality: '2-day bolt-on pays for itself in ~2 days of $45–$52/hr fibre/DC shifts',
    year1Salary: '$75,000–$90,000 (~$45–$52/hr contract)',
    year3to5Salary: '$90,000–$115,000',
    meetsBenchmark: 'Borderline',
    jsaDemandSignal: 'Telecoms trades & data-centre cablers in national shortage; closes Layer 1 fibre endorsement gaps.',
    scores: { d1Enjoyment: 18, d2Leverage: 19, d3Availability: 13, d4Demand: 13, d5Cashflow: 12 },
    totalScore: 75,
    whyRankedHere:
      'Highest immediate asset leverage (19/20) on existing ACMA Open Cabler + ICT cabling units, but standalone cabling caps below $100k–$120k+. Best executed as a 2-day $550 tactical bolt-on before Feb 2027.',
    urls: [
      { label: 'FST ICTCBL322', url: 'https://www.fst.edu.au/short-courses/optical-fibre-cabling/' },
      { label: 'FST ICT30524', url: 'https://www.fst.edu.au/qualifications/ict30524/' },
      { label: 'TITAB Forms', url: 'https://titab.com.au/forms' },
    ],
  },
  {
    id: 'A2',
    rank: 8,
    name: 'Industrial Automation & Instrumentation',
    code: 'UEE42220 / UEE40420',
    aqf: 'AQF 4',
    bucket: 'A',
    bucketLabel: 'Bucket A: Adjacent Tech',
    gate: '(b)/(c)',
    tier: 'gated-out',
    tierLabel: 'Gated Out',
    provider: 'RMIT City (UEE42220) / Volt Edge Thomastown (UEE40420)',
    campus: 'Melbourne City (~8 km) / Thomastown (~26 km)',
    commuteSummary: 'City 25–30m train',
    duration: 'UEE42220: 4 yrs Apprenticeship (1,280 hrs)',
    delivery: 'Strict employer-sponsored apprenticeship or post-trade block',
    intake2027: 'Employer Training Contract-based (blocked without sponsor/licence)',
    freeTafeStatus: 'NOT Free TAFE — RMIT SF $19,400 ($3,880 conc.); Volt Edge $4,295 commercial',
    tuitionSummary: 'RMIT $19,400 SF ($3,880 conc.); UEE40420 requires A-Grade licence',
    cashflowReality: '4-yr apprentice wages (~$25.87–$28.90/hr) or legally blocked without A-Grade',
    year1Salary: '$90,000–$115,000 (post-apprenticeship)',
    year3to5Salary: '$120,000–$155,000+',
    meetsBenchmark: 'Yes',
    jsaDemandSignal: 'Critical industrial, water & manufacturing OT/SCADA shortage.',
    scores: { d1Enjoyment: 22, d2Leverage: 16, d3Availability: 11, d4Demand: 18, d5Cashflow: 5 },
    totalScore: 72,
    whyRankedHere:
      'Elite technical enjoyment match (22/25), but structurally blocked in 2027: UEE40420 legally requires an A-Grade Electrician licence, and RMIT UEE42220 is strictly a 4-year employer-sponsored apprenticeship.',
    urls: [
      {
        label: 'RMIT UEE42220',
        url: 'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/certificates/certificate-iv-in-instrumentation-and-control-c4426',
      },
      { label: 'TGA UEE40420', url: 'https://training.gov.au/Training/Details/UEE40420' },
    ],
  },
  {
    id: 'A4',
    rank: 9,
    name: 'Applied Cyber Security',
    code: '22603VIC',
    aqf: 'AQF 4',
    bucket: 'A',
    bucketLabel: 'Bucket A: Adjacent Tech',
    gate: '(a) Direct',
    tier: 'eliminated',
    tierLabel: 'Eliminated',
    provider: 'Holmesglen Chadstone / Swinburne Hawthorn / RMIT City',
    campus: 'Chadstone / Hawthorn / City (8–11 km)',
    commuteSummary: '15–30 min inner-metro',
    duration: '1 yr FT / 2 yrs PT',
    delivery: 'HyFlex / campus + online',
    intake2027: 'Holmesglen Feb/Apr/Jul/Oct; Swinburne 01/03 & 02/08; RMIT Feb/Jul',
    freeTafeStatus: 'Free TAFE ($0 tuition; RMIT requires ICT30120 prerequisite for Free TAFE)',
    tuitionSummary: '$0 Free TAFE + $250 mat. + $85/sem GSF (Holmesglen)',
    cashflowReality: 'Compatible with >= $33.05/hr bridge work',
    year1Salary: '$75,000–$95,000 (overlaps existing IT)',
    year3to5Salary: '$105,000–$135,000+',
    meetsBenchmark: 'Yes',
    jsaDemandSignal: 'Senior Cyber Architects in shortage; junior analyst pools crowded.',
    scores: { d1Enjoyment: 10, d2Leverage: 15, d3Availability: 19, d4Demand: 13, d5Cashflow: 13 },
    totalScore: 70,
    whyRankedHere:
      'Redundant with existing AZ-104, ITIL 4, ISO 27001, and enterprise Essential Eight experience; consumes Free TAFE on introductory networking/SOC triage and recreates desk-bound queue burnout.',
    urls: [
      {
        label: 'Holmesglen 22603VIC',
        url: 'https://www.holmesglen.edu.au/explore-courses/computing-and-it/cyber-security/vocational-education/certificate-iv-in-cyber-security',
      },
      {
        label: 'Swinburne 22603VIC',
        url: 'https://www.swinburne.edu.au/course/tafe/certificate-iv-in-cyber-security/',
      },
    ],
  },
  {
    id: 'B7',
    rank: 10,
    name: 'Allied Health Assistance',
    code: 'HLT43021',
    aqf: 'AQF 4',
    bucket: 'B',
    bucketLabel: 'Bucket B: Non-IT Pivot',
    gate: '(d) Placement',
    tier: 'eliminated',
    tierLabel: 'Eliminated',
    provider: 'Holmesglen Moorabbin / Swinburne Wantirna',
    campus: 'Moorabbin (~14–16 km)',
    commuteSummary: '20–30 min drive',
    duration: '~9 mths FT + unpaid clinical placement (3 wks / 120 hrs)',
    delivery: 'On-campus + mandatory unpaid full-time clinical placement',
    intake2027: 'Holmesglen Feb/Apr/Jul; Swinburne 01/02 & 12/07',
    freeTafeStatus: 'Free TAFE ($0 tuition) + ~$820 mandatory compliance costs',
    tuitionSummary: '$0 tuition + ~$820 (Police Check, immunisations, First Aid renewal, uniform + WWCC required)',
    cashflowReality: 'Unpaid full-time placement + clearance gate + low salary cap',
    year1Salary: '$65,000–$70,000',
    year3to5Salary: '$68,300–$76,500 (VIC Grade 3 cap)',
    meetsBenchmark: 'No',
    jsaDemandSignal: 'Large health & care demand, but structural public-health pay cap below $77k.',
    scores: { d1Enjoyment: 14, d2Leverage: 8, d3Availability: 16, d4Demand: 11, d5Cashflow: 7 },
    totalScore: 56,
    whyRankedHere:
      'Requires WWCC, First Aid renewal, immunisations, and unpaid placement, while capping out at $68k–$76.5k and leaving technical assets unused.',
    urls: [
      {
        label: 'Holmesglen HLT43021',
        url: 'https://www.holmesglen.edu.au/explore-courses/nursing-community-and-health-sciences/allied-health/vocational-education/certificate-iv-in-allied-health-assistance',
      },
    ],
  },
  {
    id: 'B8',
    rank: 11,
    name: 'Laboratory Techniques / Pathology Testing',
    code: 'MSL40122',
    aqf: 'AQF 4',
    bucket: 'B',
    bucketLabel: 'Bucket B: Non-IT Pivot',
    gate: '(a) Direct',
    tier: 'eliminated',
    tierLabel: 'Eliminated',
    provider: 'Holmesglen Moorabbin',
    campus: 'Moorabbin (~14–16 km)',
    commuteSummary: '20–30 min drive',
    duration: '1 yr FT On-campus',
    delivery: 'On-campus lab blocks',
    intake2027: 'February 2027 (Apply now open)',
    freeTafeStatus: 'NOT Free TAFE — Skills First $4,290 ($858 conc.)',
    tuitionSummary: '$4,290 SF ($858 conc.) + $85/sem GSF + ~$700 lab gear/immunisations',
    cashflowReality: '1 yr FT with modest post-completion pay ceiling',
    year1Salary: '$62,000–$68,000',
    year3to5Salary: '$68,000–$78,000',
    meetsBenchmark: 'No',
    jsaDemandSignal: 'Steady pathology/QC demand, low entry barrier, low salary progression.',
    scores: { d1Enjoyment: 14, d2Leverage: 9, d3Availability: 14, d4Demand: 10, d5Cashflow: 9 },
    totalScore: 56,
    whyRankedHere:
      'Not Free TAFE, full-time on-campus year leading to a $62k–$78k ceiling that fails the 3–5 year ROI test while leaving cabling, White Card, vehicle, and automation assets idle.',
    urls: [
      {
        label: 'Holmesglen MSL40122',
        url: 'https://www.holmesglen.edu.au/explore-courses/nursing-community-and-health-sciences/pathology-and-laboratory-testing/vocational-education/certificate-iv-in-laboratory-techniques',
      },
    ],
  },
  {
    id: 'B3',
    rank: 12,
    name: 'Clean Energy, Solar & EV Infrastructure',
    code: '22609VIC / AURSS00064',
    aqf: 'Post-Trade / Skill Set',
    bucket: 'B',
    bucketLabel: 'Bucket B: Non-IT Pivot',
    gate: '(c) Post-Trade',
    tier: 'gated-out',
    tierLabel: 'Gated Out',
    provider: 'Holmesglen / Kangan / Box Hill',
    campus: 'Moorabbin / Chadstone',
    commuteSummary: '15–30 min drive',
    duration: 'Short post-trade courses',
    delivery: 'Cohort short courses for licensed electricians or mechanics',
    intake2027: 'Solar Victoria / provider cohorts (licence-gated)',
    freeTafeStatus: 'Solar Victoria funding restricted to A-Grade electricians / 4th-yr apprentices',
    tuitionSummary: 'Inaccessible without prerequisite A-Grade Electrical or Automotive trade',
    cashflowReality: 'Unlicensed entry caps at solar-labourer ($70k–$90k)',
    year1Salary: '$70,000–$85,000 (unlicensed)',
    year3to5Salary: '$75,000–$90,000 (unlicensed)',
    meetsBenchmark: 'No',
    jsaDemandSignal: 'Rapid Clean Economy growth, but legally locked behind A-Grade Electrical licensing.',
    scores: { d1Enjoyment: 18, d2Leverage: 13, d3Availability: 9, d4Demand: 12, d5Cashflow: 4 },
    totalScore: 56,
    whyRankedHere:
      'Grid-connect solar/battery and 22609VIC EV charging are legally post-trade gated to A-Grade Electricians (and AURSS00064 targets qualified mechanics). Unlicensed rooftop work is strictly inferior to Surveying or UEE30820.',
    urls: [
      {
        label: 'Holmesglen 22609VIC',
        url: 'https://www.holmesglen.edu.au/explore-courses/building-and-construction/renewable-energy/vocational-education/course-in-electric-vehicle-charging-infrastructure-up-to-22kw',
      },
    ],
  },
];

export const CAMPUS_ROUTES: CampusRoute[] = [
  {
    id: 'rmit-city',
    campus: 'RMIT Melbourne City',
    courses: 'CPP41721 / CPP50121 City sessions',
    distanceKm: '~8 km',
    ptvRoute: 'Sandringham Line train direct to Flinders St / Melbourne Central (~25–30 min). Trams 64/78 backup.',
    driveRoute: 'Not recommended (CBD parking $15–$30+/day + peak congestion).',
    parkingCost: 'Zone 1 Myki only',
    verdict: 'PTV',
    verdictNote: 'Use Sandringham Line train exclusively.',
  },
  {
    id: 'rmit-bundoora',
    campus: 'RMIT Bundoora Field Station',
    courses: 'CPP41721 / CPP50121 (2 days/wk field labs)',
    distanceKm: '~22–26 km',
    ptvRoute: 'Train to CBD + Route 86 tram to Stop 71 (1 hr 30 min – 1 hr 45 min each way — avoid daily).',
    driveRoute: '25–45 min drive via Hoddle St/Eastern Fwy or CityLink/M80.',
    parkingCost: '$137.50 Sem 1 permit ($55/mo or $242/yr)',
    verdict: 'VEHICLE',
    verdictNote: 'Drive on the 2 Bundoora field days/wk (saves ~2–2.5 hrs/day vs. PTV).',
  },
  {
    id: 'swinburne-hawthorn',
    campus: 'Swinburne Hawthorn',
    courses: 'Runner-Up 1 UEE62122 / Runner-Up 3 MEM50222',
    distanceKm: '~9 km',
    ptvRoute: 'Direct Tram Route 16 straight to Glenferrie Station / Stop 74 (~27–30 min, zero transfers).',
    driveRoute: '20–30 min drive; 4 campus car parks via EasyPark + student permit.',
    parkingCost: 'Zone 1 Myki (best PTV)',
    verdict: 'PTV',
    verdictNote: 'Cleanest PTV commute of all options (direct Route 16 tram).',
  },
  {
    id: 'holmesglen-moorabbin',
    campus: 'Holmesglen Moorabbin',
    courses: 'Runner-Up 2 UEE22025 PT',
    distanceKm: '~14–16 km',
    ptvRoute: 'Cross-corridor train/bus interchange (35–45 min).',
    driveRoute: '20–30 min drive south-east along Nepean Hwy / South Rd; easy campus parking.',
    parkingCost: 'Easy campus parking',
    verdict: 'VEHICLE',
    verdictNote: 'Drive — note Tue/Thu 5:30–9pm + Sat 8am–3:30pm collides with Sat casual shifts.',
  },
  {
    id: 'fst-north-melb',
    campus: 'Future Skills Training — North Melbourne',
    courses: 'Optional 2-day ICTCBL322 Optical Fibre bolt-on',
    distanceKm: '~10 km',
    ptvRoute: 'Train via Flinders St/Southern Cross + Craigieburn/Upfield train or tram to Langford St (30–35 min).',
    driveRoute: '20–30 min drive via Kings Way / CityLink edge.',
    parkingCost: '2 days only',
    verdict: 'EITHER',
    verdictNote: 'PTV or vehicle both clean for a 2-day short course.',
  },
];

export const CREDENTIAL_AUDIT: CredentialItem[] = [
  {
    id: 'cred-whitecard',
    name: 'Victorian White Card (CPCCOHS1001A / CPCCWHS101)',
    detail: 'Active for Victorian civil/construction sites & RMIT Bundoora field labs.',
    status: 'active',
  },
  {
    id: 'cred-acma',
    name: 'ACMA Open Cabler Registration (Coaxial & Aerial)',
    detail: 'Active endorsements ONLY: Coaxial (C) and Aerial (A). Optical Fibre requires ICTCBL322 + TITAB upgrade.',
    status: 'active',
  },
  {
    id: 'cred-licence',
    name: 'Full Victorian Driver’s Licence (Manual & Auto) + Own Vehicle',
    detail: 'Clean licence & personal vehicle — critical for Bundoora Field Station and civil survey sites.',
    status: 'active',
  },
  {
    id: 'cred-heights',
    name: 'Working at Heights (RIIWHS204D) & Roof Telecoms (ICTWHS201)',
    detail: 'Prior accredited tickets (note RIIWHS204D updated to RIIWHS204E; check Tier-1 refresher policy).',
    status: 'active',
  },
  {
    id: 'cred-it-certs',
    name: 'AZ-104, AZ-900, ITIL 4 Foundation, CSM, ISO 27001 & AQF 5 IT Diploma',
    detail: 'Verified IT & cloud credentials (AQF 5 Diploma — does NOT block Victorian Skills First funding).',
    status: 'active',
  },
  {
    id: 'cred-verify-2026',
    name: '2026 Draft Course Applications (CPP41126 & UEE22020)',
    detail: 'Not completed — obtain written withdrawal/non-commencement confirmation before 15/01/2027.',
    status: 'verify',
  },
  {
    id: 'cred-verify-ict',
    name: 'Prior Telecoms Coursework (15 ICT/BSB Units)',
    detail: 'Confirm via USI transcript whether full Cert III was conferred vs. Statement of Attainment.',
    status: 'verify',
  },
  {
    id: 'cred-exp-firstaid',
    name: 'First Aid & CPR (HLTAID009 / HLTAID011)',
    detail: 'Expired — fast-track refreshable in 1–2 days (~$120–$180) only when employer-mandated.',
    status: 'expired',
  },
  {
    id: 'cred-exp-ewp',
    name: 'EWP Under 11m (RIIHAN301E), Traffic Control (RIIWHS205D/302D), Gas Test (MSMWHS217)',
    detail: 'Expired — never list as active; renew only if a confirmed paid role requires it.',
    status: 'expired',
  },
  {
    id: 'cred-never-list',
    name: 'RSA, WWCC, Structured/Optical Fibre (until upgraded), MS-102, MD-102, SC-300, CompTIA, Cisco CCNA',
    detail: 'Not currently held — never claim on applications or enrolments.',
    status: 'never-claim',
  },
];

export const TICKET_OUTLAY = {
  lean: '≈ $889–$919 (Utilities TTM $230 or STLI $260)',
  full: '≈ $1,684 (full TC1+TMI1 $1,025)',
} as const;

export const TICKET_BOOKINGS: TicketBooking[] = [
  {
    id: 'tk-whitecard',
    dateLabel: 'Thu 10 Dec 2026 · 09:00–16:00',
    ticket: 'White Card',
    unit: 'CPCWHS1001',
    provider: 'Short Courses Australia',
    location: 'L1, 350 Collins St, Melbourne CBD',
    cost: '$100',
    status: 'registered',
    note: 'Registered — complete student-portal details before class. Same-day Statement of Attainment valid 60 days while card is posted.',
  },
  {
    id: 'tk-gas',
    dateLabel: 'Fri 11 Dec 2026 · 11:30–16:30',
    ticket: 'Gas Test Atmospheres',
    unit: 'MSMWHS217',
    provider: 'Milcom Institute',
    location: 'Truganina, VIC',
    cost: '$165',
    status: 'planned',
    note: 'Half-day practical (telecom pits, hazardous atmospheres).',
  },
  {
    id: 'tk-firstaid',
    dateLabel: 'Sat 12 Dec 2026 · 09:00–13:00',
    ticket: 'First Aid & CPR',
    unit: 'HLTAID011 (incl. HLTAID009)',
    provider: 'Australia Wide First Aid',
    location: 'L8, 131 Queen St, Melbourne CBD',
    cost: '$119',
    status: 'planned',
    note: 'Blended — finish online quiz by 23:59 Fri; same-day digital certificate.',
  },
  {
    id: 'tk-ewp',
    dateLabel: 'Mon 14 Dec 2026 · 08:00–15:30',
    ticket: 'EWP Under 11m',
    unit: 'RIIHAN301E / EWPA Yellow Card',
    provider: 'Start Training',
    location: '16 Enterprise Way, Sunshine West',
    cost: '$275 (sale)',
    status: 'planned',
    note: '1-day practical: Boom <11m, Scissor Lift, Vertical Lift.',
  },
  {
    id: 'tk-traffic',
    dateLabel: 'Wed 16–Fri 18 Dec OR Mon 21 Dec 2026',
    ticket: 'Traffic Control (VIC)',
    unit: 'TC1+TMI1 (RIISS00058/60) · STLI · Utilities TTM — stream TBC',
    provider: 'Short Courses Australia (Port Melbourne) OR Edway (CBD)',
    location: 'Port Melbourne / Melbourne CBD',
    cost: '$230–$1,025',
    status: 'blocked',
    note: 'Confirm the stream and employer letter with the employer before paying. Utilities TTM needs a signed employer letter + current White Card.',
  },
];

export const RPL_RECORDS: RplRecord[] = [
  {
    id: 'rpl-whitecard',
    title: 'Victorian White Card',
    issued: 'Active',
    unitsOrCode: 'CPCCOHS1001A → CPCCWHS101',
    transferType: 'Free Credit Transfer',
    guidance:
      'Present physical White Card + USI transcript at RMIT Orientation for free Credit Transfer wherever CPCCWHS101 construction induction overlaps.',
  },
  {
    id: 'rpl-telecoms',
    title: 'Prior Telecoms Network Coursework',
    issued: '2017',
    unitsOrCode: '15 ICT/BSB units (ICTBWN305, ICTTEN302, ICTCBL309/310/306/220/237/236/303, ICTDRE303, ICTTEN207/201/202, BSBSUS401, ICTWHS204)',
    transferType: 'No Direct Transfer',
    guidance:
      'Does not exempt units inside CPP41721 Surveying. Only relevant for ICT30524 or UEE22025 WHS/sustainability electives where training.gov.au marks national equivalence.',
  },
  {
    id: 'rpl-hvac',
    title: 'Prior Commercial HVAC Trade Modules',
    issued: '2016–2018',
    unitsOrCode: 'UEE11 trade electrical, refrigeration cycle & safety modules',
    transferType: 'Fee-Based RPL / Gap',
    guidance:
      '8–10 years old across UEE11 → UEE package updates (new R32 refrigerant & AS/NZS 3000 rules). TAFEs usually reject auto-CT; in UEE22025 attending fresh units is cheaper/faster than per-unit RPL.',
  },
  {
    id: 'rpl-heights',
    title: 'Working Safely at Heights & Roof Telecoms',
    issued: '2017',
    unitsOrCode: 'RIIWHS204D (now RIIWHS204E) & ICTWHS201',
    transferType: 'Fee-Based RPL / Gap',
    guidance:
      'Valid prior training, though Tier-1 civil/commercial contractors often enforce a 2–3 year internal refresher (~$200–$300, 1 day) before live harness work.',
  },
  {
    id: 'rpl-diploma',
    title: 'Diploma of Information Technology',
    issued: 'AQF Level 5',
    unitsOrCode: 'AQF 5 Diploma (not a Bachelor’s degree)',
    transferType: 'No Direct Transfer',
    guidance:
      'Does not grant unit credit in CPP41721, but satisfies tertiary academic entry/literacy requirements and does NOT block Skills First subsidies under current VIC rules.',
  },
];

export const CONTINGENCY_SCENARIOS: ContingencyScenario[] = [
  {
    id: 'default',
    label: 'Default: No FT Offer Yet',
    window: 'Dec 2026 – Feb 2027',
    headline: 'Execute RMIT CPP41721 Semester 1 (08/02/2027) + Local Bridge Shifts',
    feeRisk: '$1,350 concession (w/ HCC) or $6,750 SF + $570.40–$665.50 fees/parking',
    primaryAction:
      'Clear Gates 1–4, lodge RMIT Direct application for CPP41721 now, keep 3 days/wk open for >= $33.85/hr casual bridge shifts, and articulate into part-time CPP50121 in July 2027 via VSL.',
    steps: [
      'Pull USI transcript and clear any 2026 course drafts in writing before 15/01/2027.',
      'Lock Workforce Australia DSS 3.11.3.10 approval — or lodge Austudy early so Health Care Card is active before 08/02/2027.',
      'Work 15–22 hrs/wk in local non-hospitality casual roles (>= $33.85/hr) on non-Bundoora days.',
      'Continue direct outreach on active tech/field applications in parallel.',
    ],
    recommendedStudyPath: 'CPP41721 (RMIT, Sem 1 08/02/2027) → CPP50121 (PT, Jul 2027)',
  },
  {
    id: 'pre-feb',
    label: 'Scenario A: FT Offer BEFORE 08/02/2027',
    window: '09/12/2026 – 07/02/2027',
    headline: 'Accept Full-Time Tech/Field Offer Immediately & Pivot to Part-Time Study',
    feeRisk: '$0 RMIT tuition lost (withdraw/defer prior to commencement)',
    primaryAction:
      'Do not turn down an $85k–$120k+ full-time offer for full-time weekday TAFE. Accept the role and pivot study into part-time before Swinburne’s 24/02/2027 cutoff.',
    steps: [
      'Accept the full-time tech/field offer immediately ($0 wage sacrifice beats full-time TAFE).',
      'If a telecoms/field role requests Optical Fibre, complete 2-day $550 ICTCBL322 at FST North Melbourne + $25 TITAB upgrade.',
      'Before 24/02/2027: switch to Runner-Up 1 (UEE62122 Swinburne Hawthorn, starting 01/03/2027, verifying PT timetable) OR Runner-Up 2 (UEE22025 PT Holmesglen Moorabbin, Tue/Thu 5:30–9pm + Sat 8am–3:30pm) OR defer CPP41721 to July 2027.',
    ],
    recommendedStudyPath: 'UEE62122 PT (Swinburne 01/03) or UEE22025 PT (Holmesglen) or Defer CPP41721',
  },
  {
    id: 'mid-sem',
    label: 'Scenario B: FT Offer 08/02 – 31/03/2027',
    window: 'Weeks 1–7 (Pre-Census)',
    headline: 'Negotiate 2 Bundoora Days OR Withdraw Cleanly Before 31/03/2027 Census',
    feeRisk: '$0 tuition liability if withdrawn on or before 31/03/2027 Census Date',
    primaryAction:
      'Test employer flexibility first (CPP41721 only runs ~16 teaching weeks to June). If weekday Bundoora labs clash, withdraw on/before 31/03/2027 with zero fee penalty.',
    steps: [
      'Ask the employer whether compressed hours, a 4-day start, or unpaid leave can cover 2 Bundoora days/wk until June 2027.',
      'If weekday labs cannot be accommodated, withdraw cleanly in RMIT Enrolment Online on or before 31/03/2027.',
      'Retain full-time income and re-enter part-time (UEE62122 / UEE22025 PT / Surveying) in Semester 2, 2027.',
    ],
    recommendedStudyPath: 'Keep full-time income → Re-enter PT in Semester 2, 2027',
  },
  {
    id: 'post-census',
    label: 'Scenario C: FT Offer AFTER 31/03/2027',
    window: 'April – June 2027 (Post-Census)',
    headline: 'Finish Final 8–10 Weeks of CPP41721 & Switch Stage 2 (CPP50121) to Part-Time',
    feeRisk: 'Sem 1 tuition already locked — protect the credential!',
    primaryAction:
      'Only 8–10 weeks remain to finish CPP41721 in June 2027. Negotiate temporary leave/flexibility for remaining Bundoora lab days so you keep BOTH the job and the AQF 4 Surveying qualification.',
    steps: [
      'Negotiate temporary LWOP or compressed weeks for the final 8–10 weeks of Bundoora field assessments.',
      'Complete CPP41721 in June 2027 so your Sem 1 investment converts into a permanent national qualification.',
      'Switch Stage 2 (CPP50121 Diploma of Surveying) to part-time in July 2027 or February 2028 alongside paid work.',
    ],
    recommendedStudyPath: 'Finish CPP41721 (Jun 2027) → CPP50121 Part-Time (Jul 2027 / Feb 2028)',
  },
];

export interface CourseDeepDive {
  id: string;
  headline: string;
  structure?: string;
  delivery?: string;
  fees?: string[];
  timeline?: string[];
  outcomes?: Array<{ role: string; salary?: string }>;
  tips?: string[];
  unverified?: string[];
}

export const COURSE_DEEP_DIVES: Record<string, CourseDeepDive> = {
  B5: {
    id: 'B5',
    headline:
      'RMIT’s AQF 4 → 5 surveying pathway: a 6-month Certificate IV then a 1-year Diploma, with two Bundoora field days a week and guaranteed entry between them.',
    structure:
      'Cert IV CPP41721 = 15 units (3 core + 12 electives; Surveying needs ≥6 Group A). Core as delivered: CPPSSI3020, CPPSSI4025, CPPSSI4036. Diploma CPP50121 = 16 units (8 core + 8 electives); core as delivered: CPPSSI5047, 5048, 5053, 5054, 5058, 5065, 5061, 5057 (RMIT plans C4417 / C5416).',
    delivery:
      'Cert IV: 2 practical field days at Bundoora + 2 online classwork days each week, plus take-home study. Diploma: City + Bundoora, one practical day a week and WIL project work. Learn total station and GNSS capture, set-out, GIS, CAD drawings, plans of survey, map production and image processing.',
    fees: [
      'Cert IV (Skills First): $6,750 tuition or $1,350 concession; SSAF $193 / $97.90; compulsory $335 HP Prime + Quickclose kit → ~$7,278 or ~$1,783.',
      'Diploma (Skills First): $12,000 + $386 SSAF + $335 kit → ~$12,721; full fee ~$20,471. VSL cap $19,984.',
      'Not named on the Free TAFE list — budget for Skills First fees.',
    ],
    timeline: [
      'Apply from 03/08/2026 via RMIT Direct (VTAC code 3200372114 if applying through VTAC).',
      'Orientation 01–05/02/2027; Semester 1 classes start 08/02/2027.',
      'Last day to add Sem 1 classes 19/02/2027; Sem 1 census (debt cliff) 31/03/2027.',
      'Cert IV finishes ~July; Diploma Semester 2 classes start 12/07/2027 (Sem 2 census 31/08/2027), or start the Diploma in Sem 1 2028.',
    ],
    outcomes: [
      { role: 'Survey Technician', salary: '~$93k advertised (SEEK, Dec 2026)' },
      { role: 'Engineering Surveyor', salary: '~$120k advertised (SEEK, Dec 2026)' },
      { role: 'GIS / GPS Officer', salary: 'By industry: Mining $135k, Construction $104k, Gov/Defence $101k' },
    ],
    tips: [
      'The $335 HP Prime + Quickclose kit is compulsory, not optional.',
      'Field days are fixed (2/week Cert IV, 1/week Diploma) — roster work around them.',
      'Census (31/03 and 31/08) is the debt cliff; last day to add Sem 1 is 19/02.',
      'Apply early — RMIT closes applications when places fill.',
      'VSL cap ($19,984) barely exceeds the full Diploma fee ($19,750) — confirm eligibility first.',
      'For credit/RPL, lodge full syllabi (topics, outcomes, assessment weightings), not just transcripts.',
      'Maths drives attrition — refresh algebra, trigonometry and coordinate geometry before February.',
      'No registration is needed to work as a technician; cadastral sign-off must be by a registered surveyor.',
    ],
    unverified: [
      'English entry requirement not published on the RMIT page.',
      'AutoCAD / Civil 3D / 12d are not named by RMIT (page says “computer-aided drawings” and “spatial software”).',
      'Diploma concession rate not shown in the 2027 table.',
      'Free TAFE absence checked on the landing page only.',
      'SSSI / Surveyor Registration Board sites were unreachable at research time.',
    ],
  },
  A1: {
    id: 'A1',
    headline:
      'Swinburne Advanced Diploma of Engineering Technology (Electrical) — a controls/SCADA technician pathway, not an electrician licence.',
    structure:
      'AQF 6, 2 years FT or equivalent PT. Representative units: UEECD0003, UEEEL0079, UEEIC0013, UEEIC0014, UEEIC0015.',
    delivery: 'Mixed face-to-face, labs and online at Hawthorn.',
    fees: [
      'Skills First $16,130; full fee $20,950; VSL cap $19,984; SSAF $386.',
      'Not Free TAFE.',
    ],
    timeline: ['Starts 01/03/2027; apply by 24/02/2027 (direct, or VTAC 3400271114).'],
    outcomes: [
      { role: 'Electrical / engineering technician', salary: 'SEEK electrical engineer median ~$117.5k' },
    ],
    tips: [
      'This does not grant an A-Grade electrician licence — it is a controls/SCADA technician path.',
      'Budget the $16,130 Skills First fee (full $20,950) or use the $19,984 VSL; confirm the part-time timetable.',
    ],
  },
  B4: {
    id: 'B4',
    headline:
      'Swinburne Diploma of Engineering Technology (Mechatronics) — fast, full-fee, with four intakes a year.',
    structure:
      'AQF 5, 12 months FT or PT. Representative units: MEM16006, MEM30012, MEM09229, MEM30031, MEM23003.',
    delivery: 'Daytime labs at Hawthorn.',
    fees: ['Full fee $12,900 + SSAF $386; no Skills First place.'],
    timeline: [
      'Four 2027 intakes: 01/03 (apply 24/02), 03/05 (28/04), 26/07 (21/07), 04/10 (29/09).',
    ],
    outcomes: [
      { role: 'Automation / robotics / manufacturing technician', salary: 'SEEK mechatronics engineer median ~$90k' },
    ],
    tips: [
      'Use code MEM50222 on forms; the page title is “Diploma of Engineering – Technical (Mechatronics)”.',
      'Full-fee only — confirm the VSL amount and cap before census.',
    ],
    unverified: ['VSL amount not published on the course page.'],
  },
  B1: {
    id: 'B1',
    headline:
      'Electrician pathway: a 9-week pre-apprenticeship then a 4-year apprenticeship — the employer contract is the real gate.',
    structure:
      'UEE22025 (AQF 2, 9 wks FT / 18 wks PT) → UEE30820 (AQF 3, 4-yr apprenticeship). Core: UEECD0007, UEECD0038, CPCWHS1001, UEECD0046, UEECD0009, UEERE0087, UEECD0021, UEECD0052.',
    delivery: 'Holmesglen Moorabbin; UEE30820 is employer-based.',
    fees: [
      'UEE22025: Free TAFE, or $2,280 Skills First / $456 concession + $240 materials.',
      'UEE30820: $7,196 Skills First / $1,440 concession + $490 materials.',
    ],
    timeline: [
      'UEE30820: rolling, monthly employer-contract intakes.',
      '⚠️ Holmesglen’s UEE22025 page currently says it is no longer accepting new applications — confirm 2027 intake by phone (1300 639 888).',
    ],
    outcomes: [
      { role: 'Electrician (after apprenticeship)', salary: 'SEEK electrician median ~$110k' },
    ],
    tips: [
      'The apprenticeship clock starts with a signed employer contract (Delta number), not after the Cert II.',
      'Taking the Free TAFE pre-apprenticeship can consume your one Free TAFE entitlement; paying the $456 concession preserves it.',
      'PPE adds ~$200–$250 (steel-capped boots, safety pants, glasses, work shirt).',
    ],
    unverified: ['2027 UEE22025 intake dates — the page says no longer accepting new applications.'],
  },
  B2: {
    id: 'B2',
    headline:
      'Commercial HVAC/refrigeration apprenticeship — compare RMIT and Box Hill; Box Hill is far cheaper for the same code.',
    structure:
      'UEE32225 (AQF 3), ~4 yrs FT (RMIT, 1,254 nominal hrs) or 3.5 yrs PT (Box Hill). Skills: refrigeration cycle, refrigerant handling, electrical control, commissioning, ARC licence.',
    delivery: 'RMIT Melbourne City or Box Hill; apprenticeship-based.',
    fees: [
      'RMIT Skills First $15,000 / $3,000 concession + SSAF $677.16.',
      'Box Hill 2027 apprenticeship $3,469 / $693 concession + $554 initial + $328 annual materials. No Free TAFE.',
    ],
    timeline: [
      'Box Hill starts 28/01/2027, apply by 03/02/2027 (Thursday PT); RMIT rolling via Apprenticeship Network.',
    ],
    outcomes: [
      { role: 'Refrigeration / air-conditioning mechanic', salary: 'SEEK air-conditioning technician median ~$97.5k' },
    ],
    tips: [
      'The training contract (employer sponsor) is the real gate, not the TAFE application.',
      'Graduates still need the ARC refrigerant handling licence.',
    ],
  },
  B6: {
    id: 'B6',
    headline:
      'Building & construction vs BIM: CPC50220 is site management; 22627VIC is design/BIM and not Free TAFE.',
    structure:
      'CPC50220 (AQF 5): CPCCBC4012, 4014, 4001, 4053, 4009. 22627VIC (AQF 6): VU23454, VU23456, VU23442, VU23449.',
    delivery: 'Holmesglen Chadstone; CPC50220 PT/blended, 22627VIC on campus.',
    fees: [
      'CPC50220: Free TAFE ($0 + $165 activities + $85/sem GSF); otherwise $16,170 Skills First / $34,540 full.',
      '22627VIC: full $33,794 + $165 + GSF; no Free TAFE.',
    ],
    timeline: [
      'CPC50220 assessment blocks align to Feb/Apr/Jul/Oct; 22627VIC Feb/Jul. Exact 2027 dates not published.',
    ],
    outcomes: [
      { role: 'Site supervisor / estimator / contract administrator', salary: 'SEEK construction manager median ~$180k' },
      { role: 'BIM / architectural technician (22627VIC)', salary: 'SEEK building designer median ~$90k' },
    ],
    tips: [
      'The CPC50220 blended stream is experience-gated (3 yrs supervisory) — otherwise take the classroom stream.',
      'Pick by career target: site management (CPC50220) vs design/BIM (22627VIC).',
    ],
    unverified: ['Exact 2027 intake dates for both codes.'],
  },
  A3: {
    id: 'A3',
    headline:
      'Fibre/cabling bolt-on or fuller telecoms qualification — the 2-day unit only upgrades ACMA registration with a TITAB lodgement.',
    structure:
      'ICTCBL322 (single unit, 2 days) or ICT30524 (AQF 3, 52 weeks, 16 units). Representative core: ICTTEN317, ICTTEN315, ICTTEN208, ICTWHS204, ICTCBL247, plus ICTCBL322.',
    delivery: 'Future Skills Training, North Melbourne; face-to-face.',
    fees: [
      'ICTCBL322: $550; ICT30524: $6,500. Private fee-for-service — no Skills First/Free TAFE impact.',
    ],
    timeline: ['Rolling/book online; 2027 dates not published — enquire with FST.'],
    outcomes: [
      { role: 'Telecoms technician / fibre splicer / data-centre cabler', salary: 'SEEK telecommunications technician median ~$84.75k' },
    ],
    tips: [
      'ICTCBL322 is a unit, not a qualification — you must also lodge the TITAB form and pay the TITAB fee.',
      'The 52-week ICT30524 is the fuller pathway; the 2-day course is a bolt-on.',
    ],
    unverified: ['2027 intake dates.'],
  },
  A2: {
    id: 'A2',
    headline:
      'Instrumentation/controls: RMIT has no direct entry — you need an employer apprenticeship; UEE40420 is post-trade only.',
    structure:
      'UEE42220 (AQF 4, 4-yr apprenticeship, 1,280 hrs) or UEE40420 (~70 hrs online + 1 week practical). Skills: process control, instrumentation calibration, PLC/SCADA, loop tuning, hazardous areas.',
    delivery: 'RMIT Melbourne City; Volt Edge for UEE40420.',
    fees: [
      'UEE42220: $19,400 Skills First / $3,880 concession + SSAF $691.20; not VSL-eligible.',
      'UEE40420: Volt Edge QLD-funded $400 / $280 concession; VIC commercial price not published.',
    ],
    timeline: ['Employer training contract, rolling — no public dates.'],
    outcomes: [
      { role: 'Instrumentation / controls technician', salary: 'SEEK instrumentation technician median ~$95k' },
    ],
    tips: [
      'UEE40420 requires an A-Grade electrician licence — enforced, not advisory.',
      'Without an employer sponsor, this pathway is blocked in 2027.',
    ],
    unverified: ['Volt Edge VIC commercial fee and Thomastown campus; exact 2027 dates.'],
  },
  A4: {
    id: 'A4',
    headline:
      'Cyber security Cert IV — Free TAFE at Holmesglen only if you already hold ICT30120.',
    structure:
      '22603VIC (AQF 4), 1 yr FT / 2 yrs PT. Units: VU23213, VU23217, VU23223, VU23220, ICTPRG435.',
    delivery: 'Holmesglen Chadstone (also Swinburne Hawthorn, RMIT City).',
    fees: [
      'Holmesglen Free TAFE ($0 + $250 materials + $85/sem GSF); otherwise $4,655 Skills First / $931 concession / $11,919 full.',
      'Swinburne $6,090 Skills First / $13,400 full (not Free TAFE).',
    ],
    timeline: [
      'Holmesglen Feb/Apr/Jul/Oct; Swinburne 01/03 (apply 24/02) and 02/08 (apply 28/07). Exact Holmesglen 2027 dates not published.',
    ],
    outcomes: [
      { role: 'Junior cyber analyst / SOC technician', salary: 'SEEK cyber security analyst median ~$106k' },
    ],
    tips: [
      'The Free TAFE place is conditional on holding ICT30120 — without it you pay $4,655.',
      'Swinburne’s identical code is Skills First, not Free TAFE.',
    ],
    unverified: ['Exact Holmesglen 2027 intake dates.'],
  },
  B7: {
    id: 'B7',
    headline:
      'Allied health assistance — tuition can be free, but placement compliance (WWCC, police check, immunisations, First Aid) is the bottleneck.',
    structure:
      'HLT43021 (AQF 4), 1 yr FT, 2.5 class days/wk. Units: HLTINF006, HLTAHA027, CHCCCS038, HLTWHS002, BSBMED301.',
    delivery: 'Holmesglen Moorabbin; compulsory unpaid clinical placement.',
    fees: [
      'Free TAFE ($0 + $50 materials + $85/sem GSF); otherwise $4,444 Skills First / $889 concession / $23,937 full.',
    ],
    timeline: ['Feb/Jul/Apr pattern; exact 2027 dates not published.'],
    outcomes: [
      { role: 'Allied health assistant (therapy/physio/OT)', salary: 'SEEK allied health assistant median ~$70k; public Grade 3 ceiling ~$76.5k' },
    ],
    tips: [
      'Start WWCC, police check, immunisations and HLTAID011 First Aid early — placement cannot start without them.',
      'Free TAFE covers tuition only; the public pay ceiling still applies.',
    ],
    unverified: ['Exact 2027 intake dates; placement hours/compliance cost.'],
  },
  B8: {
    id: 'B8',
    headline:
      'Laboratory techniques — four campus days a week for a year; not Free TAFE and no VSL.',
    structure:
      'MSL40122 (AQF 4), 1 yr FT, 34 teaching weeks. Units: MSL944002, MSL934008, MSL924005, MSL934009; electives MSL973028, MSL974034.',
    delivery: 'Holmesglen Moorabbin, Mon/Tue/Thu/Fri (22+ hrs/wk).',
    fees: [
      '$4,290 Skills First / $858 concession / $17,765 full; + $85/sem GSF. No Free TAFE, no VSL.',
    ],
    timeline: ['February 2027 (provider page gives no exact date).'],
    outcomes: [
      { role: 'Pathology / medical lab assistant; food/pharma QC technician', salary: 'SEEK laboratory technician median ~$77.5k' },
    ],
    tips: [
      'Four campus days a year makes this the least compatible with full-time work.',
      'The fee is upfront — budget $4,290 or $858 with a concession card.',
    ],
    unverified: ['Exact Feb 2027 start date; ~$700 lab gear/immunisation estimate.'],
  },
  B3: {
    id: 'B3',
    headline:
      'EV charging infrastructure — licence-gated: you must already be a qualified/A-Grade electrician.',
    structure:
      '22609VIC (1 day + pre-reading): VU23286 (design EVCI ≤22 kW), VU23287 (test/commission). AURSS00064 is a separate automotive EV skill set.',
    delivery: 'Holmesglen Moorabbin; Solar Victoria/provider cohorts.',
    fees: ['Free for eligible students via Solar Victoria funding; no tuition listed; no VSL.'],
    timeline: ['Rolling cohorts; 2027 dates not published.'],
    outcomes: [
      { role: 'EV charging designer/commissioner (licensed)', salary: 'SEEK electrician median ~$110k (licensed)' },
    ],
    tips: [
      'The A-Grade licence is checked with evidence before enrolment — not an entry-level solar course.',
      'AURSS00064 is a separate automotive EV skill set for qualified mechanics.',
    ],
    unverified: ['2027 intake dates; AURSS00064 eligibility (training.gov.au returned a stub).'],
  },
};

export const SOURCE_DOCS = [
  { file: 'README.md', title: 'Executive Summary & Quick Comparison', size: '9.4 KB' },
  { file: '01_profile_and_fit_analysis.md', title: 'Profile, Stickability & Study Format ROI', size: '37.3 KB' },
  { file: '02_course_evaluation_matrix.md', title: '12-Pathway Matrix & 2027 VIC TAFE Verification', size: '49.7 KB' },
  { file: '03_recommendation_and_rationale.md', title: '#1 Recommendation, Runner-Ups & Exclusions', size: '26.5 KB' },
  { file: '04_2027_enrolment_and_cashflow_plan.md', title: 'Gates, Timeline, Logistics, RPL & Cashflow', size: '25.0 KB' },
  { file: '05_tickets_and_training_booking_plan.md', title: 'Melbourne Tickets & Training Booking Plan', size: '4.5 KB' },
] as const;
