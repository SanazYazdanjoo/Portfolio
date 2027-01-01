// Building blocks of the skim-first case-study layout.
// Nothing here writes new copy: every visible sentence is lifted from the
// case study's own data (a pull-quote or the first sentence of a section).
import { useId, useState } from "react";
import { useTranslation } from "../../context/LanguageContext";
import { Chevron } from "./Chevron";

export function firstSentence(text) {
  if (typeof text !== "string") return "";
  const match = text.match(/^.*?[.!?](?=\s|$)/);
  return (match ? match[0] : text).trim();
}

/** A quiet disclosure: label + chevron over a body that stays in the DOM. */
export function Disclosure({ label, openLabel, children, className = "" }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="no-print inline-flex min-h-[24px] items-center gap-1.5 border-0 bg-transparent p-0 text-left text-sm font-bold text-primary-600 hover:text-primary-500 transition-colors focus-ring"
      >
        {open ? openLabel || label : label}
        <Chevron isOpen={open} className="w-3.5 h-3.5" />
      </button>
      {/* Always in the DOM (hidden, not unmounted) so the full text stays
          in the prerendered HTML for search engines and print. */}
      <div id={id} hidden={!open} className="pt-5 print:!block">
        {children}
      </div>
    </div>
  );
}

/**
 * Prose, skim-first: the section's key sentence large, the full paragraph
 * one click away. The key sentence is the section's pull-quote when it has
 * one (already written to summarise it), otherwise its own first sentence.
 */
export function CalmProse({ text, quote, defaultOpen = false, children }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(defaultOpen);
  const restId = useId();
  if (!text) return children ?? null;
  const hasQuote = typeof quote === "string" && quote.length > 0;
  const lead = hasQuote ? quote : firstSentence(text);
  // When the lead is the paragraph's own first sentence, the paragraph stays
  // one <p> (lead + the rest), so "Read more" shows only what follows and
  // nothing is read twice. A separate pull-quote lead sits above the whole
  // paragraph instead. Either way the full text stays in the DOM.
  const rest = hasQuote ? text : text.trim().slice(lead.length).trim();
  const leadClass = "block font-display text-lg md:text-2xl leading-snug font-semibold tracking-tight text-text";
  // The display utility must follow `open`: a static `block` would beat the
  // [hidden] attribute's display:none and show the text while "closed".
  const restClass = `${open ? "block" : "hidden"} mt-4 text-base md:text-lg leading-[1.75] font-normal text-text-meta print:!block`;
  return (
    <div className="cs-prose">
      <div className="cs-text max-w-[62ch]">
        {hasQuote ? (
          <>
            <p className={leadClass}>{lead}</p>
            <p id={restId} hidden={!open} className={restClass}>{text}</p>
          </>
        ) : (
          <p>
            <span className={leadClass}>{lead}</span>{rest && " "}
            {rest && <span id={restId} hidden={!open} className={restClass}>{rest}</span>}
          </p>
        )}
        {rest && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={restId}
            onClick={() => setOpen((v) => !v)}
            className="no-print mt-4 inline-flex min-h-[24px] items-center gap-1.5 border-0 bg-transparent p-0 text-left text-sm font-bold text-primary-600 hover:text-primary-500 transition-colors focus-ring"
          >
            {open ? t("common.readLess") : t("common.readMore")}
            <Chevron isOpen={open} className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

/**
 * "In 30 seconds": problem → what I did → where it stands, side by side,
 * straight under the title. Each cell reuses an existing sentence.
 */
export function AtAGlance({ meta }) {
  const { t } = useTranslation();
  const cells = [
    { key: "problem", label: t("project.calm.problem"), text: meta.glance?.problem || meta.challengeQuote || firstSentence(meta.challenge) },
    { key: "did", label: t("project.calm.did"), text: meta.glance?.did || meta.solutionQuote || firstSentence(meta.solution) },
    {
      key: "stands",
      label: t("project.calm.stands"),
      text: meta.glance?.stands || firstSentence(meta.results) || firstSentence(meta.outcome?.body),
    },
  ].filter((c) => c.text);
  if (cells.length < 2) return null;
  return (
    <section aria-label={t("project.calm.glance")} className="cs-glance mt-12 mb-4">
      <p className="mb-4 font-mono text-2xs uppercase text-text-meta">{t("project.calm.glance")}</p>
      <div className="grid gap-4 md:grid-cols-3">
        {cells.map((c) => (
          <div key={c.key} className="rounded-2xl bg-muted/50 p-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-primary-600">{c.label}</p>
            <p className="text-base leading-relaxed text-text">{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
