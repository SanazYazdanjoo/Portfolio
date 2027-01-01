// The homepage's case-study card: one picture, one title, one meta line, a
// short text and the skill tags. Nothing else, so the title leads.
//
//   figure    cols 1-6   — fixed 16:10, 1px border, CONTAIN
//   text      cols 7-12  — badge (in progress only), title, role · year,
//                          outcome, tags
//
// From the second card on, a hairline sits above the card, inside the page
// padding, so it lines up with the text and the pictures.
//
// The figure shows the real project artefact: a screen, a study scene, a
// prototype. On fine-pointer hover it dissolves into the drawn illustration.
// Touch and keyboard readers keep the artefact, the part that is evidence.

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useInViewReveal, revealClass } from "../hooks/useReveal";
import { useTranslation } from "../context/LanguageContext";
import { SkillTagRow } from "./SkillTagRow";

export function StackedProjectCard({ project, index }) {
  const [illustrationSrc, setIllustrationSrc] = useState(
    project?.thumbnailWebp || project?.thumbnail || null
  );
  const [artefactAvailable, setArtefactAvailable] = useState(Boolean(project?.cardImage));
  const [hovered, setHovered] = useState(false);
  const { t } = useTranslation();
  const [ref, inView] = useInViewReveal({ amount: 0.05 });

  if (!project || project.status === "coming-soon" || !project.id) return null;

  const isInProgress = project.status === "in-progress";
  const artefact = artefactAvailable ? project.cardImage : null;
  const figure = artefact || illustrationSrc;
  const canSwap = Boolean(illustrationSrc && artefact);
  const showIllustration = !artefact || (canSwap && hovered);
  const tags = project.cardTags || [];
  const meta = [project.cardRole || project.role, project.year].filter(Boolean);
  const swapTransition = {
    transitionProperty: "opacity, transform",
    transitionDuration: "1400ms",
    transitionTimingFunction: "var(--timing-smooth)",
  };

  const supportsFineHover = () =>
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches);

  const handleMouseEnter = () => {
    if (canSwap && supportsFineHover()) setHovered(true);
  };

  const handleIllustrationError = () => {
    if (
      illustrationSrc === project.thumbnailWebp &&
      project.thumbnail &&
      project.thumbnail !== project.thumbnailWebp
    ) {
      setIllustrationSrc(project.thumbnail);
      return;
    }
    setIllustrationSrc(null);
  };

  return (
    <article
      ref={ref}
      style={{ "--reveal-delay": `${Math.min(index, 2) * 0.05}s` }}
      className={`${revealClass(inView)} grid-12 items-center relative group pb-s56`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setHovered(false)}
    >
      {index > 0 && <div aria-hidden="true" className="md:col-span-12 border-t rule-t pb-s56" />}

      {/* A card with no asset renders no figure column and no plate. Its text
          takes all twelve columns rather than leaving cols 1-6 standing
          empty — an empty column reads as a missing image, which is the same
          defect a placeholder box was. */}
      {figure && (
        <div className="md:col-span-6 taste-card-figure" data-card-figure>
          <div className="card-figure rule-frame-in">
            <div className="relative w-full h-full">
              {artefact && (
                <img
                  src={artefact}
                  /* Real project artefact: described, unlike the illustration. */
                  alt={project.cardImageAlt || ""}
                  loading="lazy"
                  onError={() => setArtefactAvailable(false)}
                  style={swapTransition}
                  className={`block w-full h-full object-contain motion-reduce:transform-none ${
                    showIllustration
                      ? "opacity-0 scale-[0.97] -translate-y-[4px]"
                      : "opacity-100 scale-100 translate-y-0"
                  }`}
                />
              )}

              {illustrationSrc && (
                <img
                  src={illustrationSrc}
                  /* Decorative: the title beside it already names the case study. */
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={handleIllustrationError}
                  style={swapTransition}
                  className={`${artefact ? "absolute inset-0 pointer-events-none " : ""}block w-full h-full object-contain motion-reduce:transform-none ${
                    showIllustration
                      ? "opacity-100 scale-100 translate-y-0"
                      : "opacity-0 scale-[1.03] translate-y-[4px]"
                  }`}
                />
              )}
            </div>
          </div>
        </div>
      )}

      <div
        data-card-body
        className={`flex flex-col gap-s16 ${
          figure ? "md:col-start-7 md:col-span-6 mt-s24 md:mt-0" : "md:col-span-12"
        }`}
      >
        {isInProgress && (
          <span className="self-start text-badge font-mono uppercase text-primary-600 border rule-frame px-s8 py-s3"
            style={{ "--rule-line-color": "var(--primary-600)" }}>
            {t("projects.inProgress")}
          </span>
        )}

        {/* The stretched title link is the card's one control: it covers the
            figure and the text, so the card carries no separate link line. */}
        <h3 className="text-card-title font-display font-bold text-text">
          <Link to={`/projects/${project.id}`} className="stretched-link focus-ring">
            {project.title}
          </Link>
        </h3>

        {meta.length > 0 && (
          <p className="text-small text-dim">{meta.join(" · ")}</p>
        )}

        {project.cardOutcome && (
          <p className="text-outcome text-text">{project.cardOutcome}</p>
        )}

        <SkillTagRow tags={tags} className="mt-s8" />
      </div>
    </article>
  );
}
