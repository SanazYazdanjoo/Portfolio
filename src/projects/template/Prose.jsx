import { ClampedText } from "./ClampedText";
import { useIsCalm } from "./layoutMode";
import { CalmProse } from "./Calm";

// Right-rail pull-quote. Hidden below xl — the rail is a wide-screen
// enhancement, not new information.
function PullQuote({ text }) {
  if (!text) return null;
  return (
    <blockquote className="hidden xl:block border-l-2 rule-edge-l [--rule-line-color:var(--primary-600)] pl-5 pt-1">
      <p className="font-hand text-quote leading-snug text-text-meta">{text}</p>
    </blockquote>
  );
}

// Long-form prose wrapper: caps the reading measure, and — for the three
// sections that get one — sets a lead-sentence pull-quote beside it in the
// right rail once the viewport is wide enough to hold three tracks.
export function Prose({ text, quote, rail: railProp, children }) {
  const calm = useIsCalm();
  if (calm) return <CalmProse text={text} quote={quote}>{children}</CalmProse>;
  // `quote: false` in the data turns the margin note off: the lifted lead
  // sentence below repeats the paragraph's own first line word for word,
  // which reads as clutter where the section has no distinct takeaway
  // (gaze case study, 2026-11-25). The prose then takes the full column.
  const rail = railProp && quote !== false;
  // Older data files set no explicit `quote` — lift the lead sentence instead.
  let resolvedQuote = quote;
  if (!resolvedQuote && typeof text === "string" && rail) {
    const match = text.match(/^.*?[.!?](?=\s|$)/);
    const sentence = (match ? match[0] : text).trim();
    resolvedQuote = sentence.length > text.length * 0.85 ? "" : sentence;
  }

  return (
    <div className={rail ? "xl:grid xl:grid-cols-[1fr_240px] xl:gap-10 items-start" : ""}>
      <div className="max-w-measure transition-[max-width] duration-300 ease-smooth">
        <ClampedText>
          <p className="text-lg leading-[1.7] text-text">{text}</p>
        </ClampedText>
        {children}
      </div>
      {rail && <PullQuote text={resolvedQuote} />}
    </div>
  );
}
