// DEMO ONLY (taste.css): a slow, hand-lettered ribbon of the process line
// already on the site (profile.roleSub), between About and Work. Hidden
// unless html.taste. Decorative: the same words are in the page as text.
import React from "react";

export function ProcessRibbon({ text }) {
  if (!text) return null;
  const steps = text.split("→").map((s) => s.trim()).filter(Boolean);
  const run = (
    <span className="taste-ribbon-run">
      {steps.map((s) => (
        <React.Fragment key={s}>
          <span>{s}</span>
          <span className="taste-ribbon-star">✦</span>
        </React.Fragment>
      ))}
    </span>
  );
  return (
    <div className="taste-ribbon" aria-hidden="true">
      <div className="taste-ribbon-track">{run}{run}{run}{run}</div>
    </div>
  );
}
