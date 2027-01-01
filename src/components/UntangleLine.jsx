// One ink line above Core expertise: it starts in loose loops around paper
// forms and open questions, relaxes, and ends as a straight line into a ticked box. Its three
// stretches sit over the three expertise columns.
//
// The ink is a filled ribbon, like every drawn mark on the site. To draw it
// on, each ribbon is masked by its own centreline and .ink-draw in theme.css
// animates that centreline's dash. Decoration only, so aria-hidden.
//
// Phones get their own, shorter drawing, because the wide one scaled down
// would thin the ink to nothing.

import React, { useId } from "react";
import { useInViewReveal, revealClass } from "../hooks/useReveal";
import { UNTANGLE } from "./untangleLine.paths";

function Stroke({ stroke, id, delay, duration }) {
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
        <path
          pathLength="1"
          d={stroke.line}
          style={{ "--reveal-delay": `${delay}s`, "--reveal-dur": `${duration}s` }}
        />
      </mask>
      <path d={stroke.ink} fill="currentColor" mask={`url(#${id})`} />
    </>
  );
}

function Drawing({ art, id, className }) {
  const [ref, inView] = useInViewReveal({ amount: 0.6, margin: "0px" });
  return (
    <svg
      ref={ref}
      viewBox={art.viewBox}
      fill="none"
      aria-hidden="true"
      className={`${revealClass(inView, "ink-draw")} w-full h-auto text-text ${className}`}
    >
      {art.paper.map((s, i) => (
        <Stroke key={i} stroke={s} id={`${id}-p${i}`} delay={0.06 * i} duration={0.45} />
      ))}
      {art.marks.map((s, i) => (
        <Stroke key={i} stroke={s} id={`${id}-m${i}`} delay={0.9 + 0.2 * i} duration={0.3} />
      ))}
      <Stroke stroke={art.line} id={`${id}-l`} delay={0.35} duration={2.4} />
      <Stroke stroke={art.box} id={`${id}-b`} delay={2.5} duration={0.45} />
      <g className="text-primary">
        <Stroke stroke={art.tick} id={`${id}-t`} delay={2.95} duration={0.25} />
      </g>
    </svg>
  );
}

export function UntangleLine() {
  const id = useId().replace(/:/g, "");
  return (
    <div className="no-print">
      <Drawing art={UNTANGLE.wide} id={`${id}w`} className="hidden md:block" />
      <Drawing art={UNTANGLE.narrow} id={`${id}n`} className="md:hidden" />
    </div>
  );
}
