// Card-level fields ONLY — see gaze-assisted-input/card.js for the contract:
// the aggregator eagerly globs card.js; the prose stays in <slug>.data.js, which
// spreads this object and loads with the detail route's chunk.
import thumbnailImg from './Project-2.png';
import thumbnailWebp from './Project-2.webp';
import cardInterestPicker from './media/card-interest-picker.webp';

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
  // The card argues research → product direction: the study became three
  // concepts and the client chose hers. The finding itself (breaks, shared
  // interests) is the case study's job.
  cardOutcome: {
    en: "A survey and six contextual inquiries became three concepts; deskbird's stakeholders chose mine as the high-fidelity prototype.",
    de: "Aus Umfrage und sechs Contextual Inquiries wurden drei Konzepte; deskbirds Stakeholder wählten meines als High-Fidelity-Prototyp.",
  },
  cardStats: [
    { value: "57", label: { en: "survey respondents", de: "Umfrageteilnehmende" } },
    { value: "6", label: { en: "contextual inquiries", de: "Contextual Inquiries" } },
    { value: "1 of 3", label: { en: "concepts chosen by the client — mine", de: "Konzepte vom Kunden gewählt — meines" } },
  ],
  cardImage: cardInterestPicker,
  // Alt text for the real artefact the homepage card reveals on hover/focus.
  // The illustration beside it stays decorative (alt="").
  cardImageAlt: {
    en: 'Interest picker from the hybrid-work concept: rounded chips for interests such as Running, Cinema, Travel, Foods and Hiking, each with a count of colleagues; Movies and Yoga are selected and filled in purple',
    de: 'Interessen-Auswahl aus dem Hybrid-Work-Konzept: abgerundete Chips für Interessen wie Laufen, Kino, Reisen, Essen und Wandern, jeweils mit der Zahl der Kolleg:innen; Filme und Yoga sind ausgewählt und lila gefüllt',
  },
  thumbnail: thumbnailImg,
  thumbnailWebp,
  tags: ["UX Research", "User-Centered Design", "Mixed-Methods Research", "Stakeholder Interviews", "Contextual Inquiry", "Survey Design", "Competitive Analysis", "Affinity Diagramming", "Requirements Engineering", "Concept Development", "Interaction Design", "High-Fidelity Prototyping", "Usability Testing", "Figma", "B2B SaaS"],
};
