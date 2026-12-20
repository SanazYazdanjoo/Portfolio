// Static (non-expanding) list row for the Projects page's List view. Same
// data and domain-spine language as StackedProjectCard, but a single row
// that routes straight to the case study instead of a hover-to-expand
// panel.

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "../context/LanguageContext";
import { SkillTagRow } from "./SkillTagRow";
import { ProjectPicture } from "./ProjectPicture";
import { HandArrow } from "./HandArrow";
import { useIsMobile } from "../hooks/useIsMobile";
import { EASE } from "../utils/motion";
import { EARLY_VIEWPORT, SETTLED, settleFrom } from "../utils/reveal";


const DOMAIN_SPINES = {
  attention:     "var(--primary)",
  collaboration: "var(--highlight)",
  affective:     "var(--secondary)",
  _default:      "var(--blush)",
};

export function ProjectListRow({ project, index }) {
  const [imgError, setImgError] = useState(false);
  const reduce = useReducedMotion();
  const { t } = useTranslation();
  // Phones get the three lead skills: six rows of five wrapped chips read
  // as a wall of pills, not an index of projects.
  const isMobile = useIsMobile();

  if (!project || project.status === "coming-soon" || !project.id) return null;

  const isInProgress = project.status === "in-progress";
  const spine = DOMAIN_SPINES[project.domain] || DOMAIN_SPINES._default;
  // Real work before illustration; the illustration covers projects without one.
  const image = project.cardImage || project.thumbnail;
  const hasImage = image && !imgError;
  // The curated core skills (`coreTags`, else the four `cardTags`), not the
  // full skill list: 12–19 chips per tile read as noise
  // on the overview. The full `tags` still drive the skill filter, the tags
  // directory and the case-study header.
  const tags = project.coreTags?.length ? project.coreTags
    : project.cardTags?.length ? project.cardTags
    : (project.tags || []).slice(0, 5);

  return (
    <motion.div
      initial={settleFrom(reduce)}
      whileInView={SETTLED}
      viewport={EARLY_VIEWPORT}
      transition={{ delay: Math.min(index, 10) * 0.06, duration: 0.4, ease: EASE }}
    >
      <Link
        to={`/projects/${project.id}`}
        style={{ "--row-spine": spine }}
        className="group relative flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-8 pl-6 pr-4 md:px-8 py-6 bg-bg border-t rule-t
 transition-colors duration-200 hover:bg-primary/[0.03] outline-none focus-ring"
      >
        {/* Domain spine — neutral at rest, fills with its color on hover so
            the color reads as a hover affordance, not a permanent decoration.
            Colour only: the width is fixed, like every other stroke here. */}
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-[5px] bg-border rule-stroke-v transition-colors duration-200
                     group-hover:bg-[var(--row-spine)]"
        />

        <span className="font-mono text-xs font-bold text-primary-600 tabular-nums shrink-0 self-start mt-1">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Thumbnail well — same treatment as the grid tile: no fill of its
            own, so the transparent-PNG artwork sits on the dot pattern
            rather than on the row's ground. The pattern stays a separate
            layer because .bg-dots inverts itself in dark mode and would
            otherwise invert the artwork along with it. */}
        {hasImage && (
          <div className="relative w-full sm:w-[220px] md:w-[280px] shrink-0 taste-thumb">
          <span className="taste-tape taste-tape-card" aria-hidden="true" />
          <div className="relative block w-full aspect-[16/10] overflow-hidden bg-transparent border rule-frame-in">
            <div
              aria-hidden="true"
              className="bg-dots absolute inset-0"
              style={{ "--dots-size": "140px" }}
            />
            <ProjectPicture
              src={image}
              webpSrc={project.cardImage ? undefined : project.thumbnailWebp}
              /* Empty on purpose: the image sits inside the card's link, whose
               visible title already names it. alt={title} made screen readers
               read the title twice (WCAG technique H2). */
            alt=""
              onError={() => setImgError(true)}
              className="relative w-full h-full object-cover transition-transform duration-200 ease-smooth group-hover:scale-[1.04]"
            />
          </div>
          </div>
        )}

        <div className="flex-1 min-w-0 w-full">
          {isInProgress && (
            <span
              className="inline-block mb-2 border rule-frame px-2.5 py-1 text-2xs font-black uppercase text-primary-600"
              style={{ "--rule-line-color": "var(--primary-600)" }}
            >
              {t("projects.inProgress")}
            </span>
          )}
          <h2
            className="font-display font-bold text-xl md:text-2xl leading-tight text-text
                       transition-all duration-200 ease-smooth
                       group-hover:translate-x-0.5 group-hover:text-primary-600"
          >
            {project.title}
          </h2>
          <SkillTagRow tags={isMobile ? tags.slice(0, 3) : tags} className="mt-3" />
        </div>

        <HandArrow className="hidden sm:block w-5 h-5 text-primary-600 shrink-0 transition-transform duration-200 group-hover:translate-x-1.5" />
      </Link>
    </motion.div>
  );
}
