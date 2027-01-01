// The secondary homepage row: a project that belongs on the page but not
// beside the flagship case studies. Same parts as StackedProjectCard at a
// smaller scale (figure cols 1-3, text cols 4-12), without number, proof
// points or tags. A project opts in with `homeTier: "secondary"` in card.js.

import React from "react";
import { Link } from "react-router-dom";
import { useInViewReveal, revealClass } from "../hooks/useReveal";
import { useTranslation } from "../context/LanguageContext";
import { HandArrow } from "./HandArrow";

export function CompactProjectCard({ project }) {
  const { t } = useTranslation();
  const [ref, inView] = useInViewReveal({ amount: 0.05 });
  // The real artefact when there is one, like the cards above it.
  const figure = project.cardImage || project.thumbnailWebp || project.thumbnail;
  const meta = [project.year, project.context, project.role].filter(Boolean);

  return (
    <article ref={ref} className={`${revealClass(inView)} grid-12 items-center relative group pt-s32`}>
      {figure && (
        <div className="md:col-span-3" data-card-figure>
          <div className="card-figure rule-frame-in">
            {/* An artefact is described. An illustration is decorative: the
                title beside it already names the case study. */}
            <img
              src={figure}
              alt={(project.cardImage && project.cardImageAlt) || ""}
              loading="lazy"
              decoding="async"
              className="block w-full h-full object-contain"
            />
          </div>
        </div>
      )}
      <div
        data-card-body
        className={`flex flex-col gap-s8 ${
          figure ? "md:col-start-4 md:col-span-9 mt-s20 md:mt-0" : "md:col-span-12"
        }`}
      >
        <h4 className="text-lead font-display font-bold text-text">
          <Link to={`/projects/${project.id}`} className="stretched-link focus-ring">
            {project.title}
          </Link>
        </h4>
        {meta.length > 0 && (
          <p className="text-meta font-mono text-dim">{meta.join(" · ")}</p>
        )}
        {project.cardOutcome && (
          <p className="text-body text-text">{project.cardOutcome}</p>
        )}
        <span
          aria-hidden="true"
          className="mt-s8 text-cta font-medium uppercase text-primary-600 inline-flex items-center gap-s8"
        >
          {t("project.card.readCaseStudy")}
          <HandArrow />
        </span>
      </div>
    </article>
  );
}
