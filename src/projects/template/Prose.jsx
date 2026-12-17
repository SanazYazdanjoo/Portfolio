import { CalmProse } from "./Calm";

// Long-form prose, skim-first: the section's key sentence large and the full
// paragraph one click away (see CalmProse). `rail` is accepted for call-site
// compatibility; the right-rail pull-quote was dropped because it repeated
// the lead sentence a reader had just seen.
// eslint-disable-next-line no-unused-vars
export function Prose({ text, quote, rail, children }) {
  return <CalmProse text={text} quote={quote === false ? undefined : quote}>{children}</CalmProse>;
}
