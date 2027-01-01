// Recruiter-facing case study content for the IBS travel reimbursement project.
// Evidence sources: >1 year of insider process observation, two expert interviews,
// one administration working meeting, an ongoing anonymous participant survey (n=6),
// document/artefact analysis, the AS-IS process map, the problem register, and the
// implemented application verified against the project codebase.
//
// Status honesty: the desktop app is tested with real data, but formal
// task-based usability evaluation has not run yet. Baseline/problem evidence is
// reported as observed counts or single-case measurements; no post-launch impact is
// claimed before it is measured.
import card from './card';
import desktopOverview from './desktop-overview.webp';
import desktopMonthDetail from './desktop-month-detail.webp';
import desktopAttendance from './desktop-attendance.webp';
import desktopDesignSystem from './desktop-design-system.webp';
import desktopArchitecture from './desktop-architecture.svg';
import formulaTrace from './formula-trace.webp';
import mobileUpload from './mobile-upload.webp';
import mobileStatus from './mobile-status.webp';
import demoPreview from './demo-preview.webp';
import webOverview from './web-overview.webp';
import umlPreview from './UML-preview.png';
import fiveW1HFrame from './5W1H.png';
import stakeholderMap from './Stakeholders.png';
import profileAdmin from './profile-admin.webp';
import profileYusuf from './profile-yusuf.webp';
import profileAesha from './profile-aesha.webp';
import profileSylvia from './profile-sylvia.webp';
import profileLecturer from './profile-lecturer.webp';
import profileApprovers from './profile-approvers.webp';
import profileFinance from './profile-finance.webp';
import designSystemSheet from './IBS-Design-System.png';
import architectureDiagram from './App-Architecture-Simplified.png';
import beforeAfterArtefacts from './before-after.webp';
import trackerBefore from './tracker-before.webp';
import trackerAfter from './tracker-after.webp';
import attendanceBefore from './attendance-before.webp';
import attendanceAfter from './attendance-after.webp';
import formBefore from './form-before.webp';
import formAfter from './form-after.webp';
import submissionBefore from './submission-before.webp';
import submissionAfter from './submission-after.webp';
import overviewAmount from './overview-amount.webp';
import overviewWaiting from './overview-waiting.webp';
import architectureGuarantees from './architecture-guarantees.png';
import processStrip from './process-sketch-wireframe-shipped.svg';
// Same wireframe as wireframe-attendance-month.png, greys darkened so it reads
// as a preview.
import wireframeAttendance from './wireframe-attendance-preview.webp';
import wireframeHiFiAttendance from './wireframe-hifi-attendance-month.png';

const DOCS = '/projects/digitalising-ibs-travel-reimbursements';
const DEMO_DATA = { en: 'Desktop app, German interface, invented demo data', de: 'Desktop-App mit erfundenen Demodaten' };

// Every still figure on the page is shown whole (no crop fade) at full width.
const still = (figure) => ({ type: 'image', span: 2, uncropped: true, ...figure });

// The two halves of a before/after pair.
const before = (src, alt) => still({ src, alt, span: 1, caption: { en: 'Before', de: 'Vorher' } });
const after = (src, alt) => still({ src, alt, span: 1, caption: { en: 'After', de: 'Nachher' } });

// Third-party embeds. SectionMedia loads them only after a click; `preview`
// is our own static image, shown above the consent gate.
const FIGMA_FILE = 'YFlosgDXt11K17RIvVa0bL';
const figmaBoard = ({ name, node, ...figure }) => ({
  type: 'embed',
  span: 2,
  src: `https://embed.figma.com/design/${FIGMA_FILE}/${name}?node-id=${node}&embed-host=share`,
  externalHref: `https://www.figma.com/design/${FIGMA_FILE}/${name}?node-id=${node}`,
  externalLabel: { en: 'Open in Figma', de: 'In Figma öffnen' },
  openLabel: { en: 'Open in Figma', de: 'In Figma öffnen' },
  loadingText: { en: 'Loading the Figma board…', de: 'Figma-Board wird geladen…' },
  loadingDetail: { en: 'This may take a few seconds.', de: 'Das kann ein paar Sekunden dauern.' },
  slowLoadingText: { en: 'Still loading the Figma board…', de: 'Das Figma-Board wird noch geladen…' },
  slowLoadingDetail: {
    en: 'Figma embeds can sometimes take a little longer.',
    de: 'Eingebettete Figma-Inhalte können manchmal etwas länger brauchen.',
  },
  ...figure,
});

const FIGMA_WIREFRAMES = figmaBoard({
  name: 'IBS-Wireframes-Admin-and-TN',
  node: '0-1',
  title: { en: 'Wireframes: one workflow, two role views', de: 'Wireframes: ein Workflow, zwei Rollenansichten' },
  description: {
    en: 'The board covers the participant flow on the phone and the admin flow on the desktop. The still image shows the attendance month.',
    de: 'Das Board zeigt den Ablauf für Teilnehmende auf dem Smartphone und den der Verwaltung am Desktop. Das Standbild zeigt den Anwesenheitsmonat.',
  },
  alt: {
    en: 'Interactive Figma board with the IBS participant wireframes for phones and the admin wireframes for desktop',
    de: 'Interaktives Figma-Board mit den IBS-Wireframes für Teilnehmende auf dem Smartphone und für die Verwaltung am Desktop',
  },
  preview: {
    src: wireframeAttendance,
    alt: {
      en: 'Low-fidelity attendance-month wireframe with sidebar, programme selector, attendance legend, daily grid and participant totals',
      de: 'Low-Fidelity-Wireframe des Anwesenheitsmonats mit Seitenleiste, Maßnahmenauswahl, Legende, Tagesraster und Summen pro Person',
    },
  },
});

const FIGMA_DESIGN_SYSTEM = figmaBoard({
  name: 'IBS-FKTN',
  node: '21-3449',
  title: { en: 'Design system: roles, states, forms', de: 'Designsystem: Rollen, Zustände, Formulare' },
  description: {
    en: 'Role palette, type scale, buttons, status chips and form states on one sheet.',
    de: 'Rollenpalette, Schriftgrößen, Buttons, Status-Chips und Formularzustände auf einem Blatt.',
  },
  alt: {
    en: 'Interactive Figma design system of the IBS travel reimbursement application',
    de: 'Interaktives Figma-Designsystem der IBS-Anwendung zur Fahrtkostenerstattung',
  },
  preview: {
    src: designSystemSheet,
    alt: {
      en: 'IBS design-system sheet with brand colours, role palette, type scale, buttons, status chips and form states',
      de: 'IBS-Designsystem mit Markenfarben, Rollenpalette, Typografie, Buttons, Status-Chips und Formularzuständen',
    },
  },
});

const LIVE_DEMO = {
  type: 'embed',
  span: 2,
  src: 'https://ibs-fktn.vercel.app/',
  externalHref: 'https://ibs-fktn.vercel.app/',
  externalLabel: { en: 'Open live demo', de: 'Live-Demo öffnen' },
  openLabel: { en: 'Open live demo', de: 'Live-Demo öffnen' },
  loadingText: { en: 'Loading the live demo…', de: 'Live-Demo wird geladen…' },
  loadingDetail: { en: 'This may take a few seconds.', de: 'Das kann ein paar Sekunden dauern.' },
  slowLoadingText: { en: 'Still loading the live demo…', de: 'Die Live-Demo wird noch geladen…' },
  slowLoadingDetail: {
    en: 'You can also open it in a new tab.',
    de: 'Sie können sie auch in einem neuen Tab öffnen.',
  },
  title: { en: 'Try the web version', de: 'Die Web-Version ausprobieren' },
  description: {
    en: 'The demo runs on fictional data and in German. No login is needed: pick a role on the start page, for example Admin. The web version has the same design as the desktop app used at the institute, plus the participant’s view.',
    de: 'Die Demo läuft mit fiktiven Daten. Ein Login ist nicht nötig: Wählen Sie auf der Startseite eine Rolle, zum Beispiel Admin. Die Web-Version sieht aus wie die Desktop-App für das Institut und zeigt zusätzlich die Ansicht der Teilnehmenden.',
  },
  alt: { en: 'Live demo of the IBS travel reimbursement web version', de: 'Live-Demo der Web-Version der IBS-Fahrtkostenerstattung' },
  preview: {
    src: demoPreview,
    alt: {
      en: 'Dashboard of the web version in the admin role: open work grouped by task, then the project month by month, with fictional demo data',
      de: 'Dashboard der Web-Version in der Admin-Rolle: offene Arbeit nach Aufgabe, darunter das Projekt Monat für Monat, mit fiktiven Demodaten',
    },
  },
};

// Used twice: as project fields and inside a block.
const AI_ASSISTANCE = {
    en: 'AI-assisted implementation: AI coding tools supported development. Research, requirements, design decisions, architecture, and final verification were my responsibility.',
    de: 'KI-unterstützte Umsetzung: KI-Coding-Tools unterstützten die Entwicklung. Forschung, Anforderungen, Designentscheidungen, Architektur und finale Prüfung lagen in meiner Verantwortung.',
  };
const METHODS = [
    { en: 'Insider process observation (>1 year)', de: 'Insider-Prozessbeobachtung (>1 Jahr)' },
    { en: 'Expert interviews and a working meeting with administration', de: 'Experteninterviews und ein Arbeitstreffen mit der Verwaltung' },
    { en: 'Ongoing anonymous participant survey', de: 'Laufende anonyme Teilnehmenden-Umfrage' },
    { en: 'Document & artefact analysis', de: 'Dokumenten- & Artefaktanalyse' },
    { en: 'Thematic analysis / evidence grading', de: 'Thematische Analyse / Evidenzbewertung' },
    { en: 'Stakeholder & AS-IS process mapping', de: 'Stakeholder- & IST-Prozessmapping' },
    { en: 'Requirements traceability', de: 'Anforderungs-Traceability' },
    { en: 'Built-in usability evaluation instrumentation', de: 'Integrierte Instrumentierung für die Usability-Evaluation' },
  ];
const TECH_STACK = [
    'React',
    'TypeScript',
    'Vite',
    'Tailwind CSS',
    'Vitest',
    'Node.js / Fastify',
    'SQLite',
    'Nextcloud (WebDAV)',
    'ExcelJS',
    'Figma Make',
    'Claude Code (AI-assisted development)',
  ];

export const projectData = {
  ...card,

  // ── Hero ────────────────────────────────────────────────────────────────
  heroScreenshot: webOverview,
  heroScreenshotAlt: {
    en: 'Web version, monthly overview with one row per participant: transport, documents, signature, attendance, amount, status and days waiting, for invented demo participants',
    de: 'Web-Version, Monatsübersicht mit einer Zeile pro Person: Verkehrsmittel, Belege, Unterschrift, Anwesenheit, Betrag, Status und Liegezeit, für erfundene Demo-Teilnehmende',
  },
  heroCaption: {
    en: 'Web version, monthly overview. German interface, invented demo data.',
    de: 'Web-Version, Monatsübersicht mit erfundenen Demodaten.',
  },
  // x / y: position of the pin on the screenshot, in percent. `phone`: the same
  // spot cut out of the screenshot, shown instead of it on a phone.
  heroCallouts: [
    {
      x: 45.1, y: 31,
      title: { en: 'Missing documents stand out', de: 'Fehlende Belege fallen auf' },
      text: { en: 'Each person’s proofs are checked in their row.', de: 'Die Nachweise jeder Person stehen geprüft in ihrer Zeile.' },
      phone: trackerAfter,
    },
    {
      x: 73, y: 31,
      title: { en: 'Unknown is never zero', de: 'Unbekannt ist nie null' },
      text: { en: 'Without attendance the amount stays open and shows “?”.', de: 'Ohne Anwesenheit bleibt der Betrag offen und zeigt „?“.' },
      phone: overviewAmount,
    },
    {
      x: 94.1, y: 27.8,
      title: { en: 'Waiting time is visible', de: 'Die Liegezeit ist sichtbar' },
      text: { en: 'Status and days waiting sit side by side.', de: 'Status und Wartetage stehen nebeneinander.' },
      phone: overviewWaiting,
    },
  ],
  heroStats: [
    {
      value: { en: '43+ days', de: '43+ Tage' },
      label: {
        en: 'one traced claim, not an average; still unpaid when observation ended',
        de: 'ein nachverfolgter Antrag, kein Durchschnitt; bei Beobachtungsende noch nicht ausgezahlt',
      },
    },
    {
      value: '9 → 5',
      label: { en: 'actors in the old process, role views in the web version', de: 'Akteure im alten Prozess, Rollenansichten in der Web-Version' },
    },
    {
      value: '94/120',
      label: {
        en: 'comparable amounts matched the old Excel files to the cent; this shows correct calculation, not time saved',
        de: 'vergleichbare Beträge stimmten auf den Cent mit den alten Excel-Dateien überein; das zeigt richtiges Rechnen, keine Zeitersparnis',
      },
    },
  ],
  heroTags: [
    'UX Research',
    'Requirements Traceability',
    'Design Systems',
    'React',
    'TypeScript',
    'Node.js / Fastify',
    'Vitest',
    'Usability Evaluation',
  ],
  // Button under the tagline. A plain link, so nothing loads from Vercel
  // before the visitor chooses it.
  heroCta: {
    href: LIVE_DEMO.externalHref,
    label: { en: 'Open Live Demo', de: 'Live-Demo öffnen' },
  },

  stage: {
    en: 'Desktop app + web demo',
    de: 'Desktop-App + Web-Demo',
  },
  timeline: {
    en: '2026 · ongoing',
    de: '2026 · laufend',
  },
  aiAssistance: AI_ASSISTANCE,

  sectionTitles: {
    challenge: {
      label: { en: 'The broken system', de: 'Das kaputte System' },
      kicker: { en: '01 · The broken system', de: '01 · Das kaputte System' },
      heading: { en: 'The problem was structural, not clerical', de: 'Das Problem lag in der Struktur, nicht bei den Menschen' },
    },
    solution: {
      label: { en: 'Key decisions', de: 'Zentrale Entscheidungen' },
      kicker: { en: '02 · Key product decisions', de: '02 · Zentrale Produktentscheidungen' },
      heading: { en: 'Three findings, three interface decisions', de: 'Drei Befunde, drei Entscheidungen' },
    },
    design: {
      label: { en: 'Design system', de: 'Designsystem' },
      kicker: { en: '03 · Design system & evolution', de: '03 · Designsystem & Entwicklung' },
      heading: { en: 'The research colours became the interface', de: 'Die Farben der Forschung wurden zur Oberfläche' },
    },
    prototype: {
      label: { en: 'Engineering', de: 'Engineering' },
      kicker: { en: '04 · Architecture & engineering rigor', de: '04 · Architektur & technische Sorgfalt' },
      heading: { en: 'One set of rules, guarded by tests', de: 'Ein Regelwerk, durch Tests abgesichert' },
    },
    results: {
      label: { en: 'Pilot & scope', de: 'Pilot & Grenzen' },
      kicker: { en: '05 · Pilot readiness & honest scope', de: '05 · Pilotreife & ehrliche Grenzen' },
      heading: { en: 'What is ready, and what is still open', de: 'Was fertig ist und was noch offen ist' },
    },
  },

  // ── Section prose: two to four lines each, always open ──────────────────
  challenge: {
    en: 'I ran this process myself, one day a week, for more than a year. I treated what I knew as hypotheses to test, not as evidence. The research showed a structural failure: nine actors passed on the same information by hand, and participants saw neither the calculation nor the status of their claim.',
    de: 'Ich habe diesen Prozess mehr als ein Jahr lang an einem Tag pro Woche selbst betreut. Mein Wissen habe ich als Hypothesen behandelt, die zu prüfen sind, nicht als Evidenz. Die Forschung zeigte ein strukturelles Problem: Neun Akteure gaben dieselben Informationen von Hand weiter, und Teilnehmende sahen weder die Berechnung noch den Status ihres Antrags.',
  },
  solution: {
    en: 'Each decision starts with a finding and ends in a screen. What is not solved yet is named next to it.',
    de: 'Jede Entscheidung beginnt mit einem Befund und endet in einer Oberfläche. Was noch nicht gelöst ist, steht direkt daneben.',
  },
  design: {
    en: 'An actor looks the same in the process map and in the app. The lane colours of the map became the role colours of the interface. Layout was settled in wireframes before any styling.',
    de: 'Ein Akteur sieht in der Prozesskarte und in der App gleich aus. Die Spurfarben der Karte wurden zu den Rollenfarben der Oberfläche. Der Aufbau stand in Wireframes fest, bevor die Gestaltung begann.',
  },
  prototype: {
    en: 'Amounts are never stored as fixed values; one shared module recalculates them from the inputs. When IT’s hosting quote came in above the budget, I turned the web app into a Windows desktop app and kept the same rules, server and screens.',
    de: 'Beträge werden nie als feste Werte gespeichert; ein gemeinsames Modul berechnet sie aus den Eingaben neu. Als das Hosting-Angebot der IT über dem Budget lag, machte ich aus der Web-App eine Windows-Desktop-App und behielt Regeln, Server und Oberflächen bei.',
  },
  results: {
    en: 'The desktop app is tested with real data and goes into daily use in January 2027. Colleagues liked it when I showed it, but a formal usability test has not run yet. I therefore claim no effect on time, errors or adoption.',
    de: 'Die Desktop-App ist mit echten Daten getestet und geht im Januar 2027 in den Alltagsbetrieb. Den Kolleg:innen gefiel sie, als ich sie zeigte, ein formaler Usability-Test steht aber noch aus. Deshalb behaupte ich keine Wirkung auf Zeit, Fehler oder Akzeptanz.',
  },

  // Quotes shown in section 01. The third survey quote is the evidence of
  // the first product decision and appears only there.
  verbatimsIn: 'challenge',
  verbatims: [
    {
      quote: { en: 'The processing time is the hardest part for me.', de: 'Die Bearbeitungszeit ist für mich am schwierigsten.' },
      attribution: {
        en: 'Survey respondent · three of six named waiting or processing time as the hardest part · translated from German',
        de: 'Umfrageteilnehmende:r · drei von sechs nannten Warte- oder Bearbeitungszeit als größte Schwierigkeit',
      },
    },
    {
      quote: { en: 'I don’t check it.', de: 'Ich prüfe es nicht.' },
      attribution: {
        en: 'Survey respondent on knowing whether submitted documents arrived · translated from German',
        de: 'Umfrageteilnehmende:r zur Frage, ob eingereichte Unterlagen angekommen sind',
      },
    },
  ],

  sectionBlocks: {
    challenge: [
      {
        type: 'figures',
        figures: [
          still({
            src: umlPreview,
            href: `${DOCS}/UML/Detailed-UML.html`,
            scrollX: true,
            title: { en: 'The old paper process: 13 steps, nine actors, four return loops', de: 'Der alte Papierprozess: 13 Schritte, neun Akteure, vier Rückschleifen' },
            description: {
              en: 'Collection and calculation pile up in administration. Grey arrows are hand-offs, red arrows are returns.',
              de: 'Sammeln und Berechnen stauen sich in der Verwaltung. Graue Pfeile sind Übergaben, rote Pfeile Rückschleifen.',
            },
            alt: {
              en: 'Swimlane activity diagram of the AS-IS reimbursement process across nine actor lanes with hand-off and return arrows',
              de: 'Swimlane-Aktivitätsdiagramm des IST-Erstattungsprozesses über neun Akteursspuren mit Übergabe- und Rückschleifenpfeilen',
            },
            linkLabel: { en: 'Open the detailed diagram', de: 'Detailliertes Diagramm öffnen' },
          }),
        ],
      },
      { type: 'quotes' },
      {
        type: 'stats',
        intro: {
          en: 'What this rests on. Survey findings are counts, because there are too few answers for percentages.',
          de: 'Worauf das beruht. Umfragebefunde stehen als Anzahlen da, weil es für Prozentwerte zu wenige Antworten gibt.',
        },
        items: [
          { value: 'n=6', label: { en: 'participant survey, still open', de: 'Teilnehmenden\u00ADumfrage, weiterhin offen' } },
          { value: 'n=2 + 1', label: { en: 'expert interviews + one working meeting with administration', de: 'Experten\u00ADinterviews + ein Arbeits\u00ADtreffen mit der Verwaltung' } },
          { value: '25', label: { en: 'documented problems, each with an evidence grade', de: 'dokumentierte Probleme, jedes mit Evidenz\u00ADgrad' } },
          { value: '4/6', label: { en: 'only waited for the money or did not check whether documents had arrived', de: 'warteten nur auf das Geld oder prüften nicht, ob Unter\u00ADlagen angekommen waren' } },
        ],
      },
      {
        type: 'fold',
        label: { en: 'Methods and the seven role profiles', de: 'Methoden und die sieben Rollenprofile' },
        blocks: [
          { type: 'facts', items: [{ label: { en: 'Methods', de: 'Methoden' }, value: METHODS }] },
          {
            type: 'profiles',
            title: { en: 'Seven role profiles', de: 'Sieben Rollenprofile' },
            text: {
              en: 'Composite profiles, not portraits of participants. Each one states the evidence behind it. Quotes are translated from German.',
              de: 'Zusammengesetzte Profile, keine Porträts von Teilnehmenden. Jedes nennt seine Evidenzbasis.',
            },
            link: { href: `${DOCS}/Personas/Persona.html`, label: { en: 'Open the full role profiles', de: 'Vollständige Rollenprofile öffnen' } },
            // Ring colour = role, ring line = how well the profile is backed
            // (solid, dashed, dotted), as in the linked document.
            profiles: [
              {
                name: { en: 'The Admin', de: 'Admin' },
                role: { en: 'Administration', de: 'Verwaltung' },
                quote: { en: 'If I’m sick for a week, nine people don’t get their money on time.', de: 'Wenn ich eine Woche krank bin, bekommen neun Leute ihr Geld nicht rechtzeitig.' },
                evidence: { en: 'own practice, confirmed by an expert', de: 'eigene Praxis, durch Fachperson bestätigt' },
                icon: profileAdmin, ring: '#BD6E6E', line: 'solid',
              },
              {
                name: { en: 'Yusuf Amini', de: 'Yusuf Amini' },
                role: { en: 'Participant · online ticket', de: 'TN · Online-Ticket' },
                quote: { en: 'I get no feedback. I upload everything and just have to wait.', de: 'Ich bekomme keine Rückmeldung – ich lade alles hoch und muss einfach warten.' },
                evidence: { en: 'constructed from documents and practice', de: 'aus Dokumenten und Praxis konstruiert' },
                icon: profileYusuf, ring: '#346280', line: 'dashed',
              },
              {
                name: { en: 'Aesha Demir', de: 'Aesha Demir' },
                role: { en: 'Participant · Abo-Karte', de: 'TN · Abo-Karte' },
                quote: { en: 'I wait until the money is in my account.', de: 'Ich warte, bis das Geld auf dem Konto ist.' },
                evidence: { en: 'observed case, to be confirmed', de: 'beobachteter Fall, noch zu bestätigen' },
                icon: profileAesha, ring: '#346280', line: 'dashed',
              },
              {
                name: { en: 'Sylvia Weber', de: 'Sylvia Weber' },
                role: { en: 'Participant · car', de: 'TN · PKW' },
                quote: { en: 'I have to sign something and make a special trip for it.', de: 'Ich muss etwas unterschreiben und dafür extra kommen.' },
                evidence: { en: 'observed case, to be confirmed', de: 'beobachteter Fall, noch zu bestätigen' },
                icon: profileSylvia, ring: '#346280', line: 'dashed',
              },
              {
                name: { en: 'Dr. Brandt', de: 'Dr. Brandt' },
                role: { en: 'Lecturer', de: 'Dozent' },
                quote: { en: 'Which Tuesday three weeks ago? I honestly can’t tell you any more.', de: 'Welcher Dienstag vor drei Wochen? Das kann ich Ihnen ehrlich nicht mehr sagen.' },
                evidence: { en: 'constructed, not validated', de: 'konstruiert, nicht validiert' },
                icon: profileLecturer, ring: '#408B8B', line: 'dashed',
              },
              {
                name: { en: 'The Approvers', de: 'Die Genehmigenden' },
                role: { en: 'Approval / finance', de: 'Genehmiger / Finanzer' },
                quote: { en: 'It’s really tedious that I have to look for every document on a separate platform …', de: 'Es ist wirklich mühsam, dass ich jedes Dokument auf einer eigenen Plattform suchen muss …' },
                evidence: { en: 'interview quote, the rest constructed', de: 'Interviewzitat, der Rest konstruiert' },
                icon: profileApprovers, ring: '#425F0B', line: 'dotted',
              },
              {
                name: { en: 'Finance & Compliance', de: 'Finanzen & Compliance' },
                role: { en: 'AWO Finance / EKN', de: 'AWO Finanzen / EKN' },
                quote: { en: 'I think one of the biggest problems is the back and forth between different people because of missing documents or queries …', de: 'Ich glaube, eines der größten Probleme ist das Hin und Her zwischen verschiedenen Leuten wegen fehlender Unterlagen oder Rückfragen …' },
                evidence: { en: 'interview quote, the rest a hypothesis', de: 'Interviewzitat, der Rest Hypothese' },
                icon: profileFinance, ring: '#2E400C', line: 'dotted',
              },
            ],
          },
        ],
      },
    ],

    solution: [
      {
        type: 'decision',
        title: { en: 'Show the formula, not just the amount', de: 'Die Formel zeigen, nicht nur den Betrag' },
        finding: {
          count: '4/6',
          text: { en: 'survey respondents did not know how their amount is calculated.', de: 'Befragte wussten nicht, wie ihr Betrag berechnet wird.' },
        },
        quote: {
          quote: { en: 'No, I just take the amount as it comes.', de: 'Nein, ich nehme den Betrag so, wie er kommt.' },
          attribution: {
            en: 'Survey respondent on checking the calculation · translated from German',
            de: 'Umfrageteilnehmende:r zur Prüfung der Berechnung',
          },
        },
        decision: {
          en: 'One shared calculation produces every amount and shows its steps: ticket price ÷ working days × days present. Nobody has to trust a bare number.',
          de: 'Eine gemeinsame Berechnung erzeugt jeden Betrag und zeigt ihre Schritte: Ticketpreis ÷ Arbeitstage × Anwesenheitstage. Niemand muss einer nackten Zahl vertrauen.',
        },
        figures: [
          still({
            src: formulaTrace,
            alt: {
              en: 'Calculation card in the app: ticket price 63.00 euros divided by 22 working days times 20 days present equals 57.27 euros',
              de: 'Berechnungskarte in der App: Ticketpreis 63,00 Euro geteilt durch 22 Arbeitstage mal 20 Anwesenheitstage ergibt 57,27 Euro',
            },
            caption: DEMO_DATA,
          }),
        ],
      },
      {
        type: 'decision',
        title: { en: 'Put the participant’s phone first', de: 'Das Smartphone der Teilnehmenden zuerst' },
        finding: {
          text: {
            en: 'I had ranked phone support as secondary. The survey showed that submitting by phone mattered to participants, so it moved up the roadmap.',
            de: 'Ich hatte die Smartphone-Nutzung nachrangig eingeplant. Die Umfrage zeigte, dass Teilnehmenden das Einreichen per Smartphone wichtig ist, also rückte sie nach oben.',
          },
        },
        decision: {
          en: 'Participants choose their ticket type, upload the proof and follow the claim step by step at phone width.',
          de: 'Teilnehmende wählen ihre Ticketart, laden den Nachweis hoch und verfolgen den Antrag Schritt für Schritt in Smartphone-Breite.',
        },
        open: {
          en: 'This flow exists in the web version. In the desktop app participants do not log in; staff record their documents. Confirmation after submitting is only partly built.',
          de: 'Diesen Ablauf gibt es in der Web-Version. In der Desktop-App melden sich Teilnehmende nicht an; Mitarbeitende erfassen ihre Unterlagen. Die Bestätigung nach dem Einreichen ist nur teilweise umgesetzt.',
        },
        figures: [
          still({
            src: mobileUpload,
            span: 1,
            alt: {
              en: 'Phone screen, step 1 of 2: the participant chooses between Deutschlandticket, single online ticket and car',
              de: 'Smartphone-Ansicht, Schritt 1 von 2: Auswahl zwischen Deutschlandticket, Online-Einzelticket und PKW',
            },
            caption: { en: 'Choose the ticket, then upload', de: 'Ticket wählen, dann hochladen' },
          }),
          still({
            src: mobileStatus,
            span: 1,
            alt: {
              en: 'Phone screen: 63.00 euros on the way, with the claim status from submitted to paid and the opened calculation',
              de: 'Smartphone-Ansicht: 63,00 Euro unterwegs, mit Antragsstatus von eingereicht bis ausgezahlt und geöffneter Berechnung',
            },
            caption: { en: 'Amount, status, calculation · fictional data', de: 'Betrag, Status, Rechnung · fiktive Daten' },
          }),
        ],
      },
      {
        type: 'decision',
        layout: 'stacked',
        title: { en: 'Give administration one workspace', de: 'Der Verwaltung einen Arbeitsplatz geben' },
        finding: {
          text: {
            en: 'Every month, administration pieced the same picture together from paper lists, a master tracker and several Excel files.',
            de: 'Jeden Monat setzte die Verwaltung dasselbe Bild aus Papierlisten, einem Master-Tracker und mehreren Excel-Dateien zusammen.',
          },
        },
        decision: {
          en: 'Documents, attendance, amount and claim status now sit in one row per person. Four real artefacts were replaced, each for a documented problem.',
          de: 'Belege, Anwesenheit, Betrag und Antragsstatus stehen jetzt in einer Zeile pro Person. Vier echte Artefakte wurden ersetzt, jedes wegen eines dokumentierten Problems.',
        },
        open: {
          en: 'The final payment step is still manual, and confirmation after submission is only partly built.',
          de: 'Der letzte Schritt, die Auszahlung, ist weiterhin manuell, und die Bestätigung nach dem Einreichen ist nur teilweise umgesetzt.',
        },
      },
      {
        type: 'pairs',
        title: { en: 'Before and after: four real artefacts', de: 'Vorher und nachher: vier echte Artefakte' },
        text: {
          en: 'The old artefacts are real, with names and signatures blurred. The app screens show the web version in German with invented data.',
          de: 'Die alten Artefakte sind echt, Namen und Unterschriften sind unkenntlich gemacht. Die App-Ansichten zeigen die Web-Version mit erfundenen Daten.',
        },
        pairs: [
          {
            title: { en: 'The tracker', de: 'Der Tracker' },
            text: {
              en: 'Missing documents were tracked on sticky notes and in folder names. Now each one is named in the person’s row.',
              de: 'Fehlende Belege standen auf Haftnotizen und in Ordnernamen. Jetzt ist jeder in der Zeile der Person benannt.',
            },
            open: { en: 'The app does not yet learn when a claim is paid.', de: 'Die App erfährt noch nicht, wann ein Antrag ausgezahlt ist.' },
            figures: [
              before(trackerBefore, {
                en: 'The old Excel tracker: a dense sheet with colour-coded cells, names blurred',
                de: 'Der alte Excel-Tracker: eine dichte Tabelle mit farbig markierten Zellen, Namen unkenntlich',
              }),
              after(trackerAfter, {
                en: 'Overview in the app: one row per participant, with each document marked as present or missing',
                de: 'Übersicht in der App: eine Zeile pro Person, jeder Beleg als vorhanden oder fehlend markiert',
              }),
            ],
          },
          {
            title: { en: 'The attendance list', de: 'Die Anwesenheitsliste' },
            text: {
              en: 'Signed paper lists often arrived after the deadline, with corrections in three pen colours. Now attendance is recorded once and feeds the calculation.',
              de: 'Unterschriebene Papierlisten kamen oft nach der Frist, mit Korrekturen in drei Stiftfarben. Jetzt wird die Anwesenheit einmal erfasst und fließt in die Berechnung ein.',
            },
            open: { en: 'A medical certificate that arrives late is still entered by hand.', de: 'Eine spät eingereichte Krankschreibung wird weiterhin von Hand nachgetragen.' },
            figures: [
              before(attendanceBefore, {
                en: 'Photo of a paper attendance list with ticks, crosses and handwritten corrections, names blurred',
                de: 'Foto einer Anwesenheitsliste auf Papier mit Häkchen, Kreuzen und handschriftlichen Korrekturen, Namen unkenntlich',
              }),
              after(attendanceAfter, {
                en: 'Attendance month in the app: one mark per half-day and the monthly total for each person',
                de: 'Anwesenheitsmonat in der App: ein Zeichen pro halbem Tag und die Monatssumme pro Person',
              }),
            ],
          },
          {
            title: { en: 'The form', de: 'Das Formular' },
            text: {
              en: 'Amounts and dates were written in by hand. Now the form is filled from stored data once four checks have passed.',
              de: 'Beträge und Daten wurden von Hand eingetragen. Jetzt füllt sich das Formular aus gespeicherten Daten, sobald vier Prüfungen bestanden sind.',
            },
            open: { en: 'It is still signed on paper.', de: 'Unterschrieben wird weiterhin auf Papier.' },
            figures: [
              before(formBefore, {
                en: 'Photo of the printed reimbursement form with empty lines to fill in by pen, personal details blurred',
                de: 'Foto des gedruckten Abrechnungsformulars mit leeren Zeilen zum Ausfüllen, persönliche Angaben unkenntlich',
              }),
              after(formAfter, {
                en: 'The same form generated by the app, with an invented person, the ticket price, the attendance deduction and the total filled in',
                de: 'Dasselbe Formular aus der App, ausgefüllt mit erfundener Person, Ticketpreis, Abzug für Anwesenheit und Gesamtbetrag',
              }),
            ],
          },
          {
            title: { en: 'The submission', de: 'Die Einreichung' },
            text: {
              en: 'None of the six survey respondents used the shared cloud folder; they sent e-mails or paper. Now there is one way in, and the status of the claim is visible.',
              de: 'Niemand der sechs Befragten nutzte den gemeinsamen Cloud-Ordner; sie schickten E-Mails oder Papier. Jetzt gibt es einen Weg, und der Status des Antrags ist sichtbar.',
            },
            open: { en: 'Confirmation after submitting is only partly built.', de: 'Die Bestätigung nach dem Einreichen ist nur teilweise umgesetzt.' },
            figures: [
              before(submissionBefore, {
                en: 'The shared cloud folder with a generic upload menu and no claim status',
                de: 'Der gemeinsame Cloud-Ordner mit allgemeinem Upload-Menü und ohne Antragsstatus',
              }),
              after(submissionAfter, {
                en: 'Participant view in the app: 63.00 euros on the way, the steps from submitted to paid, and the attendance of the month',
                de: 'Ansicht für Teilnehmende in der App: 63,00 Euro unterwegs, die Schritte von eingereicht bis ausgezahlt und die Anwesenheit des Monats',
              }),
            ],
          },
        ],
        link: {
          href: beforeAfterArtefacts,
          label: { en: 'Open the full figure with all notes', de: 'Gesamte Abbildung mit allen Anmerkungen öffnen (auf Englisch)' },
        },
      },
    ],

    design: [
      {
        type: 'palette',
        title: { en: 'From swimlane to role colour', de: 'Von der Swimlane zur Rollenfarbe' },
        groups: [
          {
            wide: true,
            title: { en: 'Lanes in the process map', de: 'Spuren in der Prozesskarte' },
            items: [
              { name: { en: 'Participant', de: 'Teilnehmende' }, color: '#346280' },
              { name: { en: 'Lecturer', de: 'Dozent:in' }, color: '#408B8B' },
              { name: { en: 'Internship', de: 'Praktikum' }, color: '#3B8080' },
              { name: 'Admin', color: '#BD6E6E' },
              { name: 'eDoc', color: '#89916F' },
              { name: 'KST 0098', color: '#647B26' },
              { name: { en: 'Approver', de: 'Genehmiger' }, color: '#425F0B' },
              { name: { en: 'Finance', de: 'Finanzen' }, color: '#2E400C' },
              { name: 'EKN', color: '#212F05' },
            ],
          },
          {
            title: { en: 'Roles in the app', de: 'Rollen in der App' },
            items: [
              { name: { en: 'Participant', de: 'Teilnehmer:in' }, color: '#346280' },
              { name: { en: 'Lecturer', de: 'Dozent:in' }, color: '#408B8B' },
              { name: 'Admin', color: '#BD6E6E' },
              { name: { en: 'Manager (approver lane)', de: 'Manager (Spur Genehmiger)' }, color: '#425F0B' },
              { name: { en: 'Accounting (finance lane)', de: 'Buchhaltung (Spur Finanzen)' }, color: '#2E400C' },
            ],
          },
          {
            title: { en: 'States, always with a word', de: 'Zustände, immer mit Wort' },
            items: [
              { name: { en: 'Note', de: 'Hinweis' }, color: '#FBEFEE', ink: '#8e3b34' },
              { name: { en: 'Problem', de: 'Problem' }, color: '#F6D2CE', ink: '#8a3320' },
              { name: { en: 'Gate', de: 'Prüfung' }, color: '#F2E4BE', ink: '#6b4e12' },
              { name: { en: 'Win', de: 'Gelöst' }, color: '#DDE8C4', ink: '#42621f' },
            ],
          },
        ],
      },
      {
        type: 'figures',
        figures: [
          still({
            src: processStrip,
            scrollX: true,
            title: { en: 'Sketch, wireframe, deployed screen', de: 'Skizze, Wireframe, fertige Oberfläche' },
            description: {
              en: 'The same attendance month in three stages. The structure held; colour, states and exceptions came last.',
              de: 'Derselbe Anwesenheitsmonat in drei Stufen. Die Struktur blieb; Farbe, Zustände und Ausnahmen kamen zuletzt.',
            },
            alt: {
              en: 'Three-panel strip showing the attendance-month screen as a sketch, wireframe and deployed interface',
              de: 'Dreiteiliger Streifen mit dem Anwesenheitsmonat als Skizze, Wireframe und fertige Oberfläche',
            },
          }),
        ],
      },
      {
        type: 'fold',
        label: { en: 'Open the wireframes and the design system', de: 'Wireframes und Designsystem öffnen' },
        blocks: [{ type: 'figures', figures: [FIGMA_WIREFRAMES, FIGMA_DESIGN_SYSTEM] }],
      },
    ],

    prototype: [
      {
        type: 'figures',
        figures: [
          still({
            src: architectureDiagram,
            scrollX: true,
            title: { en: 'Every role gets its number from the same rules', de: 'Jede Rolle bekommt ihre Zahl aus denselben Regeln' },
            description: {
              en: 'Screens ask the shared rules for the amount. Access is checked on the server, and files stay in storage the institute controls.',
              de: 'Die Oberflächen fragen die gemeinsamen Regeln nach dem Betrag. Der Server prüft den Zugriff, und Dateien bleiben in Speicher, den das Institut kontrolliert.',
            },
            alt: {
              en: 'Application architecture showing shared calculation rules, browser screens, storage adapters, server access controls, SQLite, Nextcloud and one route lookup',
              de: 'Anwendungsarchitektur mit gemeinsamen Berechnungsregeln, Browser-Oberflächen, Speicheradaptern, Server-Zugriffskontrollen, SQLite, Nextcloud und einer Routenabfrage',
            },
            caption: {
              en: 'Web version, checked against the code. The Nextcloud mirror is tested against a simulated server',
              de: 'Web-Version, am Code geprüft. Die Nextcloud-Spiegelung ist gegen einen simulierten Server getestet',
            },
          }),
        ],
      },
      {
        type: 'columns',
        title: { en: 'What the automated tests enforce', de: 'Was die automatisierten Tests absichern' },
        text: {
          en: 'The web version and the desktop app come from one code base with 1,975 automated tests. The number matters less than what makes the build fail.',
          de: 'Web-Version und Desktop-App entstehen aus einer Codebasis mit 1.975 automatisierten Tests. Wichtiger als die Zahl ist, was den Build scheitern lässt.',
        },
        columns: [
          {
            title: { en: 'Rules and requirements', de: 'Regeln und Anforderungen' },
            items: [
              { en: 'Calculation rules are shared and may not depend on a screen or a database.', de: 'Berechnungsregeln sind geteilt und dürfen nicht von Oberfläche oder Datenbank abhängen.' },
              { en: 'Code that cites a requirement without a source fails the CI check.', de: 'Code, der eine Anforderung ohne Quelle zitiert, besteht die CI-Prüfung nicht.' },
            ],
          },
          {
            title: { en: 'Access and privacy', de: 'Zugriff und Datenschutz' },
            items: [
              { en: 'A participant who asks for another person’s record is refused below the interface; access is denied by default.', de: 'Fragt eine teilnehmende Person fremde Datensätze ab, wird das unterhalb der Oberfläche abgelehnt; Zugriff ist standardmäßig gesperrt.' },
              { en: 'Participant data stays local. Scans look for stray hostnames in the bundle and for real names in the code.', de: 'Teilnehmendendaten bleiben lokal. Scans suchen nach fremden Hostnamen im Bundle und nach echten Namen im Code.' },
            ],
          },
        ],
      },
      {
        type: 'fold',
        label: { en: 'See which boundaries are enforced by tests', de: 'Zeigen, welche Grenzen Tests erzwingen' },
        blocks: [
          {
            type: 'figures',
            figures: [
              still({
                src: architectureGuarantees,
                scrollX: true,
                title: { en: 'Enforced, or only a convention?', de: 'Erzwungen oder nur Konvention?' },
                description: {
                  en: 'Four of five boundaries fail the build when crossed. One still relies on discipline, and the table says so.',
                  de: 'Vier von fünf Grenzen lassen den Build scheitern, wenn sie verletzt werden. Eine beruht weiter auf Disziplin, und die Tabelle sagt das auch (Beschriftung auf Englisch).',
                },
                alt: {
                  en: 'Engineering enforcement table: rules, storage, server and shared code are enforced by tests; the screens layer is a convention only',
                  de: 'Engineering-Tabelle: Regeln, Speicher, Server und gemeinsamer Code sind durch Tests abgesichert; die Oberflächen-Schicht ist nur Konvention',
                },
                caption: { en: 'Engineering enforcement table, web version', de: 'Engineering-Tabelle, Web-Version' },
              }),
            ],
          },
        ],
      },
    ],

    results: [
      {
        type: 'columns',
        columns: [
          {
            title: { en: 'Built for the evaluation', de: 'Für die Evaluation gebaut' },
            items: [
              { en: 'Guided tasks for each role', de: 'Geführte Aufgaben für jede Rolle' },
              { en: 'A pseudonymous event log that stays local', de: 'Ein pseudonymes Ereignisprotokoll, das lokal bleibt' },
              { en: 'A questionnaire at the end of each session', de: 'Ein Fragebogen am Ende jeder Sitzung' },
              { en: 'An internal self-test, which caught three bugs in this instrumentation', de: 'Ein interner Selbsttest, der drei Fehler in dieser Instrumentierung fand' },
            ],
          },
          {
            title: { en: 'What the pilot will measure', de: 'Was der Pilot messen wird' },
            items: [
              { en: 'Processing time for a monthly cycle', de: 'Bearbeitungszeit für einen Monatsdurchlauf' },
              { en: 'Error rate', de: 'Fehlerquote' },
              { en: 'Adoption', de: 'Akzeptanz im Alltag' },
            ],
          },
          {
            title: { en: 'Next milestones', de: 'Nächste Meilensteine' },
            items: [
              { en: 'Daily use from January 2027, then a usability test with colleagues', de: 'Alltagsbetrieb ab Januar 2027, danach ein Usability-Test mit Kolleg:innen' },
              { en: 'Digital signature: built but switched off until finance and data protection approve it', de: 'Digitale Unterschrift: gebaut, aber deaktiviert, bis Finanzen und Datenschutz zustimmen' },
              { en: 'Connecting the payment step, which is still manual', de: 'Anbindung der Auszahlung, die noch manuell ist' },
              { en: 'Full signed-in phone support beyond the upload (web version)', de: 'Volle Smartphone-Nutzung mit Anmeldung über den Upload hinaus (Web-Version)' },
            ],
          },
        ],
      },
      {
        type: 'stats',
        intro: {
          en: 'Checked after building, against the old Excel files. This shows that the app calculates as intended, not that it saves time. Not every difference is explained yet.',
          de: 'Nach dem Bau mit den alten Excel-Dateien verglichen. Das zeigt, dass die App wie vorgesehen rechnet, nicht dass sie Zeit spart. Noch nicht jede Abweichung ist erklärt.',
        },
        items: [
          { value: '94/120', label: { en: 'comparable amounts matched to the cent (Jan–Oct 2026)', de: 'vergleichbare Beträge auf den Cent gleich (Jan.–Okt. 2026)' } },
          { value: '104/114', label: { en: 'attendance day counts matched', de: 'Anwesenheits\u00ADtage stimmten überein' } },
          { value: '0', label: { en: 'violations in automated WCAG 2.2 A/AA checks (not a full audit)', de: 'Verstöße in automatisierten WCAG-2.2-A/AA-Prüfungen (kein vollständiges Audit)' } },
        ],
      },
      {
        type: 'columns',
        columns: [
          {
            title: { en: 'Limits of the evidence', de: 'Grenzen der Evidenz' },
            items: [
              { en: 'The survey is small and self-selected, and it covers only the blended/online course. The same survey with the on-site course is planned.', de: 'Die Umfrage ist klein und selbstselektiv und umfasst nur den Blended-/Online-Kurs. Dieselbe Umfrage im Präsenzkurs ist geplant.' },
              { en: 'The interviews cover project management and accounting. Lecturers’ steps are mapped from artefacts.', de: 'Die Interviews decken Projektleitung und Buchhaltung ab. Die Schritte der Dozierenden sind aus Artefakten kartiert.' },
            ],
          },
          {
            title: { en: 'Limits of the product', de: 'Grenzen des Produkts' },
            items: [
              { en: 'The desktop app is installed on each computer, and only one person can change data at a time.', de: 'Die Desktop-App wird auf jedem Rechner installiert, und nur eine Person kann gleichzeitig Daten ändern.' },
              { en: 'The public demo runs on fictional data and shows the web version.', de: 'Die öffentliche Demo läuft mit fiktiven Daten und zeigt die Web-Version.' },
            ],
          },
        ],
      },
      // The demo and the technical details close the page, after the results.
      { type: 'showcase', figures: [LIVE_DEMO] },
      {
        type: 'facts',
        items: [
          { label: { en: 'Tech stack', de: 'Tech-Stack' }, value: TECH_STACK },
          { label: { en: 'AI assistance', de: 'KI-Unterstützung' }, value: AI_ASSISTANCE },
          {
            label: { en: 'Image credit', de: 'Bildnachweis' },
            value: {
              en: 'The illustration on this project’s card was generated with Google Gemini. The app screens on this page are real.',
              de: 'Die Illustration auf der Projektkarte wurde mit Google Gemini generiert. Die App-Oberflächen auf dieser Seite sind echt.',
            },
          },
        ],
      },
      { type: 'skills', title: { en: 'All skills used', de: 'Alle eingesetzten Fähigkeiten' } },
    ],
  },

  evidenceChain: [
    {
      stage: { en: 'Research', de: 'Research' },
      note: {
        en: 'More than a year administering the process as project assistant, two expert interviews, a working meeting with the administration team, and an open participant survey.',
        de: 'Über ein Jahr Administration des Prozesses als Projektassistentin, zwei Experteninterviews, ein Arbeitstreffen mit dem Verwaltungsteam und eine laufende Teilnehmenden-Umfrage.',
      },
    },
    {
      stage: { en: 'Synthesis', de: 'Synthese' },
      note: {
        en: '25 documented problems, each carrying an evidence grade: confirmed, indicative, hypothesis, untested.',
        de: '25 dokumentierte Probleme, jedes mit einem Evidenzgrad: bestätigt, indikativ, Hypothese, ungeprüft.',
      },
    },
    {
      stage: { en: 'Requirements', de: 'Anforderungen' },
      note: {
        en: 'Numbered FR/NFR requirements traced to their source problems; a CI test fails the build on a citation without a source.',
        de: 'Nummerierte FR/NFR-Anforderungen, auf ihre Quellprobleme zurückgeführt; ein CI-Test lässt den Build bei einem Zitat ohne Quelle scheitern.',
      },
    },
    {
      stage: { en: 'Design', de: 'Design' },
      note: {
        en: 'A role-based information architecture, an explicit claim state machine, wireframes before high-fidelity screens, and a design system whose role palette is the research diagram’s lane colours.',
        de: 'Eine rollenbasierte Informationsarchitektur, eine explizite Zustandsmaschine für Anträge, Wireframes vor den High-Fidelity-Screens und ein Designsystem, dessen Rollenpalette die Spurfarben des Forschungsdiagramms sind.',
      },
    },
    {
      stage: { en: 'Implementation', de: 'Implementierung' },
      note: {
        en: 'One React/TypeScript code base: first a role-based web app, then a Windows desktop app (Electron, SQLite). The amount is calculated by shared rules, with the calculation visible.',
        de: 'Eine React/TypeScript-Codebasis: zuerst eine rollenbasierte Web-App, dann eine Windows-Desktop-App (Electron, SQLite). Der Betrag entsteht aus gemeinsamen Regeln, mit sichtbarem Rechenweg.',
      },
    },
    {
      stage: { en: 'Quality', de: 'Qualität' },
      note: {
        en: '1,975 automated tests plus an end-to-end test on every build, automated accessibility checks, encrypted backups, local-only participant data, and privacy scans for real data in the code.',
        de: '1.975 automatisierte Tests plus End-to-End-Test bei jedem Build, automatisierte Barrierefreiheitsprüfungen, verschlüsselte Backups, nur lokal gehaltene Teilnehmendendaten und Privacy-Scans auf echte Daten im Code.',
      },
    },
    {
      stage: { en: 'Validation', de: 'Validierung' },
      pending: true,
      note: {
        en: 'For January to October 2026, 94 of 120 comparable amounts matched the old Excel to the cent. A usability test with colleagues is still to come.',
        de: 'Für Januar bis Oktober 2026 stimmten 94 von 120 vergleichbaren Beträgen auf den Cent mit dem alten Excel überein. Ein Usability-Test mit Kolleg:innen steht noch aus.',
      },
    },
  ],
  methods: METHODS,
  techStack: TECH_STACK,

  // ── Background for a second reading ──────────────────────────────────────────
  appendix: {
    title: { en: 'Methodology & Evidence Appendix', de: 'Anhang: Methodik & Evidenz' },
    summary: {
      en: 'The path from evidence to code, problem framing, stakeholders, wireframe detail and the move to the desktop app.',
      de: 'Der Weg von der Evidenz zum Code, Problemrahmung, Stakeholder, Wireframe-Details und der Wechsel zur Desktop-App.',
    },
    blocks: [
      {
        type: 'prose',
        title: { en: 'How the evidence was built', de: 'Wie die Evidenz entstand' },
        text: {
          en: 'I checked my insider observations through two expert interviews, a working meeting with administration, an open participant survey and artefact analysis. Thematic clustering produced the problem register, with each problem graded as confirmed, indicative, hypothesis or untested. Those problems became numbered requirements, state rules and wireframes.',
          de: 'Ich habe meine Insider-Beobachtungen durch zwei Experteninterviews, ein Arbeitstreffen mit der Verwaltung, eine offene Teilnehmendenumfrage und Artefaktanalyse geprüft. Thematisches Clustering ergab das Problemregister, jedes Problem eingestuft als bestätigt, indikativ, Hypothese oder ungeprüft. Daraus wurden nummerierte Anforderungen, Zustandsregeln und Wireframes.',
        },
      },
      { type: 'chain' },
      {
        type: 'figures',
        figures: [
          still({
            src: fiveW1HFrame,
            scrollX: true,
            title: { en: 'Problem frame (5W1H)', de: 'Problemrahmung (5W1H)' },
            description: {
              en: 'The frame condensed the evidence into a brief: less fragmented intake, visible claim status, enforced calculation rules and digital approvals, without hiding unresolved steps.',
              de: 'Die Rahmung verdichtete die Evidenz zu einem Briefing: weniger verstreute Einreichung, sichtbarer Antragsstatus, verbindliche Berechnungsregeln und digitale Freigaben, ohne ungelöste Schritte zu verstecken.',
            },
            alt: {
              en: 'Six-column 5W1H board summarising what, when, where, who, why and how the reimbursement process fails',
              de: 'Sechsspaltige 5W1H-Tafel zu Was, Wann, Wo, Wer, Warum und Wie des problematischen Erstattungsprozesses',
            },
          }),
          still({
            src: stakeholderMap,
            scrollX: true,
            title: { en: 'Stakeholder map', de: 'Stakeholder-Map' },
            description: {
              en: 'Participants have high interest but little influence. Administration is the point that holds the process together.',
              de: 'Teilnehmende haben hohes Interesse, aber wenig Einfluss. Die Verwaltung ist der Punkt, der den Prozess zusammenhält.',
            },
            alt: {
              en: 'Stakeholder map showing nine actors by process proximity and by influence versus interest',
              de: 'Stakeholder-Map mit neun Akteuren nach Prozessnähe sowie Einfluss und Interesse',
            },
          }),
          still({
            src: wireframeHiFiAttendance,
            scrollX: true,
            title: { en: 'High-fidelity attendance wireframe', de: 'High-Fidelity-Wireframe der Anwesenheit' },
            description: {
              en: 'Same structure as the low-fidelity version, with morning and afternoon states, the full attendance vocabulary, course cues and highlighted exceptions.',
              de: 'Dieselbe Struktur wie die Low-Fidelity-Version, ergänzt um Vor- und Nachmittag, das vollständige Anwesenheitsvokabular, Kurshinweise und hervorgehobene Ausnahmen.',
            },
            alt: {
              en: 'High-fidelity attendance-month wireframe with morning and afternoon cells, status legend, course chips, completion feedback and exception highlighting',
              de: 'High-Fidelity-Wireframe des Anwesenheitsmonats mit Vormittags- und Nachmittagszellen, Statuslegende, Kurs-Chips, Fortschrittsfeedback und Hervorhebung von Ausnahmen',
            },
          }),
        ],
      },
      {
        type: 'prose',
        title: { en: 'From web app to desktop app', de: 'Von der Web-App zur Desktop-App' },
        text: {
          en: 'The desktop app has almost no running cost, works offline, updates itself and makes encrypted backups. In December 2026 I improved it on real data: the start page groups open work by task, a follow-up message to a participant takes one click, and attendance can be entered on weekends with a warning.',
          de: 'Die Desktop-App verursacht fast keine laufenden Kosten, funktioniert offline, aktualisiert sich selbst und erstellt verschlüsselte Backups. Im Dezember 2026 verbesserte ich sie an echten Daten: Die Startseite bündelt offene Arbeit nach Aufgabe, eine Nachfrage an Teilnehmende braucht einen Klick, und Anwesenheit lässt sich mit Warnhinweis auch am Wochenende eintragen.',
        },
      },
      {
        type: 'figures',
        figures: [
          still({
            src: desktopArchitecture,
            scrollX: true,
            title: { en: 'What the move changed, and what it kept', de: 'Was der Wechsel änderte und was blieb' },
            description: {
              en: 'Rules, server, database and screens came over from the web app. New are the Windows shell, automatic updates and encrypted backups.',
              de: 'Regeln, Server, Datenbank und Oberflächen kamen aus der Web-App mit. Neu sind die Windows-Hülle, automatische Updates und verschlüsselte Backups.',
            },
            alt: { en: 'Four layers: Windows app, local server, shared rules, local data', de: 'Vier Schichten: Windows-App, lokaler Server, gemeinsame Regeln, lokale Daten' },
          }),
          still({
            src: desktopOverview,
            scrollX: true,
            title: { en: 'The monthly overview in the desktop app', de: 'Die Monatsübersicht in der Desktop-App' },
            description: { en: 'The same table as in the web version, inside the Windows app.', de: 'Dieselbe Tabelle wie in der Web-Version, in der Windows-App.' },
            alt: { en: 'Desktop app, monthly overview with documents, attendance, amounts and status, demo data', de: 'Desktop-App, Monatsübersicht mit Belegen, Anwesenheit, Beträgen und Status, Demodaten' },
            caption: DEMO_DATA,
          }),
          still({
            src: desktopMonthDetail,
            scrollX: true,
            title: { en: 'One month, one screen', de: 'Ein Monat, ein Bildschirm' },
            description: { en: 'Six steps show what is done and what is missing.', de: 'Sechs Schritte zeigen, was erledigt ist und was fehlt.' },
            alt: { en: 'One month of one person: a six-step bar with the missing bank statement highlighted, then attendance, documents, calculation, signature, accounting and payment, demo data', de: 'Ein Monat einer Person: Leiste mit sechs Schritten, der fehlende Kontoauszug ist hervorgehoben, darunter Anwesenheit, Unterlagen, Berechnung, Unterschrift, Buchhaltung und Auszahlung, Demodaten' },
            caption: DEMO_DATA,
          }),
          still({
            src: desktopAttendance,
            scrollX: true,
            title: { en: 'A whole month without scrolling', de: 'Ein ganzer Monat ohne Scrollen' },
            description: { en: 'Open days show a yellow question mark, never a zero. Names can be hidden.', de: 'Offene Tage zeigen ein gelbes Fragezeichen, nie eine Null. Namen lassen sich ausblenden.' },
            alt: { en: 'Attendance for a whole month with participant IDs, calendar weeks, open days as yellow question marks and absences in colour, demo data', de: 'Anwesenheit eines Monats mit TN-IDs, Kalenderwochen, offenen Tagen als gelben Fragezeichen und farbigen Fehltagen, Demodaten' },
            caption: DEMO_DATA,
          }),
          still({
            src: desktopDesignSystem,
            scrollX: true,
            title: { en: 'The same parts in light and dark', de: 'Dieselben Bausteine in hell und dunkel' },
            description: { en: 'Screens are built from colour tokens, and automated checks run in both themes.', de: 'Die Oberflächen nutzen Farb-Tokens, automatische Prüfungen laufen in beiden Themes.' },
            alt: { en: 'Buttons and count tags of the app in five states (normal, hover, focus, disabled, busy), in light and dark theme', de: 'Knöpfe und Zähl-Tags der App in fünf Zuständen (normal, Hover, Fokus, gesperrt, arbeitet), im hellen und dunklen Theme' },
            caption: DEMO_DATA,
          }),
        ],
      },
    ],
  },

  tagEvidence: [
    { tag: 'UX Research', evidence: 'challenge + appendix: insider observation, expert interviews, administration working meeting, participant survey, artefact analysis', status: 'evidenced' },
    { tag: 'Stakeholder Interviews', evidence: 'challenge stats and methods: two expert interviews plus one administration working meeting', status: 'evidenced' },
    { tag: 'Survey Design', evidence: 'challenge stats and verbatims: ongoing anonymous participant survey, n=6', status: 'evidenced' },
    { tag: 'Thematic Analysis', evidence: 'challenge stats + appendix: thematic clustering into a 25-problem evidence register', status: 'evidenced' },
    { tag: 'Process Mapping (UML)', evidence: 'challenge figure: AS-IS swimlane map with 13 steps, nine actors and four return loops', status: 'evidenced' },
    { tag: 'Requirements Engineering', evidence: 'appendix: documented problems translated into numbered requirements, information architecture and state rules', status: 'evidenced' },
    { tag: 'Requirements Traceability', evidence: 'prototype: CI check on requirement citations; appendix: evidence chain', status: 'evidenced' },
    { tag: 'Information Architecture', evidence: 'evidenceChain in the appendix + solution: role-based information architecture and dedicated role views', status: 'evidenced' },
    { tag: 'State Machine Modelling', evidence: 'evidenceChain in the appendix: explicit claim state machine; solution: visible claim status', status: 'evidenced' },
    { tag: 'Wireframing', evidence: 'design figures: sketch, low-fidelity and deployed attendance month; appendix: high-fidelity version', status: 'evidenced' },
    { tag: 'Design Systems', evidence: 'design: AS-IS role palette carried into the UI design system', status: 'evidenced' },
    { tag: 'Prototyping', evidence: 'prototype: working web version as live demo, then the desktop app', status: 'evidenced' },
    { tag: 'Usability Evaluation (instrumented)', evidence: 'results: guided tasks, local pseudonymous event log and end-of-session questionnaire are implemented; formal sessions pending', status: 'evidenced' },
    { tag: 'React', evidence: 'prototype tech stack + solution: working role-based application', status: 'evidenced' },
    { tag: 'TypeScript', evidence: 'prototype tech stack: shared calculation rules and state logic', status: 'evidenced' },
    { tag: 'Node.js / Fastify', evidence: 'prototype tech stack and architecture figure: implemented server target', status: 'evidenced' },
    { tag: 'Automated Testing (Vitest)', evidence: 'prototype: 1,975 tests in the code base behind the web version and the desktop app, and what they enforce', status: 'evidenced' },
    { tag: 'Privacy by Design', evidence: 'prototype: fictional public demo data, access controls, bundle scans, institute-controlled storage; results: pseudonymous local evaluation log', status: 'evidenced' },
  ],
};

export default projectData;
