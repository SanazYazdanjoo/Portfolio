// Card-level fields ONLY — see gaze-assisted-input/card.js for the contract:
// the aggregator eagerly globs card.js; the prose stays in <slug>.data.js, which
// spreads this object and loads with the detail route's chunk.
import thumbnailImg from './Project-2.png';
import thumbnailWebp from './Project-2.webp';
import cardInterests from './media/card-interests.webp';

export default {
  id: "deskbird-hybrid-work",
  status: "published",
  order: 2, // B2B SaaS industry research, ahead of the thesis (2026-11-24)
  title: {
    en: "Encouraging Social Interactions in Hybrid Work",
    de: "Soziale Interaktion im Hybrid Work fördern",
  },
  subtitle: {
    en: "Industry UX Research Project with deskbird × Bauhaus-Universität Weimar",
    de: "Industrie-UX-Research-Projekt mit deskbird × Bauhaus-Universität Weimar",
  },
  tagline: {
    en: "Reconnecting hybrid teams through evidence-based social feature design.",
    de: "Hybride Teams durch evidenzbasiertes Social-Feature-Design wieder verbinden.",
  },
  role: {
    en: "UX Researcher (team of 6)",
    de: "UX Researcher (6-köpfiges Team)",
  },
  year: "2023–2024",
  context: {
    en: "Industry project · deskbird",
    de: "Industrieprojekt · deskbird",
  },
  cardTags: ["Contextual Inquiry", "Usability Testing", "Figma", "B2B SaaS"],
  // The hero and the Projects list lead with these core skills; the rest sit
  // behind "+N more" (ProjectHeader) and stay in the DOM. The homepage card
  // keeps its four cardTags (one-line rule).
  coreTags: ["UX Research", "Contextual Inquiry", "Survey Design", "Concept Development", "High-Fidelity Prototyping", "B2B SaaS"],
  // The client's choice is told once, in the summary; the proof points carry
  // the evidence base and the format. The case-study header keeps the vote as
  // a stat of its own (`heroStats` in the data file).
  cardOutcome: {
    en: "A 57-person survey and 6 contextual inquiries led to three concepts; deskbird's stakeholders chose mine.",
    de: "57 Befragte und 6 Contextual Inquiries führten zu drei Konzepten; deskbirds Stakeholder wählten meines.",
  },
  cardStats: [
    { value: "57", label: { en: "survey respondents", de: "Umfrageteilnehmende" } },
    { value: "6", label: { en: "contextual inquiries", de: "Contextual Inquiries" } },
    { value: "B2B SaaS", label: { en: "· Figma prototype", de: "· Figma-Prototyp" } },
  ],
  cardImage: cardInterests,
  // Alt text for the real artefact the homepage card shows.
  // The illustration shown on hover stays decorative (alt="").
  cardImageAlt: {
    en: 'The hybrid-work concept inside the deskbird app: an interests dialog over the weekly schedule, where people pick interests such as Movies and Yoga and see how many colleagues share them',
    de: 'Das Hybrid-Work-Konzept in der deskbird-App: ein Interessen-Dialog über dem Wochenplan, in dem man Interessen wie Filme und Yoga auswählt und sieht, wie viele Kolleg:innen sie teilen',
  },
  thumbnail: thumbnailImg,
  thumbnailWebp,
  tags: ["UX Research", "User-Centered Design", "Mixed-Methods Research", "Stakeholder Interviews", "Contextual Inquiry", "Survey Design", "Competitive Analysis", "Affinity Diagramming", "Requirements Engineering", "Concept Development", "Interaction Design", "High-Fidelity Prototyping", "Usability Testing", "Figma", "B2B SaaS"],
};
