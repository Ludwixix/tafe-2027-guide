export type PlanPhase = 'prepare' | 'apply' | 'enrol' | 'funding' | 'start' | 'tickets';
export type TaskStatus = 'done' | 'in-progress' | 'todo' | 'blocked';

export interface PlanTask {
  id: string;
  phase: PlanPhase;
  title: string;
  detail: string;
  due?: string;
  status: TaskStatus;
  link?: { label: string; url: string };
}

export const PHASES: Array<{ id: PlanPhase; label: string; blurb: string }> = [
  {
    id: 'prepare',
    label: '1. Prepare & evidence',
    blurb: 'Confirm identity, transcript and prior-study records before applying.',
  },
  {
    id: 'apply',
    label: '2. Apply to RMIT',
    blurb: 'Lodge the direct application for CPP41721 (C4417), Semester 1 2027.',
  },
  {
    id: 'enrol',
    label: '3. Enrol & pay',
    blurb: 'Accept the offer, enrol units, sort fees and the compulsory kit.',
  },
  {
    id: 'funding',
    label: '4. Funding & Centrelink',
    blurb: 'Skills First declaration, VSL for the Diploma, and reporting obligations.',
  },
  {
    id: 'start',
    label: '5. Start & census',
    blurb: 'Class start, last day to add, and the census debt cliff.',
  },
  {
    id: 'tickets',
    label: '6. Field tickets & employer',
    blurb: 'Credential readiness for field/telecom work alongside study.',
  },
];

export const PLAN_TASKS: PlanTask[] = [
  {
    id: 'prep-usi',
    phase: 'prepare',
    title: 'Pull your USI VET transcript',
    detail: 'Export your myID VET transcript and store it with your application documents.',
    due: 'Before applying',
    status: 'todo',
    link: { label: 'USI portal', url: 'https://www.usi.gov.au' },
  },
  {
    id: 'prep-quals',
    phase: 'prepare',
    title: 'Obtain testamurs for prior study',
    detail: 'Request testamurs for qualifications not shown on the transcript before claiming them for credit.',
    status: 'todo',
  },
  {
    id: 'prep-withdraw',
    phase: 'prepare',
    title: 'Clear any dormant 2026 enrolments',
    detail: 'Request written withdrawal/non-commencement from any prior RTO so 2027 Skills First is clean.',
    due: '15/01/2027',
    status: 'todo',
  },
  {
    id: 'prep-skillsfirst',
    phase: 'prepare',
    title: 'Confirm Skills First eligibility and concession',
    detail: 'Check prior qualifications, the one-Free-TAFE rule, and Health Care Card eligibility.',
    due: '15/01/2027',
    status: 'todo',
    link: { label: 'Free TAFE eligibility', url: 'https://www.vic.gov.au/free-tafe-eligibility' },
  },
  {
    id: 'prep-centrelink',
    phase: 'prepare',
    title: 'Confirm Centrelink and Health Care Card status',
    detail: 'Confirm reporting obligations and HCC validity for concession fees before enrolling.',
    due: '15/01/2027',
    status: 'todo',
  },
  {
    id: 'apply-rmit',
    phase: 'apply',
    title: 'Lodge RMIT Direct application for CPP41721 (C4417)',
    detail: 'Apply early for Certificate IV in Surveying and Spatial Information Services, Semester 1 2027 (classes 08/02/2027). Places close when full.',
    due: 'ASAP / by 15/01/2027',
    status: 'todo',
    link: {
      label: 'RMIT C4417 apply',
      url: 'https://www.rmit.edu.au/study-with-us/levels-of-study/vocational-study/certificates/certificate-iv-in-surveying-and-spatial-information-services-c4417/apply-now',
    },
  },
  {
    id: 'apply-docs',
    phase: 'apply',
    title: 'Attach transcript, ID and testamurs',
    detail: 'Upload the USI transcript, photo ID, and any testamurs for prior qualifications.',
    status: 'todo',
  },
  {
    id: 'apply-vtac',
    phase: 'apply',
    title: 'Optional: VTAC application (code 3200372114)',
    detail: 'Only needed if applying to multiple VTAC preferences; RMIT Direct is sufficient for one program.',
    status: 'todo',
  },
  {
    id: 'apply-confirm',
    phase: 'apply',
    title: 'Save the RMIT acknowledgement / offer',
    detail: 'Keep the application acknowledgement and any offer; check the portal for outstanding items.',
    status: 'todo',
  },
  {
    id: 'enrol-accept',
    phase: 'enrol',
    title: 'Accept the offer and enrol in units',
    detail: 'Complete enrolment for the 15-unit Cert IV (3 core + 12 electives; Surveying needs ≥6 Group A).',
    due: 'Feb 2027',
    status: 'todo',
  },
  {
    id: 'enrol-fees',
    phase: 'enrol',
    title: 'Pay or defer fees; apply concession/VSL',
    detail: 'Cert IV Skills First $6,750 ($1,350 concession) + SSAF + $335 kit. Diploma later: $12,000 SF; VSL cap $19,984.',
    due: 'Before census',
    status: 'todo',
  },
  {
    id: 'enrol-kit',
    phase: 'enrol',
    title: 'Buy the compulsory $335 HP Prime + Quickclose kit',
    detail: 'Compulsory for the surveying course — budget it before orientation.',
    status: 'todo',
  },
  {
    id: 'enrol-orientation',
    phase: 'enrol',
    title: 'Attend orientation (01–05/02/2027)',
    detail: 'Attend orientation, confirm the Bundoora field-day timetable, and submit Credit Transfer evidence.',
    due: '01–05/02/2027',
    status: 'todo',
  },
  {
    id: 'fund-skillsfirst',
    phase: 'funding',
    title: 'Submit the Skills First declaration',
    detail: 'Complete the declaration at enrolment and keep a copy.',
    status: 'todo',
  },
  {
    id: 'fund-vsl',
    phase: 'funding',
    title: 'Request VSL for the Diploma (later)',
    detail: 'VSL cap $19,984; confirm eligibility before the Diploma census.',
    status: 'todo',
  },
  {
    id: 'fund-centrelink',
    phase: 'funding',
    title: 'Report study to Centrelink',
    detail: 'Update your study details and income reporting once enrolled.',
    status: 'todo',
  },
  {
    id: 'start-classes',
    phase: 'start',
    title: 'Classes start 08/02/2027',
    detail: 'Semester 1 begins; 2 field days at Bundoora + 2 online classwork days each week.',
    due: '08/02/2027',
    status: 'todo',
  },
  {
    id: 'start-add',
    phase: 'start',
    title: 'Last day to add Sem 1 classes',
    detail: '19/02/2027 — confirm your unit load before this date.',
    due: '19/02/2027',
    status: 'todo',
  },
  {
    id: 'start-census',
    phase: 'start',
    title: 'Sem 1 census — debt cliff',
    detail: '31/03/2027 — last day to withdraw without tuition liability.',
    due: '31/03/2027',
    status: 'todo',
  },
  {
    id: 'ticket-whitecard',
    phase: 'tickets',
    title: 'White Card (CPCWHS1001)',
    detail: 'Book the White Card and add your USI to the provider portal before class.',
    status: 'todo',
  },
  {
    id: 'ticket-gas',
    phase: 'tickets',
    title: 'Gas Test Atmospheres (MSMWHS217)',
    detail: 'Book the half-day practical before field or telecom work.',
    status: 'todo',
  },
  {
    id: 'ticket-firstaid',
    phase: 'tickets',
    title: 'First Aid & CPR (HLTAID011 / 009)',
    detail: 'Book a blended course and finish the online component first.',
    status: 'todo',
  },
  {
    id: 'ticket-ewp',
    phase: 'tickets',
    title: 'EWP Under 11m (RIIHAN301E / EWPA)',
    detail: 'Book the one-day practical if the role needs elevated work.',
    status: 'todo',
  },
  {
    id: 'ticket-traffic',
    phase: 'tickets',
    title: 'Traffic Control (VIC) — confirm stream',
    detail: 'Confirm Utilities TTM vs TC1+TMI1 (or STLI) and any employer letter before paying.',
    status: 'todo',
  },
  {
    id: 'ticket-titab',
    phase: 'tickets',
    title: 'ACMA cabler registration',
    detail: 'Maintain Open registration and lodge TITAB upgrades for new endorsements.',
    status: 'todo',
  },
  {
    id: 'ticket-employer',
    phase: 'tickets',
    title: 'Employer certification pack',
    detail: 'Send certifications and references when an employer requests them.',
    status: 'todo',
  },
];
