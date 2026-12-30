// The header caps its reading measure at 720px, but the title is
// deliberately let out to the full content column: it has to hold one line
// whatever its length, and every extra pixel of width buys it type size.

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { useIsMobile } from "../../hooks/useIsMobile";
import { Badge } from "../../components/Badge";
import { InkCtaButton } from "../../components/Button";
import { HandArrow } from "../../components/HandArrow";
import { NewTabHint } from "../../components/NewTabHint";
import { useTranslation } from "../../context/LanguageContext";
import { getSkillFilterHref } from "../../utils/skillEvidence";
import { FitTitle } from "./FitTitle";
import { ContributionRow } from "./ContributionRow";
import { EASE } from "./constants";
import { useFlownTags } from "./SkillOrbit";

// How many skill chips a phone shows before the "+N more" disclosure. The
// cap is a small-screen affordance only — from `sm` up the full list renders
// and the toggle is not there at all, because at that width the chips already
// pack into a few rows.
//
// A cap and not a cull: every tag is pinned to a `tagEvidence` entry (enforced
// both ways in data/projects.test.js), feeds the count on /tags, and makes this
// project discoverable through the Projects skill filter. Eleven of this case
// study's tags are shared with other projects — React, TypeScript, Thematic
// Analysis and Stakeholder Interviews among them — so deleting the ones that
// look like duplicates of `techStack` or `methods` would quietly remove real
// cross-project evidence. The list being long is editorial; the header being
// 1,864px tall was the bug.
const MOBILE_TAG_CAP = 8;

// `hero` (the numbered layout): the product screenshot, placed right after the
// call to action so it is on the first screen; numbers and details follow it.
export function ProjectHeader({ meta, tags, hero = null }) {
  // Tags currently orbiting a section below leave a gap here on purpose:
  // one element per tag, so the pill in the rail IS this pill, moved.
  const flownTags = useFlownTags();
  const prefersReducedMotion = useReducedMotion();
  const { t } = useTranslation();
  // `heroStats` / `heroTags` let a detail page lead with other proof points
  // and pills than its homepage card. Hero pills are a closed list with no
  // "+N more"; the full skill list then lives in the page body, and so does
  // the AI-assistance note.
  const stats = meta.heroStats || meta.cardStats;
  const heroTags = meta.heroTags;
  const aiInHeader = meta.aiAssistance && !meta.sectionBlocks;
  const [allTagsShown, setAllTagsShown] = useState(false);

  // A project with curated `coreTags` (else `cardTags`) leads with them and keeps the rest behind "+N more" at every width, so
  // the hero reads as five or six skills instead of eighteen. The full list
  // stays in the DOM (hidden, not unmounted): the toggle reveals it, the
  // skill filter and /tags still count it, and the pre-rendered HTML carries
  // it. Without either, the phone-only cap above applies as before.
  const coreTags = (meta.coreTags || meta.cardTags || []).filter((tag) => tags.includes(tag));
  const capAllWidths = coreTags.length > 0;
  const orderedTags = capAllWidths
    ? [...coreTags, ...tags.filter((tag) => !coreTags.includes(tag))]
    : tags;
  const tagCap = capAllWidths ? coreTags.length : MOBILE_TAG_CAP;
  const hiddenTagCount = Math.max(0, orderedTags.length - tagCap);

  // Plain elements on a phone. The header's slide-in and the tags'
  // shared-layout wrappers exist for the desktop page — the orbit the
  // layoutIds fly to never mounts below 2xl — and on a phone a `layout`
  // element is a liability: framer re-measures every one on each re-render
  // and animates a transform to "correct" any position change it sees,
  // and inside a scroll container it has not been told about (no
  // `layoutScroll`) a page that merely scrolled between two renders reads
  // as every pill having moved. Static markup has nothing to correct.
  const isMobile = useIsMobile();
  const Header = isMobile ? "header" : motion.header;
  const headerMotion = isMobile
    ? {}
    : {
        initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: EASE },
      };
  const TagWrap = isMobile ? "div" : motion.div;
  const tagMotion = (tag) => (isMobile ? {} : { layout: "position", layoutId: `skill-pill-${tag}` });

  return (
    <Header className="cs-header mb-12" {...headerMotion}>
      {/* Live-stage chip */}
      {meta.stage && (
        <div className="mb-4">
          <span className="cs-status inline-flex items-center gap-2 border rule-frame px-2.5 py-1">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rule-dot bg-primary-600"
            />
            <span className="text-2xs font-black uppercase text-primary-600">
              {meta.stage}
            </span>
          </span>
        </div>
      )}

      <FitTitle className="font-display text-4xl md:text-6xl font-extrabold text-text
                           tracking-tighter leading-tight mb-5">
        {meta.title}
      </FitTitle>

      {meta.tagline && (
        <p className="cs-tagline max-w-[720px] text-lg md:text-xl text-dim font-medium leading-relaxed mb-8">
          {meta.tagline}
        </p>
      )}

      {/* The one thing to open from the hero, e.g. a live demo. */}
      {meta.heroCta && (
        <InkCtaButton href={meta.heroCta.href} target="_blank" rel="noopener noreferrer" className="cs-hero-cta no-print mb-8">
          {meta.heroCta.label}
          <HandArrow direction="up-right" className="h-3.5 w-3.5" />
          <NewTabHint />
        </InkCtaButton>
      )}

      {hero}

      {/* Recruiter-first proof points. Reuse the same compact, evidence-backed
          numbers as the project card so the detail page answers “scale, rigour,
          result” before the reader reaches the long-form case study. */}
      {stats?.length > 0 && (
        <div data-hero={meta.heroStats ? "" : undefined} className="cs-metrics mb-8 grid grid-cols-1 sm:grid-cols-3 border-y rule-tb">
          {stats.map((stat, index) => (
            <div
              key={`${stat.value}-${index}`}
              className={`py-4 sm:px-4 first:sm:pl-0 last:sm:pr-0 ${
                index < stats.length - 1
                  ? "border-b sm:border-b-0 sm:border-r rule-b sm:rule-r"
                  : ""
              }`}
            >
              <div className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-text">
                {stat.value}
              </div>
              <div className="mt-1 max-w-[22ch] text-xs leading-relaxed text-text-meta">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Meta block — Role, Timeline, Skills. Runs the full content
          column rather than the 720px reading measure: its values are
          short labels and chips, and giving the skill tags the whole
          width lets them wrap into far fewer rows. The one long-form
          value in here, the contribution lists, keeps its own measure.

          The label/value split is a two-column grid only from `sm` up. On a
          phone the fixed label column left roughly 200px for the value, which
          is narrower than most of the chips: 28 skill tags came out as 27
          separate rows, 1,159px of near-identical pills in a 665px viewport,
          and the header as a whole ran 1,864px before a reader reached any
          prose. Below `sm` the label now sits above its value and the chips
          get the full column. Note this is a layout fix only — how many tags
          there are is an editorial question, and each one is pinned to a
          `tagEvidence` entry (enforced in data/projects.test.js). */}
      {(meta.role || meta.timeline || tags.length > 0 || aiInHeader) && (
        <dl className="cs-meta border-t rule-t">
          {meta.role && (
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[140px_1fr] sm:gap-4 py-4 border-b rule-b">
              <dt className="text-2xs font-black uppercase text-primary-600 pt-0.5">
                {t("project.meta.role")}
              </dt>
              <dd className="text-sm text-text font-medium">{meta.role}</dd>
            </div>
          )}
          {meta.myContribution && <ContributionRow contribution={meta.myContribution} />}
          {meta.timeline && (
            <div className={`grid grid-cols-1 gap-1.5 sm:grid-cols-[140px_1fr] sm:gap-4 py-4 ${tags.length > 0 ? "border-b rule-b" : ""}`}>
              <dt className="text-2xs font-black uppercase text-primary-600 pt-0.5">
                {t("project.meta.timeline")}
              </dt>
              <dd className="font-mono text-sm text-text">{meta.timeline}</dd>
            </div>
          )}
          {tags.length > 0 && (
            <div className={`grid grid-cols-1 gap-1.5 sm:grid-cols-[140px_1fr] sm:gap-4 py-4 ${aiInHeader ? "border-b rule-b" : ""}`}>
              <dt className="text-2xs font-black uppercase text-primary-600 pt-0.5">
                {t("project.meta.skills")}
              </dt>
              <dd className="flex flex-wrap gap-2">
                {heroTags?.map((tag) => <Badge key={tag} tone="accent">{tag}</Badge>)}
                {!heroTags && orderedTags.map((tag, i) => {
                  const skillHref = getSkillFilterHref(tag);

                  return (
                    /* Hidden with `display: none` rather than clipped, so a
                       screen reader on a phone reads the same list a sighted
                       reader sees — the toggle is a real disclosure. The class
                       sits on the wrapper so a hidden control never spends a gap.

                       `flownTags` is the orbit's half of the same rule — a tag
                       that has flown to the section rail is not rendered twice,
                       it is rendered there. The shared layoutId is what carries
                       it between the two places. */
                    <TagWrap
                      key={tag}
                      {...tagMotion(tag)}
                      className={
                        flownTags.has(tag)
                          ? "hidden"
                          : i >= tagCap && !allTagsShown
                            ? capAllWidths ? "hidden" : "hidden sm:block"
                            : undefined
                      }
                    >
                      {skillHref ? (
                        <Link to={skillHref} className="inline-block rounded-full focus-ring">
                          <Badge tone="accent">{tag}</Badge>
                        </Link>
                      ) : (
                        <Badge tone="accent">{tag}</Badge>
                      )}
                    </TagWrap>
                  );
                })}

                {!heroTags && hiddenTagCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setAllTagsShown((shown) => !shown)}
                    aria-expanded={allTagsShown}
                    className={`${capAllWidths ? "" : "sm:hidden "}no-print inline-flex items-center rounded-full border-[1.5px]
 rule-pill [--rule-line-color:var(--text-meta)] bg-transparent px-3 py-1 text-xs
 font-semibold tracking-wide text-text-meta transition-colors
 duration-200 ease-smooth hover:[--rule-line-color:var(--primary-600)] hover:text-primary-600 focus-ring`}
                  >
                    {/* Visible text stays first in the accessible name
                        (WCAG 2.5.3 Label in Name); the full count is added
                        for screen readers only. */}
                    {allTagsShown ? (
                      t("project.meta.fewerSkills")
                    ) : (
                      <>
                        {`+${hiddenTagCount} ${t("project.meta.moreSkills")}`}
                        <span className="sr-only">
                          {` (${t("project.meta.showAllSkills").replace("{n}", tags.length)})`}
                        </span>
                      </>
                    )}
                  </button>
                )}
              </dd>
            </div>
          )}

          {/* AI-assistance disclosure. Last row of the metadata block rather
              than a footer note: a disclosure that has to be scrolled past the
              prev/next cards to be found is not a disclosure. It is deliberately
              styled as metadata — same <dt> as Role and Timeline, no warning
              colour, no icon, no toggle — because it states how the work was
              made, which is the same kind of fact as who made it and when. The
              long-form value keeps its own reading measure, following the
              ContributionRow precedent in this same list. Optional: projects
              without the field render nothing and get no empty row. */}
          {aiInHeader && (
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[140px_1fr] sm:gap-4 py-4"
                 style={{ breakInside: "avoid" }}>
              <dt className="text-2xs font-black uppercase text-primary-600 pt-0.5">
                {t("project.meta.aiAssistance")}
              </dt>
              <dd className="max-w-measure transition-[max-width] duration-300 ease-smooth text-sm leading-relaxed text-text-meta">
                {meta.aiAssistance}
              </dd>
            </div>
          )}
        </dl>
      )}
    </Header>
  );
}
