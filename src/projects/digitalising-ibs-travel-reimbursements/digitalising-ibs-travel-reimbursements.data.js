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
import thumbnailImg from './Project-4.png';
import prototypeScreenshot from './Fahrtkostenerstattung-—-Prototyp-08-14-2026.jpg';
import umlPreview from './UML-preview.png';
import fiveW1HFrame from './5W1H.png';
import stakeholderMap from './Stakeholders.png';
import personaPreview from './Persona-preview.png';
import designSystemSheet from './IBS-Design-System.png';
import architectureDiagram from './App-Architecture-Simplified.png';
import beforeAfterArtefacts from './before-after.webp';
import architectureGuarantees from './architecture-guarantees.png';
import processStrip from './process-sketch-wireframe-shipped.svg';
import wireframeAttendance from './wireframe-attendance-month.png';
import wireframeHiFiAttendance from './wireframe-hifi-attendance-month.png';

const DOCS = '/projects/digitalising-ibs-travel-reimbursements';

export const projectData = {
  ...card,
  heroBelowHeader: true,
  // Real product first: the hero is the working app, not the illustration.
  heroScreenshot: desktopOverview,
  heroScreenshotAlt: {
    en: 'Desktop app, monthly overview with documents, attendance, amounts and status for invented demo participants',
    de: 'Desktop-App, Monatsübersicht mit Belegen, Anwesenheit, Beträgen und Status für erfundene Demo-Teilnehmende',
  },

  stage: {
    en: 'Desktop app · tested with real data',
    de: 'Desktop-App · mit echten Daten getestet',
  },
  timeline: {
    en: '2026 · ongoing',
    de: '2026 · laufend',
  },
  aiAssistance: {
    en: 'AI-assisted implementation: AI coding tools supported development. Research, requirements, design decisions, architecture, and final verification were my responsibility.',
    de: 'KI-unterstützte Umsetzung: KI-Coding-Tools unterstützten die Entwicklung. Forschung, Anforderungen, Designentscheidungen, Architektur und finale Prüfung lagen in meiner Verantwortung.',
  },
  heroImage: thumbnailImg,
  heroIsGenerated: true,

  sectionTitles: {
    about: {
      label: { en: 'Overview', de: 'Überblick' },
      kicker: { en: '01 · Context', de: '01 · Kontext' },
      heading: { en: 'Why I knew this process from the inside', de: 'Warum ich diesen Prozess von innen kannte' },
    },
    challenge: {
      label: { en: 'Problem & findings', de: 'Problem & Befunde' },
      kicker: { en: '03 · Evidence', de: '03 · Evidenz' },
      heading: { en: 'The problem was structural, not clerical', de: 'Das Problem war strukturell, nicht nur administrativ' },
    },
    solution: {
      label: { en: 'Solution', de: 'Lösung' },
      kicker: { en: '04 · From evidence to product', de: '04 · Von Evidenz zum Produkt' },
      heading: { en: 'One workflow instead of disconnected hand-offs', de: 'Ein Workflow statt getrennter Übergaben' },
    },
    design: {
      label: { en: 'Design system', de: 'Designsystem' },
      kicker: { en: '05 · Design', de: '05 · Design' },
      heading: { en: 'Research cues carried into the interface', de: 'Forschungshinweise in die Oberfläche übertragen' },
    },
    wireframe: {
      label: { en: 'Wireframes', de: 'Wireframes' },
      kicker: { en: '06 · Interaction design', de: '06 · Interaktionsdesign' },
      heading: { en: 'Structure first, visual detail second', de: 'Erst Struktur, dann visuelles Detail' },
    },
    prototype: {
      label: { en: 'Desktop app', de: 'Desktop-App' },
      kicker: { en: '07 · A constraint changed the plan', de: '07 · Eine Vorgabe änderte den Plan' },
      heading: { en: 'From web app to desktop app', de: 'Von der Web-App zur Desktop-App' },
    },
    methodology: {
      label: { en: 'Research → build', de: 'Research → Build' },
      kicker: { en: '08 · Traceability', de: '08 · Traceability' },
      heading: { en: 'A finding did not stop at a sticky note', de: 'Ein Befund endete nicht am Sticky Note' },
    },
    results: {
      label: { en: 'Current status', de: 'Aktueller Stand' },
      kicker: { en: '09 · Evaluation', de: '09 · Evaluation' },
      heading: { en: 'What has been checked so far', de: 'Was bisher geprüft ist' },
    },
    limitations: {
      label: { en: 'Scope & next steps', de: 'Stand & nächste Schritte' },
      kicker: { en: '10 · Scope & next steps', de: '10 · Aktueller Stand & nächste Schritte' },
      heading: { en: 'Where the evidence stands, and what comes next', de: 'Wo die Evidenz steht und was als Nächstes kommt' },
    },
  },

  about: {
    en: 'I spent more than a year administering this reimbursement process as a project assistant, one day a week — collecting paper receipts, consolidating several Excel files, checking attendance, and calculating reimbursements. That gave me deep process knowledge, but I treated it as a set of assumptions to test rather than as research evidence on its own. I combined insider observation with expert interviews, an administration working meeting, an ongoing participant survey, and artefact analysis, then translated the verified problems into requirements and a working application. The web version showed that the approach worked; the app that goes into daily use is a Windows desktop app.',
    de: 'Ich habe diesen Erstattungsprozess mehr als ein Jahr als Projektassistentin an einem Tag pro Woche administriert — Papierbelege gesammelt, mehrere Excel-Dateien zusammengeführt, Anwesenheiten geprüft und Erstattungen berechnet. Dadurch kannte ich den Ablauf sehr genau, behandelte dieses Wissen aber als Annahmen, die überprüft werden müssen, nicht als alleinige Forschungsevidenz. Ich kombinierte die Insider-Beobachtung mit Experteninterviews, einem Arbeitstreffen mit der Verwaltung, einer laufenden Teilnehmenden-Umfrage und Artefaktanalyse und übersetzte die bestätigten Probleme anschließend in Anforderungen und eine funktionierende Anwendung. Die Web-Version zeigte, dass der Ansatz funktioniert; in den Alltag geht eine Windows-Desktop-App.',
  },

  // A recruiter-scannable narrative near the top of the page.
  process: [
    {
      phase: 'discover',
      type: { en: 'Research', de: 'Research' },
      title: {
        en: 'Turn insider knowledge into testable questions',
        de: 'Insiderwissen in überprüfbare Fragen übersetzen',
      },
      annotation: {
        en: 'I combined more than a year of process observation with two expert interviews, one administration working meeting, an ongoing anonymous participant survey (n=6), and document analysis.',
        de: 'Ich kombinierte mehr als ein Jahr Prozessbeobachtung mit zwei Experteninterviews, einem Arbeitstreffen mit der Verwaltung, einer laufenden anonymen Teilnehmenden-Umfrage (n=6) und Dokumentenanalyse.',
      },
      insight: {
        en: 'Because I already knew the workflow, the research goal was to challenge my assumptions, not to confirm them.',
        de: 'Weil ich den Ablauf bereits kannte, sollte die Forschung meine Annahmen hinterfragen — nicht bestätigen.',
      },
    },
    {
      phase: 'define',
      type: { en: 'Evidence', de: 'Evidenz' },
      title: {
        en: 'Map the failure and grade the evidence',
        de: 'Fehler im Prozess kartieren und Evidenz bewerten',
      },
      annotation: {
        en: 'The AS-IS map exposed 13 steps, four return loops, and nine actors. Thematic clustering produced a register of 25 documented problems, each linked to its evidence source.',
        de: 'Die IST-Karte zeigte 13 Schritte, vier Rückschleifen und neun Akteure. Thematisches Clustering führte zu einem Register mit 25 dokumentierten Problemen, jeweils mit verknüpfter Evidenzquelle.',
      },
      insight: {
        en: 'Survey findings also changed the roadmap: I had treated phone-width support as secondary, but participants reported that phone submission mattered. Responsive participant use moved up the priority list.',
        de: 'Die Umfrage veränderte auch die Roadmap: Ich hatte die Smartphone-Breite zunächst nachrangig behandelt, doch Teilnehmende zeigten, dass die Einreichung per Smartphone wichtig ist. Die responsive Nutzung durch Teilnehmende rückte nach oben.',
      },
    },
    {
      phase: 'design',
      type: { en: 'Requirements & design', de: 'Anforderungen & Design' },
      title: {
        en: 'Translate findings into explicit product rules',
        de: 'Befunde in explizite Produktregeln übersetzen',
      },
      annotation: {
        en: 'The problem register became numbered requirements, a role-based information architecture, an explicit claim state model, and low- and high-fidelity wireframes.',
        de: 'Aus dem Problemregister entstanden nummerierte Anforderungen, eine rollenbasierte Informationsarchitektur, ein explizites Statusmodell für Anträge sowie Low- und High-Fidelity-Wireframes.',
      },
      insight: {
        en: 'The service map covers nine actors. Seven composite, evidence-backed role profiles document the perspectives used during design; five roles directly work through dedicated application views.',
        de: 'Die Service-Karte umfasst neun Akteure. Sieben zusammengesetzte, evidenzbasierte Rollenprofile dokumentieren die für das Design genutzten Perspektiven; fünf Rollen arbeiten direkt in eigenen Anwendungsansichten.',
      },
    },
    {
      phase: 'deliver',
      type: { en: 'Implementation', de: 'Umsetzung' },
      title: {
        en: 'Carry the same requirements into working code',
        de: 'Dieselben Anforderungen in funktionierenden Code übertragen',
      },
      annotation: {
        en: 'I built the role-based application in React and TypeScript with shared calculation rules, an explicit claim state machine, access controls, local data adapters, and automated tests.',
        de: 'Ich baute die rollenbasierte Anwendung mit React und TypeScript, gemeinsamen Berechnungsregeln, einer expliziten Zustandsmaschine für Anträge, Zugriffskontrollen, lokalen Datenadaptern und automatisierten Tests.',
      },
      insight: {
        en: 'Example: 4/6 survey respondents did not understand the reimbursement calculation. That became a requirement for transparent amounts, implemented as one shared calculation with a visible formula trace and protected by automated checks.',
        de: 'Beispiel: 4/6 Befragte verstanden die Berechnung ihrer Erstattung nicht. Daraus wurde die Anforderung nach transparenten Beträgen, umgesetzt als gemeinsame Berechnung mit sichtbarer Formel-Nachvollziehbarkeit und abgesichert durch automatisierte Prüfungen.',
      },
    },
    {
      phase: 'deliver',
      type: { en: 'Evaluation', de: 'Evaluation' },
      title: {
        en: 'Check against real data, then measure the change',
        de: 'Erst mit echten Daten prüfen, dann die Veränderung messen',
      },
      annotation: {
        en: 'I tested the desktop app with real data and compared its results with the old Excel files. Daily use starts in January 2027. A formal usability test with colleagues has not run yet.',
        de: 'Ich testete die Desktop-App mit echten Daten und verglich ihre Ergebnisse mit den alten Excel-Dateien. Der Alltagsbetrieb beginnt im Januar 2027. Ein formaler Usability-Test mit Kolleg:innen steht noch aus.',
      },
    },
  ],

  // The chain the case study exists to show, one line per link, rendered
  // under the About copy (template/EvidenceChain.jsx). Each line restates
  // something the sections below evidence in full; nothing here is new.
  // `pending: true` marks the one link that has not happened yet — the
  // summative evaluation waits on deployment, and the card says so.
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
        en: '1,966 automated tests plus an end-to-end test on every build, automated accessibility checks, encrypted backups, local-only participant data, and privacy scans for real data in the code.',
        de: '1.966 automatisierte Tests plus End-to-End-Test bei jedem Build, automatisierte Barrierefreiheitsprüfungen, verschlüsselte Backups, nur lokal gehaltene Teilnehmendendaten und Privacy-Scans auf echte Daten im Code.',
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

  glance: {
    problem: {
    en: 'The problem was not the form. It was the fragmented system around it.',
    de: 'Das Problem war nicht das Formular. Es war das fragmentierte System darum herum.',
  },
    did: {
    en: 'Research, design and code: first a role-based web app, then a Windows desktop app.',
    de: 'Forschung, Design und Code: zuerst eine rollenbasierte Web-App, dann eine Windows-Desktop-App.',
  },
    stands: {
    en: 'Tested with real data; daily use starts in January 2027.',
    de: 'Mit echten Daten getestet; der Alltagsbetrieb beginnt im Januar 2027.',
  },
  },
  // Sections whose full text is open without a click.
  openProse: ['prototype', 'results'],
  challengeQuote: {
    en: 'Participants could not see how their amount was calculated or whether their documents had arrived.',
    de: 'Teilnehmende sahen weder, wie ihr Betrag entsteht, noch ob ihre Unterlagen angekommen waren.',
  },
  challenge: {
    en: 'Travel reimbursement depended on paper attendance records, several Excel files, manual calculations, and hand-offs across nine actors. The same information was copied repeatedly, creating delays and opportunities for mistakes. Participants had no reliable confirmation after submitting documents, no visible calculation, and no claim status. In the ongoing survey, 4/6 respondents did not know how their amount was calculated; to check whether documents had arrived, 4/6 only waited for the money or did not check at all; and 3/6 named waiting or processing time as the hardest part. One traced claim remained unpaid after 43+ days. The failure was structural, not clerical.',
    de: 'Die Fahrtkostenerstattung hing von Anwesenheitslisten auf Papier, mehreren Excel-Dateien, manuellen Berechnungen und Übergaben zwischen neun Akteuren ab. Dieselben Informationen wurden mehrfach übertragen, wodurch Verzögerungen und Fehlerquellen entstanden. Teilnehmende erhielten nach der Einreichung keine verlässliche Bestätigung, sahen die Berechnung nicht und hatten keinen sichtbaren Antragsstatus. In der laufenden Umfrage wussten 4/6 Befragte nicht, wie ihr Betrag berechnet wird; ob Unterlagen angekommen waren, erfuhren 4/6 nur durch Warten auf das Geld oder prüften es gar nicht; und 3/6 nannten Warte- bzw. Bearbeitungszeit als größte Schwierigkeit. Ein nachverfolgter Antrag war nach 43+ Tagen noch nicht ausgezahlt. Das Problem war strukturell, nicht nur administrativ.',
  },

  solutionQuote: {
    en: 'Every amount shows its own calculation: ticket price, working days, days present.',
    de: 'Jeder Betrag zeigt seine Rechnung: Ticketpreis, Arbeitstage, Anwesenheitstage.',
  },
  solution: {
    en: 'I rebuilt the fragmented workflow as one role-based application for attendance, supporting-document submission, reimbursement calculation, approval, and claim tracking. Participants can upload documents and see the state of their claim; staff work from the same attendance and reimbursement data instead of copying information between spreadsheets. Calculations are rebuilt from shared rules and the formula trace remains visible to reviewers. The participant upload flow is designed for phone use, and the system covers the workflow up to payment. This describes the web version. Hosting was too expensive, so the daily-use app is a desktop app (see below).',
    de: 'Ich habe den fragmentierten Ablauf als eine rollenbasierte Anwendung neu aufgebaut: für Anwesenheit, das Einreichen von Nachweisen, Erstattungsberechnung, Freigabe und Statusverfolgung. Teilnehmende können Dokumente hochladen und den Zustand ihres Antrags sehen; Mitarbeitende arbeiten mit denselben Anwesenheits- und Erstattungsdaten, statt Informationen zwischen Tabellen zu kopieren. Berechnungen werden aus gemeinsamen Regeln neu erzeugt und die Formel bleibt für Prüfende nachvollziehbar. Der Upload-Pfad für Teilnehmende ist für die Smartphone-Nutzung ausgelegt, und das System deckt den Ablauf bis zur Auszahlung ab. Dies beschreibt die Web-Version. Hosting war zu teuer, deshalb ist die App für den Alltag eine Desktop-App (siehe unten).',
  },

  design: {
    en: 'I carried the research model into the interface instead of inventing a separate visual language. The role colours from the AS-IS swimlane map became the application role palette, supported by a compact type scale, status chips, note states, buttons, and form states. This keeps the same actor cues visible from research artefact to working screen.',
    de: 'Ich übertrug das Forschungsmodell in die Oberfläche, statt eine davon getrennte visuelle Sprache zu erfinden. Die Rollenfarben der IST-Swimlane wurden zur Rollenpalette der Anwendung, ergänzt durch eine kompakte Typografie-Skala, Status-Chips, Notiz-Zustände, Buttons und Formularzustände. So bleiben dieselben Akteurshinweise vom Forschungsartefakt bis zum funktionierenden Screen erhalten.',
  },

  wireframe: {
    en: 'I used low-fidelity wireframes to resolve information hierarchy and workflow logic against the numbered requirements before applying visual styling. The high-fidelity version kept the same structure and added the final attendance vocabulary, morning/afternoon states, role cues, exception highlighting, and completion feedback. The comparison below shows the same attendance-month screen from sketch to wireframe to deployed view.',
    de: 'Ich nutzte Low-Fidelity-Wireframes, um Informationshierarchie und Workflow-Logik entlang der nummerierten Anforderungen zu klären, bevor visuelle Gestaltung hinzukam. Die High-Fidelity-Version behielt dieselbe Struktur und ergänzte das finale Anwesenheitsvokabular, Vormittags-/Nachmittagszustände, Rollenhinweise, Hervorhebung von Ausnahmen und Fortschrittsfeedback. Der Vergleich unten zeigt denselben Anwesenheits-Monatsscreen von der Skizze über das Wireframe bis zur bereitgestellten Ansicht.',
  },

  methodologyQuote: {
    en: 'Research evidence became requirements, design decisions, implementation rules, and automated checks.',
    de: 'Forschungsevidenz wurde zu Anforderungen, Designentscheidungen, Implementierungsregeln und automatisierten Prüfungen.',
  },
  methodology: {
    en: 'The research-to-build chain is explicit. I treated insider observations as hypotheses, checked them through interviews, the administration working session, the ongoing participant survey, and artefact analysis, then clustered the evidence into a 25-problem register with evidence grades. Those problems became numbered requirements, information architecture, state rules, and wireframes. One example closes the loop: 4/6 respondents did not understand the reimbursement calculation → transparent calculation became a requirement → one shared calculation module now produces a visible formula trace → automated tests protect the requirement links. The same traceability also exposes gaps: confirmation after submission is only partially implemented, so the page does not present it as solved.',
    de: 'Die Kette von Forschung zur Umsetzung ist explizit. Ich behandelte meine Insider-Beobachtungen als Hypothesen, prüfte sie durch Interviews, das Arbeitstreffen mit der Verwaltung, die laufende Teilnehmenden-Umfrage und Artefaktanalyse und bündelte die Evidenz anschließend in einem Register mit 25 Problemen und Evidenzstufen. Daraus entstanden nummerierte Anforderungen, Informationsarchitektur, Zustandsregeln und Wireframes. Ein Beispiel schließt die Kette: 4/6 Befragte verstanden die Erstattungsberechnung nicht → transparente Berechnung wurde zur Anforderung → ein gemeinsames Berechnungsmodul erzeugt heute eine sichtbare Formel-Nachvollziehbarkeit → automatisierte Tests schützen die Verknüpfung zu den Anforderungen. Dieselbe Traceability macht auch Lücken sichtbar: Die Bestätigung nach der Einreichung ist nur teilweise umgesetzt und wird deshalb auf dieser Seite nicht als gelöst dargestellt.',
  },

  methods: [
    { en: 'Insider process observation (>1 year)', de: 'Insider-Prozessbeobachtung (>1 Jahr)' },
    { en: 'Expert interviews (n=2) + administration working meeting', de: 'Experteninterviews (n=2) + Arbeitstreffen mit der Verwaltung' },
    { en: 'Ongoing anonymous participant survey (n=6)', de: 'Laufende anonyme Teilnehmenden-Umfrage (n=6)' },
    { en: 'Document & artefact analysis', de: 'Dokumenten- & Artefaktanalyse' },
    { en: 'Thematic analysis / evidence grading', de: 'Thematische Analyse / Evidenzbewertung' },
    { en: 'Stakeholder & AS-IS process mapping', de: 'Stakeholder- & IST-Prozessmapping' },
    { en: 'Requirements traceability', de: 'Anforderungs-Traceability' },
    { en: 'Built-in usability evaluation instrumentation', de: 'Integrierte Instrumentierung für die Usability-Evaluation' },
  ],

  techStack: [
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
  ],

  prototype: {
    en: 'The web app, shown as a Vercel demo on fictional data, covered most of the work and the team liked it, but IT’s quote for hosting, domain and maintenance was above the budget. I turned it into a Windows desktop app with almost no running cost. It works offline, updates itself and makes encrypted backups. The trade-off: it is installed on each computer, only one person can change data at a time, and participants no longer log in; staff record their documents.\n\nIn December 2026 I improved it on real data: the most urgent cases come first on the start page, a follow-up message to a participant takes one click, unknown values show as “?” instead of zero, attendance can be entered on weekends with a warning, and a whole month fits on one screen.',
    de: 'Die Web-App, als Vercel-Demo mit fiktiven Daten gezeigt, deckte den Großteil der Arbeit ab und das Team mochte sie, aber das Angebot der IT für Hosting, Domain und Wartung lag über dem Budget. Ich machte daraus eine Windows-Desktop-App mit fast keinen laufenden Kosten. Sie funktioniert offline, aktualisiert sich selbst und erstellt verschlüsselte Backups. Der Preis: Sie wird auf jedem Rechner installiert, nur eine Person kann gleichzeitig Daten ändern, und Teilnehmende melden sich nicht mehr an; die Mitarbeitenden erfassen ihre Unterlagen.\n\nIm Dezember 2026 verbesserte ich sie an echten Daten: Die dringendsten Fälle stehen auf der Startseite oben, eine Nachfrage an Teilnehmende braucht einen Klick, unbekannte Werte erscheinen als „?“ statt als Null, Anwesenheit lässt sich mit Warnhinweis auch am Wochenende eintragen, und ein ganzer Monat passt auf einen Bildschirm.',
  },

  results: {
    en: 'I checked the desktop app against the old Excel files before relying on it. Not every difference is explained yet. Time saved has not been measured, so I claim none. Colleagues liked the app when I showed it; a formal usability test is still to come.',
    de: 'Vor dem Einsatz habe ich die Desktop-App mit den alten Excel-Dateien verglichen. Noch nicht jede Abweichung ist erklärt. Eine Zeitersparnis ist nicht gemessen, deshalb behaupte ich keine. Den Kolleg:innen gefiel die App, als ich sie zeigte; ein formaler Usability-Test steht noch aus.',
  },

  // German labels carry soft hyphens (\u00AD) at compound joins: in a two-
  // column phone cell these words in spaced capitals are wider than the cell,
  // and a browser without a German hyphenation dictionary would otherwise
  // break them at an arbitrary letter (EXPERTENINTERVIE-WS).
  researchAtAGlance: {
    title: {
      en: 'Research evidence so far',
      de: 'Forschungsevidenz bisher',
    },
    items: [
      {
        value: 'n=6',
        label: {
          en: 'participant survey responses so far · survey still open',
          de: 'Teilnehmenden-Umfrage bisher · weiterhin offen',
        },
      },
      {
        value: 'n=2 + 1',
        label: {
          en: 'expert interviews + one administration working meeting',
          de: 'Experten\u00ADinterviews + ein Arbeits\u00ADtreffen mit der Verwaltung',
        },
      },
      {
        value: '25',
        label: {
          en: 'documented problems in the evidence register',
          de: 'dokumentierte Probleme im Evidenz\u00ADregister',
        },
      },
      {
        value: '4/6',
        label: {
          en: 'respondents did not understand how their amount is calculated',
          de: 'Befragte verstanden nicht, wie ihr Betrag berechnet wird',
        },
      },
      {
        value: '4/6',
        label: {
          en: 'only waited or did not check whether documents had arrived',
          de: 'warteten nur oder prüften nicht, ob Unter­lagen angekommen waren',
        },
      },
      {
        value: '43+',
        label: {
          en: 'days for one traced claim, still unpaid when observation stopped',
          de: 'Tage bei einem nach\u00ADverfolgten Antrag, bei Beobachtungs\u00ADende noch nicht ausgezahlt',
        },
      },
    ],
  },

  resultsAtAGlance: {
    title: {
    en: 'Checked after building',
    de: 'Nach dem Bau geprüft',
  },
    items: [
      {
        value: '94/120',
        label: {
          en: 'comparable amounts matched the old Excel to the cent (Jan–Oct 2026)',
          de: 'vergleichbare Beträge auf den Cent gleich wie im alten Excel (Jan.–Okt. 2026)',
        },
      },
      {
        value: '104/114',
        label: {
          en: 'attendance day counts matched',
          de: 'Anwesenheitstage stimmten überein',
        },
      },
      {
        value: '1,966',
        label: {
          en: 'automated tests in the desktop app',
          de: 'automatisierte Tests in der Desktop-App',
        },
      },
      {
        value: '0',
        label: {
          en: 'violations in automated WCAG 2.2 A/AA checks, light and dark (not a full audit)',
          de: 'Verstöße in automatisierten WCAG-2.2-A/AA-Prüfungen, hell und dunkel (kein vollständiges Audit)',
        },
      },
    ],
  },

  // Kept separate from the research-evidence strip above. These are baseline
  // process facts, not study-result or engineering metrics.
  metrics: [
    { value: '13', label: { en: 'steps in the AS-IS reimbursement process', de: 'Schritte im IST-Erstattungsprozess' } },
    { value: '4', label: { en: 'return loops in the mapped process', de: 'Rückschleifen im kartierten Prozess' } },
    { value: '9', label: { en: 'actors across the end-to-end service', de: 'Akteure im End-to-End-Service' } },
    { value: '43+', label: { en: 'days in one traced claim · minimum for that case, not an average', de: 'Tage bei einem nachverfolgten Antrag · Minimum dieses Falls, kein Durchschnitt' } },
  ],
  researchIntro: {
    en: 'Survey findings are reported as counts because the sample is still small.',
    de: 'Umfragebefunde werden als Anzahlen berichtet, weil die Stichprobe noch klein ist.',
  },

  // One closing block (was "Current product boundaries" in Results plus a
  // separate limitations section): the two evidence limits, then the three
  // next steps the product boundaries implied — so the case study ends on
  // what happens next. The evaluation itself is stated once, in Results.
  limitations: [
    {
      en: 'Evidence base: a self-selected participant survey (n=6, blended/online cohort only) and two expert interviews (project management, accounting); lecturers’ steps are mapped from artefacts.',
      de: 'Evidenzbasis: eine selbstselektive Teilnehmenden-Umfrage (n=6, nur Blended-/Online-Kohorte) und zwei Experteninterviews (Projektleitung, Buchhaltung); die Schritte der Dozierenden sind aus Artefakten kartiert.',
    },
    {
      en: 'The 43+ days are the minimum for one traced claim, not an average.',
      de: 'Die 43+ Tage sind das Minimum für einen nachverfolgten Antrag, kein Durchschnitt.',
    },
    {
      en: 'Next: start daily use in January 2027 and measure how long a monthly cycle takes.',
      de: 'Als Nächstes: im Januar 2027 den Alltagsbetrieb starten und messen, wie lange ein Monatsdurchlauf dauert.',
    },
    {
      en: 'Next: a usability test with colleagues, and the same survey with the on-site course.',
      de: 'Als Nächstes: ein Usability-Test mit Kolleg:innen und dieselbe Umfrage im Präsenzkurs.',
    },
  ],

  verbatimsIn: 'challenge',
  verbatims: [
    {
      quote: {
        en: 'No, I just take the amount as it comes.',
        de: 'Nein, ich nehme den Betrag so, wie er kommt.',
      },
      attribution: {
        en: 'Survey respondent on checking the reimbursement calculation · translated from German',
        de: 'Umfrageteilnehmende:r zur Prüfung der Erstattungsberechnung',
      },
    },
    {
      quote: {
        en: 'The processing time is the hardest part for me.',
        de: 'Die Bearbeitungszeit ist für mich am schwierigsten.',
      },
      attribution: {
        en: 'Survey respondent · three of six named waiting or processing time as the hardest part · translated from German',
        de: 'Umfrageteilnehmende:r · drei von sechs nannten Warte- oder Bearbeitungszeit als größte Schwierigkeit',
      },
    },
    {
      quote: {
        en: 'I don’t check it.',
        de: 'Ich prüfe es nicht.',
      },
      attribution: {
        en: 'Survey respondent on knowing whether submitted documents arrived · translated from German',
        de: 'Umfrageteilnehmende:r zur Frage, ob eingereichte Unterlagen angekommen sind',
      },
    },
  ],

  figures: {
    prototype: [
      {
        type: 'image',
        src: desktopArchitecture,
        uncropped: true,
        href: desktopArchitecture,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Architecture', de: 'Architektur' },
        title: { en: 'What the move changed, and what it kept', de: 'Was der Wechsel änderte und was blieb' },
        description: { en: 'The calculation rules, the server with its access control, the database and the screens came over from the web app. New are the Windows shell, automatic updates and encrypted backups.', de: 'Berechnungsregeln, Server mit Zugriffskontrolle, Datenbank und Oberflächen kamen aus der Web-App mit. Neu sind die Windows-Hülle, automatische Updates und verschlüsselte Backups.' },
        alt: { en: 'Four layers: Windows app, local server, shared rules, local data', de: 'Vier Schichten: Windows-App, lokaler Server, gemeinsame Regeln, lokale Daten' },
        caption: { en: 'Desktop architecture', de: 'Desktop-Architektur' },
        linkLabel: { en: 'Open full size', de: 'In voller Größe öffnen' },
      },
    ],

    challenge: [
      {
        type: 'image',
        src: umlPreview,
        href: `${DOCS}/UML/Detailed-UML.html`,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'AS-IS process map', de: 'IST-Prozesskarte' },
        title: { en: '13 steps, nine actors, four return loops', de: '13 Schritte, neun Akteure, vier Rückschleifen' },
        description: {
          en: 'The activity map makes the fragmentation visible: collection and calculation are concentrated in administration, while approvals begin only after the paper packet moves downstream. Grey arrows are hand-offs; red arrows are return loops.',
          de: 'Die Aktivitätskarte macht die Fragmentierung sichtbar: Sammlung und Berechnung konzentrieren sich in der Verwaltung, während Freigaben erst nach der Weitergabe des Papierpakets beginnen. Graue Pfeile zeigen Übergaben, rote Pfeile Rückschleifen.',
        },
        alt: {
          en: 'Swimlane activity diagram of the AS-IS reimbursement process across nine actor lanes with hand-off and return arrows',
          de: 'Swimlane-Aktivitätsdiagramm des IST-Erstattungsprozesses über neun Akteursspuren mit Übergabe- und Rückschleifenpfeilen',
        },
        caption: { en: 'AS-IS reimbursement process — preview', de: 'IST-Erstattungsprozess — Vorschau' },
        linkLabel: { en: 'Open the diagram', de: 'Diagramm öffnen' },
      },
      {
        type: 'image',
        src: fiveW1HFrame,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Problem framing · 5W1H', de: 'Problemrahmung · 5W1H' },
        title: { en: 'The failure, framed as a service problem', de: 'Das Problem als Serviceproblem gerahmt' },
        description: {
          en: 'The 5W1H frame condensed the evidence into a design brief: reduce fragmented intake, make claim status visible, enforce calculation rules, and support digital approvals without hiding unresolved process steps.',
          de: 'Die 5W1H-Rahmung verdichtete die Evidenz zu einem Designbriefing: fragmentierte Einreichung reduzieren, Antragsstatus sichtbar machen, Berechnungsregeln erzwingen und digitale Freigaben unterstützen, ohne ungelöste Prozessschritte zu verstecken.',
        },
        alt: {
          en: 'Six-column 5W1H board summarising what, when, where, who, why, and how the reimbursement process fails',
          de: 'Sechsspaltige 5W1H-Tafel zu Was, Wann, Wo, Wer, Warum und Wie des problematischen Erstattungsprozesses',
        },
        caption: { en: '5W1H problem frame', de: '5W1H-Problemrahmung' },
      },
      {
        type: 'image',
        src: stakeholderMap,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Stakeholder map', de: 'Stakeholder-Map' },
        title: { en: 'Nine actors, one administrative integration point', de: 'Neun Akteure, ein administrativer Integrationspunkt' },
        description: {
          en: 'The map shows where responsibility and influence sit. Participants have high interest but little influence, while administration becomes the point through which the fragmented process is held together.',
          de: 'Die Karte zeigt, wo Verantwortung und Einfluss liegen. Teilnehmende haben hohes Interesse, aber wenig Einfluss, während die Verwaltung zum Punkt wird, der den fragmentierten Prozess zusammenhält.',
        },
        alt: {
          en: 'Stakeholder map showing nine actors by process proximity and by influence versus interest',
          de: 'Stakeholder-Map mit neun Akteuren nach Prozessnähe sowie Einfluss und Interesse',
        },
        caption: { en: 'Stakeholder map — proximity and influence × interest', de: 'Stakeholder-Map — Nähe und Einfluss × Interesse' },
      },
    ],

    solution: [
      {
        type: 'image',
        keepOpen: true,
        src: desktopMonthDetail,
        uncropped: true,
        href: desktopMonthDetail,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Desktop app', de: 'Desktop-App' },
        title: { en: 'One month, one screen, the calculation visible', de: 'Ein Monat, ein Bildschirm, die Rechnung sichtbar' },
        description: { en: 'Six steps show what is done and what is missing. The amount appears as a formula, so nobody has to trust a number.', de: 'Sechs Schritte zeigen, was erledigt ist und was fehlt. Der Betrag steht als Formel da, niemand muss einer Zahl blind vertrauen.' },
        alt: { en: 'Month details with a six-step bar, documents and the reimbursement formula, demo data', de: 'Monatsdetails mit Schrittleiste, Belegen und Erstattungsformel, Demodaten' },
        caption: { en: 'Invented demo data', de: 'Erfundene Demodaten' },
        linkLabel: { en: 'Open full size', de: 'In voller Größe öffnen' },
      },
      {
        type: 'image',
        keepOpen: true,
        src: desktopAttendance,
        uncropped: true,
        href: desktopAttendance,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Desktop app', de: 'Desktop-App' },
        title: { en: 'A whole month without scrolling', de: 'Ein ganzer Monat ohne Scrollen' },
        description: { en: 'Open days show a yellow question mark, never a zero. Calendar weeks group the days, and names can be hidden.', de: 'Offene Tage zeigen ein gelbes Fragezeichen, nie eine Null. Kalenderwochen gliedern die Tage, Namen lassen sich ausblenden.' },
        alt: { en: 'Attendance for a whole month with participant IDs, calendar weeks and open days marked, demo data', de: 'Anwesenheit eines Monats mit TN-IDs, Kalenderwochen und markierten offenen Tagen, Demodaten' },
        caption: { en: 'Invented demo data', de: 'Erfundene Demodaten' },
        linkLabel: { en: 'Open full size', de: 'In voller Größe öffnen' },
      },
      {
        type: 'image',
        src: beforeAfterArtefacts,
        href: beforeAfterArtefacts,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Before / after · real artefacts', de: 'Vorher / Nachher · echte Artefakte' },
        title: { en: 'Four artefacts, four changes', de: 'Vier Artefakte, vier Veränderungen' },
        description: {
          en: 'The master tracker became a state-aware dashboard; paper attendance became a shared digital record; handwritten reimbursement forms became generated forms with completeness checks; and silent document submission became a visible claim flow. The figure also marks unresolved gaps, including final payment status and post-submission notifications.',
          de: 'Der Master-Tracker wurde zum statusbewussten Dashboard; Papier-Anwesenheit wurde zu einem gemeinsamen digitalen Datensatz; handschriftliche Erstattungsformulare wurden zu generierten Formularen mit Vollständigkeitsprüfungen; und die stille Dokumenteneinreichung wurde zu einem sichtbaren Antragsfluss. Die Abbildung markiert zugleich offene Lücken wie den finalen Auszahlungsstatus und Benachrichtigungen nach der Einreichung.',
        },
        alt: {
          en: 'Four-row before-and-after comparison pairing the old tracker, attendance list, reimbursement form, and submission channel with the screens that replace them',
          de: 'Vierzeiliger Vorher-Nachher-Vergleich von Tracker, Anwesenheitsliste, Erstattungsformular und Einreichungskanal mit den ersetzenden Screens',
        },
        caption: {
          en: 'Before/after artefacts · consolidated problem register · survey n=6 and open',
          de: 'Vorher/Nachher-Artefakte · konsolidiertes Problemregister · Umfrage n=6 und offen',
        },
        takeawayLabel: { en: 'What to notice', de: 'Worauf achten' },
        takeaway: {
          en: 'Each replacement is tied to a documented problem, and unresolved gaps stay visible instead of being presented as solved.',
          de: 'Jeder Ersatz ist mit einem dokumentierten Problem verknüpft; offene Lücken bleiben sichtbar, statt als gelöst dargestellt zu werden.',
        },
        linkLabel: { en: 'Open the figure full size', de: 'Abbildung in voller Größe öffnen' },
      },
      {
        type: 'image',
        src: prototypeScreenshot,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Web version · Admin view', de: 'Web-Version · Admin-Ansicht' },
        title: { en: 'Missing information and claim state in one view', de: 'Fehlende Informationen und Antragsstatus in einer Ansicht' },
        description: {
          en: 'The admin table brings receipts, attendance, calculated amount, and claim state together so staff no longer have to assemble the same picture across separate spreadsheets.',
          de: 'Die Admin-Tabelle bringt Nachweise, Anwesenheit, berechneten Betrag und Antragsstatus zusammen, sodass Mitarbeitende dieselbe Übersicht nicht mehr aus mehreren Tabellen zusammensetzen müssen.',
        },
        alt: {
          en: 'Admin dashboard showing participants, transport method, missing documents, calculated amounts, and claim states',
          de: 'Admin-Dashboard mit Teilnehmenden, Verkehrsmittel, fehlenden Dokumenten, berechneten Beträgen und Antragsstatus',
        },
        caption: { en: 'Admin table in the web version, fictional data', de: 'Admin-Tabelle der Web-Version, fiktive Daten' },
      },
      {
        type: 'image',
        src: architectureDiagram,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Technical implementation', de: 'Technische Umsetzung' },
        title: { en: 'Shared calculation rules instead of stored amounts', de: 'Gemeinsame Berechnungsregeln statt gespeicherter Beträge' },
        description: {
          en: 'Amounts are recalculated from stored inputs instead of saved as fixed values. The same rule module is used across roles, while access controls protect records and supporting files remain inside institute-controlled storage.',
          de: 'Beträge werden aus gespeicherten Eingaben neu berechnet, statt als feste Werte gespeichert zu werden. Dasselbe Regelmodul wird rollenübergreifend genutzt, Zugriffskontrollen schützen Datensätze und Nachweise bleiben in institutskontrolliertem Speicher.',
        },
        alt: {
          en: 'Application architecture showing shared calculation rules, browser screens, storage adapters, server access controls, SQLite, Nextcloud, and one route lookup',
          de: 'Anwendungsarchitektur mit gemeinsamen Berechnungsregeln, Browser-Screens, Speicheradaptern, Server-Zugriffskontrollen, SQLite, Nextcloud und einer Routenabfrage',
        },
        caption: {
          en: 'Application architecture — verified against the implemented code. The Nextcloud mirror is tested against a simulated server and runs when a share link is configured.',
          de: 'Anwendungsarchitektur — am implementierten Code geprüft. Die Nextcloud-Spiegelung ist gegen einen simulierten Server getestet und läuft, sobald ein Freigabelink konfiguriert ist.',
        },
      },
      {
        type: 'image',
        src: architectureGuarantees,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Engineering quality', de: 'Engineering-Qualität' },
        title: { en: 'Which boundaries are enforced by tests', de: 'Welche Grenzen durch Tests abgesichert sind' },
        description: {
          en: 'The web version has 1,810 automated tests/checks across business rules and architecture constraints. The enforcement table distinguishes boundaries that fail the build when crossed from conventions that still rely on developer discipline.',
          de: 'Die Web-Version verfügt über 1.810 automatisierte Tests/Prüfungen für Geschäftsregeln und Architekturgrenzen. Die Tabelle unterscheidet Grenzen, bei deren Verletzung der Build fehlschlägt, von Konventionen, die weiterhin Entwicklerdisziplin erfordern.',
        },
        alt: {
          en: 'Engineering enforcement table listing tested architecture boundaries and one convention-only boundary',
          de: 'Engineering-Tabelle mit getesteten Architekturgrenzen und einer nur durch Konvention abgesicherten Grenze',
        },
        caption: { en: 'Engineering enforcement table', de: 'Engineering-Enforcement-Tabelle' },
      },
    ],

    design: [
      {
        type: 'image',
        src: desktopDesignSystem,
        uncropped: true,
        href: desktopDesignSystem,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Design system in code', de: 'Designsystem im Code' },
        title: { en: 'The same parts in light and dark', de: 'Dieselben Bausteine in hell und dunkel' },
        description: { en: 'States, badges and statuses from the design-system page inside the app. Screens are built from colour tokens, and automated checks run in both themes.', de: 'Zustände, Badges und Status von der Designsystem-Seite in der App. Die Oberflächen nutzen Farb-Tokens, automatische Prüfungen laufen in beiden Themes.' },
        alt: { en: 'Buttons, badges and statuses of the app shown in light and dark theme', de: 'Knöpfe, Badges und Status der App im hellen und dunklen Theme' },
        caption: { en: 'From the running app · demo data', de: 'Aus der laufenden App · Demodaten' },
        linkLabel: { en: 'Open full size', de: 'In voller Größe öffnen' },
      },
      {
        type: 'image',
        src: designSystemSheet,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Web version', de: 'Web-Version' },
        title: { en: 'The same role cues from map to screen', de: 'Dieselben Rollenhinweise von der Karte bis zum Screen' },
        description: {
          en: 'The design system carries the role palette from the AS-IS map into the interface and adds the typography, states, buttons, and form patterns needed for the working application.',
          de: 'Das Designsystem überträgt die Rollenpalette der IST-Karte in die Oberfläche und ergänzt Typografie, Zustände, Buttons und Formularmuster für die funktionierende Anwendung.',
        },
        alt: {
          en: 'IBS design-system sheet with brand colours, role palette, type scale, buttons, status chips, and form states',
          de: 'IBS-Designsystem mit Markenfarben, Rollenpalette, Typografie, Buttons, Status-Chips und Formularzuständen',
        },
        caption: { en: 'IBS design system', de: 'IBS-Designsystem' },
      },
    ],

    wireframe: [
      {
        type: 'image',
        src: processStrip,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Sketch → wireframe → deployed', de: 'Skizze → Wireframe → bereitgestellt' },
        title: { en: 'The attendance screen across three stages', de: 'Der Anwesenheitsscreen in drei Stufen' },
        description: {
          en: 'The same attendance-month screen moves from a paper sketch to a requirement-led wireframe and then to the deployed interface.',
          de: 'Derselbe Anwesenheits-Monatsscreen entwickelt sich von der Papierskizze über ein an Anforderungen ausgerichtetes Wireframe bis zur bereitgestellten Oberfläche.',
        },
        alt: {
          en: 'Three-panel strip showing the attendance-month screen as a sketch, wireframe, and deployed interface',
          de: 'Dreiteiliger Streifen mit dem Anwesenheits-Monatsscreen als Skizze, Wireframe und bereitgestellte Oberfläche',
        },
        caption: { en: 'Attendance month · sketch to deployed view', de: 'Anwesenheitsmonat · von der Skizze zur bereitgestellten Ansicht' },
      },
      {
        type: 'image',
        src: wireframeAttendance,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Low-fidelity wireframe', de: 'Low-Fidelity-Wireframe' },
        title: { en: 'Resolve structure before styling', de: 'Struktur vor visueller Gestaltung klären' },
        description: {
          en: 'The low-fidelity version fixes the role navigation, programme selector, month/week switch, attendance vocabulary, day grid, and per-participant total before visual styling is applied.',
          de: 'Die Low-Fidelity-Version legt Rollennavigation, Maßnahmenauswahl, Monats-/Wochenwechsel, Anwesenheitsvokabular, Tagesraster und Summe pro teilnehmender Person fest, bevor visuelle Gestaltung hinzukommt.',
        },
        alt: {
          en: 'Low-fidelity attendance-month wireframe with sidebar, programme selector, attendance legend, daily grid, and participant totals',
          de: 'Low-Fidelity-Wireframe des Anwesenheitsmonats mit Seitenleiste, Maßnahmenauswahl, Anwesenheitslegende, Tagesraster und Teilnehmendensummen',
        },
        caption: { en: 'Attendance month · low fidelity', de: 'Anwesenheitsmonat · Low Fidelity' },
      },
      {
        type: 'image',
        src: wireframeHiFiAttendance,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'High-fidelity wireframe', de: 'High-Fidelity-Wireframe' },
        title: { en: 'Keep the structure, add operational detail', de: 'Struktur beibehalten, operative Details ergänzen' },
        description: {
          en: 'The high-fidelity version keeps the same structure and adds morning/afternoon attendance, the complete code vocabulary, role/course cues, open-field feedback, and focused exception highlighting.',
          de: 'Die High-Fidelity-Version behält dieselbe Struktur und ergänzt Vormittags-/Nachmittagsanwesenheit, das vollständige Code-Vokabular, Rollen-/Kurs-Hinweise, Feedback zu offenen Feldern und gezielte Hervorhebung von Ausnahmen.',
        },
        alt: {
          en: 'High-fidelity attendance-month wireframe with morning and afternoon cells, status legend, course chips, completion feedback, and exception highlighting',
          de: 'High-Fidelity-Wireframe des Anwesenheitsmonats mit Vormittags- und Nachmittagszellen, Statuslegende, Kurs-Chips, Fortschrittsfeedback und Hervorhebung von Ausnahmen',
        },
        caption: { en: 'Attendance month · high fidelity', de: 'Anwesenheitsmonat · High Fidelity' },
      },
    ],

    methodology: [
      {
        type: 'image',
        src: personaPreview,
        href: `${DOCS}/Personas/Persona.html`,
        span: 2,
        className: 'w-full h-auto block',
        label: { en: 'Evidence-backed role profiles', de: 'Evidenzbasierte Rollenprofile' },
        title: { en: 'Composite profiles, not portraits of participants', de: 'Zusammengesetzte Profile, keine Porträts von Teilnehmenden' },
        description: {
          en: 'Seven composite role profiles document perspectives used during design and state the evidence behind each profile. They complement the nine-actor service map; the application itself focuses on five roles with dedicated views.',
          de: 'Sieben zusammengesetzte Rollenprofile dokumentieren die im Design genutzten Perspektiven und benennen jeweils ihre Evidenzbasis. Sie ergänzen die Service-Karte mit neun Akteuren; die Anwendung selbst konzentriert sich auf fünf Rollen mit eigenen Ansichten.',
        },
        alt: {
          en: 'Set of seven composite role-profile cards with role labels and research quotes',
          de: 'Set aus sieben zusammengesetzten Rollenprofilen mit Rollenbezeichnungen und Forschungszitaten',
        },
        caption: { en: 'Evidence-backed role profiles — preview', de: 'Evidenzbasierte Rollenprofile — Vorschau' },
        linkLabel: { en: 'Open the role profiles', de: 'Rollenprofile öffnen' },
      },
    ],
  },

  tagEvidence: [
    { tag: 'UX Research', evidence: 'process + challenge: insider observation, expert interviews, administration working meeting, participant survey, artefact analysis, and evidence-led problem framing', status: 'evidenced' },
    { tag: 'Stakeholder Interviews', evidence: 'methods/process: two expert interviews plus one administration working meeting', status: 'evidenced' },
    { tag: 'Survey Design', evidence: 'methods + resultsAtAGlance + verbatims: ongoing anonymous participant survey, n=6', status: 'evidenced' },
    { tag: 'Thematic Analysis', evidence: 'process/methodology: thematic clustering into a 25-problem evidence register', status: 'evidenced' },
    { tag: 'Process Mapping (UML)', evidence: 'figures.challenge: AS-IS swimlane map with 13 steps, nine actors, and four return loops', status: 'evidenced' },
    { tag: 'Requirements Engineering', evidence: 'process/methodology: documented problems translated into numbered requirements, information architecture, and state rules', status: 'evidenced' },
    { tag: 'Requirements Traceability', evidence: 'methodology: finding → problem → requirement → implementation → automated check example', status: 'evidenced' },
    { tag: 'Information Architecture', evidence: 'process + solution: role-based information architecture and five dedicated application views', status: 'evidenced' },
    { tag: 'State Machine Modelling', evidence: 'evidenceChain.design + solution: explicit claim state machine', status: 'evidenced' },
    { tag: 'Wireframing', evidence: 'wireframe + figures.wireframe: sketch, low-fidelity and high-fidelity versions of the attendance-month screen', status: 'evidenced' },
    { tag: 'Design Systems', evidence: 'design + figures.design: AS-IS role palette carried into the UI design system', status: 'evidenced' },
    { tag: 'Prototyping', evidence: 'prototype: working web version, then the desktop app', status: 'evidenced' },
    { tag: 'Usability Evaluation (instrumented)', evidence: 'process/prototype/results: guided tasks, local pseudonymous event log and end-of-session questionnaire are implemented; formal sessions pending', status: 'evidenced' },
    { tag: 'React', evidence: 'techStack + solution: working role-based application', status: 'evidenced' },
    { tag: 'TypeScript', evidence: 'techStack + methodology: shared calculation rules and state logic', status: 'evidenced' },
    { tag: 'Node.js / Fastify', evidence: 'techStack + figures.solution architecture: implemented server target', status: 'evidenced' },
    { tag: 'Automated Testing (Vitest)', evidence: 'techStack + figures.solution engineering-quality table: 1,810 automated tests/checks', status: 'evidenced' },
    { tag: 'Privacy by Design', evidence: 'solution/prototype/architecture: fictional public demo data, access controls, pseudonymous local evaluation logging, institute-controlled storage', status: 'evidenced' },
  ],
};

export default projectData;
