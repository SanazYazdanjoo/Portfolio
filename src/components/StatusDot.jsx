import React from "react";

// The ping runs three times (about 3 s) and stops: anything that moves on
// its own for more than 5 s needs a pause control (WCAG 2.2.2), and a status
// dot is not worth one. The text beside it carries the meaning, not the colour.
export function StatusDot({ label, className = "" }) {
  return (
    <span
      className={`relative flex h-2 w-2 mt-1.5 shrink-0 ${className}`}
      role="img"
      aria-label={label}
    >
      <span className="animate-ping [animation-iteration-count:3] absolute inline-flex h-full w-full rule-dot bg-emerald-500 opacity-40"></span>
      <span className="relative inline-flex rule-dot h-2 w-2 bg-emerald-500"></span>
    </span>
  );
}
