// The card anatomy with nothing to link to and no asset: no figure column,
// text in cols 7-12 on the same title axis as every other card, and inert —
// no link, no hover, no accent. Muted by tokens, never by opacity.
//
// It renders no plate. A box whose content is a caption about which image
// belongs in it is instruction text, and instruction text is not UI.

import React from "react";
import { useTranslation } from "../context/LanguageContext";
import { SkillTagRow } from "./SkillTagRow";

// `headingLevel`: h3 on the homepage (beside StackedProjectCard's h3 titles),
// h2 on /projects (beside ProjectListRow/ProjectTile's h2 titles) — the row
// must not break the heading outline of whichever list it sits in.
export function ComingSoonRow({ project, headingLevel: Heading = "h3" }) {
  const { t } = useTranslation();
  const tags = project.cardTags || [];

  return (
    <div aria-disabled="true" className="grid-12 pb-s56">
      <div aria-hidden="true" className="md:col-span-12 border-t rule-t pb-s56" />
      <div className="md:col-start-7 md:col-span-6 flex flex-col gap-s16">
        <span className="self-start text-badge font-mono uppercase text-dim border rule-frame px-s8 py-s3">
          {t("projects.comingSoon")}
        </span>
        <Heading className="text-card-title font-display font-bold text-text-meta">{project.title}</Heading>
        <SkillTagRow tags={tags} className="mt-s8" />
      </div>
    </div>
  );
}
