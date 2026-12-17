// The hero headline, split into words for the ink-in entrance (each word
// settles in from a blur, staggered by --i), with the last two words carrying
// the hand-drawn underline that writes itself once the headline has landed.
// The text itself is unchanged: the spans only carry animation, so screen
// readers and crawlers read the same sentence. Styles: motion-effects.css.
import React from "react";

export function InkHeadline({ text }) {
  if (typeof text !== "string") return text ?? null;
  const words = text.split(/\s+/).filter(Boolean);
  const tailFrom = Math.max(0, words.length - 2);
  const word = (w, i) => (
    <span key={i} className="fx-word" style={{ "--i": i }}>
      {w}
    </span>
  );
  const head = words.slice(0, tailFrom);
  const tail = words.slice(tailFrom);
  return (
    <>
      {head.map((w, i) => (
        <React.Fragment key={i}>
          {word(w, i)}{" "}
        </React.Fragment>
      ))}
      <span className="fx-underline-host" style={{ "--n": words.length }}>
        {tail.map((w, i) => (
          <React.Fragment key={i}>
            {word(w, tailFrom + i)}
            {i < tail.length - 1 ? " " : null}
          </React.Fragment>
        ))}
        <svg
          className="fx-scribble"
          viewBox="0 0 300 20"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M3 13.5c38-4.6 83-7.4 129-7.9 46-.4 92 1.6 132 4.6 10 .8 22 2.1 33 3.4M58 17.2c44-3.2 101-4 160-2.1"
            pathLength="1"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </>
  );
}
