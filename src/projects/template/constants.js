// Shared template config. EASE is re-exported from src/utils/motion. SECTIONS is the fixed content model: the ids the sidebar
// TOC, the phone section index and the section renderers all resolve against.
//
// NOTE: this folder must never contain an `index.jsx` or a `<slug>.data.js` —
// main.jsx auto-routes `src/projects/*/index.jsx` and src/data/projects.js
// auto-discovers `src/projects/*/<slug>.data.js`, so either name would make the
// template folder register as a project.

// Re-exported so template modules can keep importing it from here; the
// curve itself lives in src/utils/motion.js, which is the only place it
// is written down.
export { EASE } from "../../utils/motion";

// Content section definitions. `labelKey` drives the sidebar/mobile-pill text (short form).
export const SECTIONS = [
  { id: "about",        labelKey: "project.sidebar.about",        dataKey: "about"        },
  { id: "process",      labelKey: "project.sidebar.process",      dataKey: "process"      },
  { id: "challenge",    labelKey: "project.sidebar.challenge",    dataKey: "challenge"    },
  { id: "solution",     labelKey: "project.sidebar.solution",     dataKey: "solution"     },
  { id: "design",       labelKey: "project.sidebar.design",       dataKey: "design"       },
  // Structure before surface: wireframe (layout schematics) reads before
  // designSystem (the token vocabulary those layouts are painted with).
  // This order must match the JSX order in ProjectTemplate, or the TOC
  // numbering and the scroll order disagree.
  { id: "wireframe",    labelKey: "project.sidebar.wireframe",    dataKey: "wireframe"    },
  // Concept development — how the ideation set became the concepts the
  // client saw (conceptLineage), what each had to carry (conceptPack) and
  // the concept figures. After the solution it explains, before the
  // surface work. Gated on conceptLineage.
  { id: "concepts",     labelKey: "project.sidebar.concepts",     dataKey: "conceptLineage" },
  { id: "designSystem", labelKey: "project.sidebar.designSystem", dataKey: "designSystem" },
  { id: "prototype",    labelKey: "project.sidebar.prototype",    dataKey: "prototype"    },
  // Accessibility statement — after Prototype because it states properties
  // of the shipped artefact, before Results because Results reports which
  // of those properties have been measured. Data-gated like every section:
  // only a project that writes the prose renders it.
  { id: "accessibility", labelKey: "project.sidebar.accessibility", dataKey: "accessibility" },
  { id: "methodology",  labelKey: "project.sidebar.methodology",  dataKey: "methodology"  },
  { id: "results",      labelKey: "project.sidebar.results",      dataKey: "results"      },
  // Limitations sit between Results and Implications: they qualify the
  // findings just reported, and must be read before any implication is drawn
  // from them. Data-gated like every section.
  { id: "limitations",  labelKey: "project.sidebar.limitations",  dataKey: "limitations"  },
  { id: "implications", labelKey: "project.sidebar.implications", dataKey: "implications" },
  { id: "phases",       labelKey: "project.sidebar.status",       dataKey: "phases"       },
  { id: "conclusion",   labelKey: "project.sidebar.conclusion",   dataKey: "conclusion"   },
];

// ---------------------------------------------------------------------------
// The data/renderer contract.
//
// This portfolio has already shipped one documentation-drift defect: the
// `tagEvidence` pointers named fields that did not exist. The same class of
// bug runs in the other direction too — a field sitting in a <slug>.data.js that no
// renderer reads is content the author believes is published and isn't.
//
// These two lists are the registry `projects.test.js` checks every <slug>.data.js
// against. Adding a field to a <slug>.data.js without adding it here fails the
// suite, which is the point: the failure asks "does anything render this?"
// at the moment the field is written, not months later.
//
// RENDERED_FIELDS — read by ProjectTemplate, its template/ components,
// SectionMedia, or the project cards. Every entry here is genuinely reachable
// on a page. All of them are optional: a project omitting one renders nothing
// for it, never an empty shell.
export const RENDERED_FIELDS = [
  // Header / card metadata
  "title", "subtitle", "tagline", "stage", "status", "role", "myContribution",
  "timeline", "tags", "thumbnail", "thumbnailWebp", "heroImage", "aiAssistance",
  // ProjectHero: true when the hero is an AI-generated illustration, which
  // renders the visible generation credit. Every generated hero on this site
  // was made with Google Gemini, and the credit names it — a disclosure that
  // does not say which tool is barely a disclosure. A project whose hero is a
  // real photograph omits this — a photo must never carry the AI credit, and
  // an AI image must never pass as documentation (EmbraceMe rule, 2026-08).
  "heroIsGenerated",
  // The hero illustration renders below the header block instead of above
  // it, so title, role and key metrics are the first viewport (IBS, 2026-11).
  "heroBelowHeader",
  // A real product screenshot shown as the hero instead of the illustration.
  "heroScreenshot", "heroScreenshotAlt",
  // Process steps as one sentence each, the detail folded (ProcessGallery.jsx).
  "processCompact",
  // Numbered, product-first layout (IBS, 2026-12): the hero product shot with
  // callouts (template/ProductHero.jsx), header proof points and pills that
  // differ from the card's, typed blocks per section
  // (template/SectionBlocks.jsx) and the single collapsible at the end
  // (template/MethodologyAppendix.jsx).
  "heroCallouts", "heroCaption", "heroStats", "heroTags", "heroCta", "sectionBlocks", "appendix",
  // Homepage card only (StackedProjectCard.jsx) — `year` and `context` are the
  // metadata row, `cardTags` the capped signal subset of `tags`, `cardOutcome`
  // the one-sentence result line.
  "year", "context", "cardRole", "cardTags", "cardOutcome", "cardStats", "cardImage", "cardImageAlt",
  // Hero + Projects list: the core skills shown before "+N more"
  // (ProjectHeader, ProjectTile, ProjectListRow); falls back to cardTags.
  "coreTags",
  // The research → requirements → build → validation chain under About —
  // template/EvidenceChain.jsx; only a project that writes it renders it.
  "evidenceChain",
  // Body sections (see SECTIONS above for the ones with their own heading)
  "about", "process", "challenge", "challengeQuote", "solution", "solutionQuote",
  "design", "designQuote", "wireframe", "wireframeQuote", "designSystem",
  "designSystemUrl",
  "prototype", "prototypeUrl", "prototypeUrlLabel", "accessibility", "methodology",
  "methodologyQuote", "methods", "techStack", "results", "resultsAtAGlance",
  // Optional texts for the summary under the title, sections that open
  // unclamped, and a research strip inside the Challenge section.
  "glance", "openProse", "researchAtAGlance", "researchIntro",
  "metrics", "metricsIntro", "verbatims", "verbatimsIn", "outcome", "notBuilt",
  "implications", "limitations", "phases", "phasesIntro", "conclusion", "figures",
  // Per-project heading overrides, keyed by section id. Each entry may carry
  // `label` (sidebar/pill), `kicker` and `heading` — bilingual objects, since
  // useLocalizedProfile resolves them like any other field. This exists so a
  // project whose numbers are not study findings can call its section
  // "Metrics" without renaming Results for every study that earned the word.
  "sectionTitles",
  // Study-design record, rendered in Methodology by template/StudyDesign.jsx
  // and in Process by template/MilestoneRail.jsx (deskbird, 2026-09-05).
  "milestones", "pilots", "surveySections", "studyPlans", "competitiveReview",
  "contextualDesignModels",
  // Participant verbatims from the inquiries — Challenge section,
  // template/ParticipantVoices.jsx.
  "participantVoices",
  // Concept development section — template/ConceptLineage.jsx.
  "conceptPack", "conceptLineage",
  // Provenance line under the hero — template/ProjectHero.jsx.
  "assetDisclosure",
];

// Sections whose body is a prose block plus an optional figure grid, keyed by
// the `figures` sub-key they read. ProjectTemplate renders each from this
// list rather than from a hand-written block per section, so adding the next
// one is a line here plus two translation keys — not a copy-pasted branch
// that can be forgotten. Order is the render order.
export const PROSE_SECTIONS = [
  { id: "challenge", textKey: "challenge", quoteKey: "challengeQuote", rail: true  },
  { id: "solution",  textKey: "solution",  quoteKey: "solutionQuote",  rail: true  },
  { id: "design",    textKey: "design",    quoteKey: "designQuote",    rail: false },
  { id: "wireframe", textKey: "wireframe", quoteKey: "wireframeQuote", rail: false },
];

// Where a project's `verbatims` render. Participant quotes are evidence, and
// which section they are evidence *for* is a per-project judgement: survey
// answers about a broken process argue the Challenge, quotes from a study
// that ran argue the Results. Projects that omit `verbatimsIn` keep the
// original Results placement, so no existing page moves.
export const VERBATIM_SECTIONS = ["challenge", "results"];
export const DEFAULT_VERBATIM_SECTION = "results";

// Every `figures` sub-key ProjectTemplate passes to SectionMedia. A figure
// group under any other key is a set of images, alt text and captions that
// nothing renders — the same silent failure `notBuilt` had, one level down
// and harder to spot, since `figures` as a whole IS rendered and the
// registry check above therefore passes. projects.test.js checks each data
// file's figure keys against this list.
export const FIGURE_KEYS = [
  ...PROSE_SECTIONS.map((s) => s.id),
  "concepts",
  "prototype",
  "methodology",
  "results",
];

// DATA_ONLY_FIELDS — deliberately never rendered. Each needs a reason, because
// "it's fine, it's just data" is exactly what an orphaned field looks like.
export const DATA_ONLY_FIELDS = [
  "id",          // routing + aggregator identity (id === slug === folder name)
  "order",       // sort key for the project grid
  "slug",        // ignored by the aggregator; folder name wins
  "tagEvidence", // consumed by projects.test.js, not by any page — by design
  "excludeFromHome", // read by Home.jsx to keep a project off the homepage list
  "homeTier",    // read by Home.jsx: "secondary" moves a card to the compact row
  // Authoring provenance for the deskbird study. None of these four are
  // orphans-by-accident: each is already said on the page in the field that
  // owns it, and is kept here as the structured record behind that sentence.
  "partners",     // client + institution; the card's `context` and `title` say both
  "team",         // size only; card.js `role` already reads "UX Researcher (team of 6)"
  "requirementSources",     // provenance behind the requirements, for authoring reference
];

