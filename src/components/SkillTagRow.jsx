// Skill pills: the handwritten face (.pill-label) inside a drawn
// outline, so the label and its line look like the same pen. Labels keep the
// spelling the data gives them, which is Title Case. The outline is the
// sitewide closed-outline default (theme.css section 6), at >=3:1, because a
// pill's line is a UI boundary (WCAG 1.4.11). Same colours as the case
// study's tags (Badge), but no hover fill: these tags are not links.
import React from "react";

// `rule-pill` draws the outline instead of stroking it; --rule-cap tunes the
// curvature of the drawn cap to this chip's radius. The box
// is fully rounded with a 1px border — transparent, because the visible line
// is painted over it.
const CHIP =
  "inline-block pill-label text-primary-600 " +
  "border rule-pill [--rule-cap:17px] rounded-full px-s12 py-s3 " +
  "[--rule-line-color:var(--primary-600)] [--rule-fill-color:var(--bg)]";

export function SkillTagRow({ tags, className = "" }) {
  if (!tags || tags.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-s8 ${className}`}>
      {tags.map((tag) => (
        <span key={tag} className={CHIP}>{tag}</span>
      ))}
    </div>
  );
}
