// Card-level fields only. The detail-page prose lives in
// digitalising-ibs-travel-reimbursements.data.js and spreads this object.
import thumbnailImg from './Project-4.png';
import thumbnailWebp from './Project-4.webp';
import cardApp from './card-app.webp';

export default {
  id: 'digitalising-ibs-travel-reimbursements',
  status: 'published',
  order: 1, // leads Selected Work: applied, real-world product work first (2026-11-24)
  title: {
    en: 'Digitalising IBS Travel Reimbursements',
    de: 'Digitalisierung der IBS Fahrtkostenerstattung',
  },
  subtitle: {
    en: 'From paper forms and scattered Excel files to one traceable reimbursement workflow',
    de: 'Von Papierformularen und verstreuten Excel-Dateien zu einem nachvollziehbaren Erstattungsworkflow',
  },
  tagline: {
    en: 'A reimbursement process researched from the inside, translated into requirements, and rebuilt as a working application.',
    de: 'Ein Erstattungsprozess, von innen erforscht, in Anforderungen übersetzt und als funktionierende Anwendung neu gebaut.',
  },
  role: {
    en: 'Solo UX Engineer — Research, Design System & Full-Stack',
    de: 'Alleinverantwortlich als UX Engineer — Research, Designsystem & Full-Stack',
  },
  // The homepage card's one meta line; `role` is the full wording.
  cardRole: {
    en: 'Solo UX Engineer',
    de: 'UX Engineer, alleinverantwortlich',
  },
  year: '2026',
  context: {
    en: 'In-house project',
    de: 'Internes Projekt',
  },
  // One tag per link of the chain the card argues: research → requirements
  // → build → quality. Every label is in `tags`, and the four together fit
  // the one-line width rule in design-system.test.js.
  cardTags: ['UX Research', 'Requirements Traceability', 'React', 'Automated Testing (Vitest)'],
  // The hero and the Projects list lead with these core skills; the other
  // tags sit behind "+N more skills" (ProjectHeader) and stay in the DOM.
  // The homepage card keeps its four `cardTags` — that row must fit one line.
  coreTags: ['UX Research', 'Requirements Traceability', 'Design Systems', 'React', 'TypeScript', 'Automated Testing (Vitest)'],
  // Proof points the chain rests on: the evidence base, the process it
  // mapped, what was built. No insider terms; the case study explains those.
  cardStats: [
    { value: '25', label: { en: 'evidence-graded problems', de: 'Probleme mit Evidenzgrad' } },
    { value: '9', label: { en: 'roles · 13-step workflow', de: 'Rollen · 13 Prozessschritte' } },
    { value: 'React/TS', label: { en: 'app + Vitest suite', de: 'App + Vitest-Suite' } },
  ],
  cardOutcome: {
    en: "I mapped a paper process, surfaced 6 overlooked problems and built the web app designed to replace it.",
    de: "Papierprozess erfasst, 6 übersehene Probleme aufgedeckt und die Web-App gebaut, die das Papier ablösen soll.",
  },
  cardImage: cardApp,
  // Alt text for the real artefact the homepage card shows.
  // The illustration shown on hover stays decorative (alt="").
  cardImageAlt: {
    en: 'The IBS reimbursement app on fictional data: the monthly overview table of the web version, and in front of it a phone with a participant’s claim, its status steps and the calculated 63.00 euros',
    de: 'Die IBS-Erstattungs-App mit fiktiven Daten: die Monatsübersicht der Web-Version, davor ein Smartphone mit dem Antrag einer teilnehmenden Person, den Statusschritten und den berechneten 63,00 Euro',
  },
  thumbnail: thumbnailImg,
  thumbnailWebp,
  tags: [
    'UX Research',
    'Stakeholder Interviews',
    'Survey Design',
    'Thematic Analysis',
    'Process Mapping (UML)',
    'Requirements Engineering',
    'Requirements Traceability',
    'Information Architecture',
    'State Machine Modelling',
    'Wireframing',
    'Design Systems',
    'Prototyping',
    'Usability Evaluation (instrumented)',
    'React',
    'TypeScript',
    'Node.js / Fastify',
    'Automated Testing (Vitest)',
    'Privacy by Design',
  ],
};
