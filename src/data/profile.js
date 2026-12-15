import data from './data.json';

// data.json is the canonical source for profile/content data.
// This module only exposes compatibility aliases used by existing components;
// it must not contain its own human-facing profile copy.
const baseProfile = data.profile;

export const professionalNarrative = {
  role: baseProfile.role,
  intro: baseProfile.heroIntro,
  headline: baseProfile.heroHeadline,
  workflow: baseProfile.roleSub,
  statement: baseProfile.positioning,
  careerPathLabel: baseProfile.careerPathLabel,
  bridgeDescription: baseProfile.bridgeDescription,
  tagline: baseProfile.tagline,
  ctas: baseProfile.ctas,
  bio: baseProfile.bio,
  profileSummary: baseProfile.profileSummary,
  focus: baseProfile.heroMeta?.focus,
};

export const careerPath = baseProfile.careerPath ?? [];

// "Core Expertise" feeds the homepage and About rows. The groups after it
// mirror the master CV one to one and are what the CV page shows.
export const CORE_SKILLS_CATEGORY = "Core Expertise";

// Language-neutral labels, so the homepage and About can show the core row
// without walking the whole skills object.
export const coreExpertise = baseProfile.skills?.[CORE_SKILLS_CATEGORY] ?? [];

// Skill groups are object keys in data.json, so they cannot carry an
// { en, de } pair like every other field. A known category resolves through
// the translation table; an unknown one (added later via /admin) falls back
// to its raw English key wherever this map is consulted.
export const SKILL_CATEGORY_KEYS = {
  [CORE_SKILLS_CATEGORY]: "cv.skillCategory.core",
  "UX Research Methods": "cv.skillCategory.researchMethods",
  "Usability Engineering & Evaluation": "cv.skillCategory.usability",
  "Frontend": "cv.skillCategory.frontend",
  "Backend & Tools": "cv.skillCategory.backend",
  "Quality Assurance": "cv.skillCategory.qa",
};

// CurriculumVitae.jsx still reads `language.language`, while the canonical
// data model uses `language.name`. Derive the compatibility alias here so the
// displayed CV stays correct without duplicating any human-facing content.
const compatibleLanguages = (baseProfile.languages ?? []).map((language) => ({
  ...language,
  language: language.name,
}));

export const profileData = {
  ...baseProfile,
  // Compatibility object consumed by Hero.jsx. Every value above points back
  // to data.json; editing data.json changes all consumers together.
  heroNarrative: professionalNarrative,
  careerPath,
  languages: compatibleLanguages,
  // Older homepage components expect an array. Derive it from the one
  // canonical bio instead of maintaining a second copy.
  bioParagraphs: baseProfile.bio ? [baseProfile.bio] : [],
};
