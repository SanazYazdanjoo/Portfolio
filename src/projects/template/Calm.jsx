// DEMO (demo/calm-case-studies): building blocks of the lighter layout.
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

/** A quiet disclosure: label + chevron, body mounted only when open. */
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
        className="no-print inline-flex items-center gap-1.5 border-0 bg-transparent p-0 text-sm font-bold text-primary-600 hover:text-primary-500 transition-colors focus-ring"
      >
        {open ? openLabel || label : label}
        <Chevron isOpen={open} className="w-3.5 h-3.5" />
      </button>
      <div id={id} hidden={!open} className="print:block">
        {open && <div className="pt-5">{children}</div>}
      </div>
    </div>
  );
}

/**
 * Prose, skim-first: the section's key sentence large, the full paragraph
 * one click away. The key sentence is the section's pull-quote when it has
 * one (already written to summarise it), otherwise its own first sentence.
 */
export function CalmProse({ text, quote, children }) {
  const { t } = useTranslation();
  if (!text) return children ?? null;
  const lead = (typeof quote === "string" && quote) || firstSentence(text);
  const leadIsWholeText = lead.length >= text.trim().length - 2;
  return (
    <>
    <div className="max-w-[62ch]">
      <p className="font-display text-lg md:text-2xl leading-snug font-semibold tracking-tight text-text">
        {lead}
      </p>
      {!leadIsWholeText && (
        <Disclosure className="mt-4" label={t("common.readMore")} openLabel={t("common.readLess")}>
          <p className="text-base md:text-lg leading-[1.75] text-text-meta">{text}</p>
        </Disclosure>
      )}
    </div>
    {children}
    </>
  );
}

/**
 * "In 30 seconds": problem → what I did → where it stands, side by side,
 * straight under the title. Each cell reuses an existing sentence.
 */
export function AtAGlance({ meta }) {
  const { t } = useTranslation();
  const cells = [
    { key: "problem", label: t("project.calm.problem"), text: meta.challengeQuote || firstSentence(meta.challenge) },
    { key: "did", label: t("project.calm.did"), text: meta.solutionQuote || firstSentence(meta.solution) },
    {
      key: "stands",
      label: t("project.calm.stands"),
      text: firstSentence(meta.results) || firstSentence(meta.outcome?.body),
    },
  ].filter((c) => c.text);
  if (cells.length < 2) return null;
  return (
    <section aria-label={t("project.calm.glance")} className="mt-12 mb-4">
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
