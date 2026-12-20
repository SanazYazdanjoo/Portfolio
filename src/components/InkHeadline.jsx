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
      </span>
    </>
  );
}
