// The hero is intentionally restrained: identity, value proposition, proof
// statement and actions. The longer career narrative already lives in About,
// so it is not repeated here. Human-facing content comes from data.json through
// the localized profile adapter.

import React from "react";
import { Link } from "react-router-dom";
import { HandArrow } from "./HandArrow";
import { InkCtaButton } from "./Button";
import { InkHeadline } from "./InkHeadline";
import { useTranslation } from "../context/LanguageContext";

export function Hero({ data }) {
  const { t } = useTranslation();
  const narrative = data.heroNarrative || {};
  const workflow = narrative.workflow || "";
  const workflowSteps = workflow
    .split("\u2192")
    .map((step) => step.trim())
    .filter(Boolean);

  return (
    <div className="grid-12 items-center">
      <div className="md:col-span-7 flex flex-col gap-s32">
        <div className="flex flex-col gap-s16">
          <div
            className="enter-up flex flex-wrap items-center gap-x-s12 gap-y-s3 text-label font-mono uppercase"
            style={{ "--enter-delay": "0.06s" }}
          >
            <span className="text-text-meta">{data.name}</span>
            <span aria-hidden="true" className="text-dim">/</span>
            <span className="text-primary-600">{data.role}</span>
          </div>

          <h1
            className="fx-headline enter-up text-email font-display font-bold text-text-display"
            style={{ "--enter-delay": "0.14s" }}
          >
            {/* The value proposition leads. The workflow steps are the
                fallback for a profile that has no headline. */}
            {(narrative.headline && <InkHeadline text={narrative.headline} />) || (
              <>
                <span className="sr-only">{workflow}</span>
                <span aria-hidden="true" className="block">
                  {workflowSteps.map((step, index) => (
                    <span
                      key={step}
                      className={`block ${index === 1 ? "text-primary-600" : ""}`}
                    >
                      {step}
                    </span>
                  ))}
                </span>
              </>
            )}
          </h1>
        </div>

        {narrative.statement && (
          <p
            className="enter-up text-lead text-text"
            style={{ "--enter-delay": "0.22s" }}
          >
            {narrative.statement}
          </p>
        )}

        <div
          className="enter-up flex flex-wrap items-center gap-s28"
          style={{ "--enter-delay": "0.3s" }}
        >
          <InkCtaButton to="/projects" data-fx-target="magnetic">
            {narrative.ctas?.work} <HandArrow />
          </InkCtaButton>
          <Link
            to="/cv"
            className="relative text-body font-medium text-text pb-s2
                       hover:text-primary-600 transition-colors duration-200 focus-ring group/cv"
          >
            {narrative.ctas?.cv}
            <span
              aria-hidden="true"
              style={{ height: "var(--rule-w)" }}
              className="absolute left-0 right-0 bottom-0 bg-text rule-stroke
                         transition-colors duration-200 group-hover/cv:bg-primary-600"
            />
          </Link>
        </div>
      </div>

      <figure
        className="enter-up group/photo md:col-start-9 md:col-span-4 mt-s48 md:mt-0"
        style={{ "--enter-delay": "0.18s" }}
      >
        <div className="group w-full aspect-portrait photo-frame rule-frame-in taste-photo">
          <span className="taste-tape taste-tape-a" aria-hidden="true" />
          <span className="taste-tape taste-tape-b" aria-hidden="true" />
          <div className="w-full h-full overflow-hidden">
            <img
              src={data.heroImage || data.aboutImage}
              alt={t("common.portraitAlt").replace("{name}", data.name)}
              fetchPriority="high"
              decoding="async"
              draggable={false}
                    className="protect-photo w-full h-full object-cover object-top
                         transition-transform duration-[250ms] ease-smooth group-hover:scale-[1.04]"
            />
          </div>
        </div>

        {/* The old rule-bubble treatment was intentionally removed here: the
            tagline now behaves as a quiet caption instead of a competing UI
            object, while the portrait frame retains the hand-drawn signature. */}
        <figcaption
          className="enter-up taste-note mt-s16 text-center text-hand font-hand text-text-meta"
          style={{ "--enter-delay": "0.28s" }}
        >
          <svg className="taste-note-arrow" viewBox="0 0 80 60" fill="none" aria-hidden="true">
            <path d="M6 52c14-2 30-10 40-24 5-7 8-14 9-21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M47 12l8-6 4 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {data.tagline}
        </figcaption>
      </figure>
    </div>
  );
}
