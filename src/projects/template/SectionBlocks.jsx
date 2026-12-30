// A section body made of typed blocks, for a case study that writes
// `sectionBlocks` (keyed by section id) instead of one long paragraph per
// section. The prose is short and always open: there is no "Read more" in
// this layout. Everything a first-pass reader does not need goes to the one
// MethodologyAppendix at the end of the page.
//
// Block types: figures, quotes, stats, decision, palette, columns, facts,
// skills, chain, prose. An unknown type throws in tests (projects.test.js)
// rather than rendering nothing.

import { useId } from "react";
import { Link } from "react-router-dom";
import SectionMedia from "../SectionMedia";
import { Badge } from "../../components/Badge";
import { useTranslation } from "../../context/LanguageContext";
import { getSkillFilterHref } from "../../utils/skillEvidence";
import { firstSentence } from "./Calm";
import { EvidenceChain } from "./EvidenceChain";
import { MetricsStrip } from "./MetricsStrip";
import { VerbatimList } from "./Verbatims";

/** Key sentence large, the rest right below it, nothing folded away. */
export function OpenProse({ text }) {
  if (!text) return null;
  const lead = firstSentence(text);
  const rest = text.trim().slice(lead.length).trim();
  return (
    <p className="max-w-[62ch]">
      <span className="block font-display text-lg font-semibold leading-snug tracking-tight text-text md:text-2xl">
        {lead}
      </span>
      {rest && (
        <>
          {" "}
          <span className="mt-4 block text-base leading-[1.7] text-text-meta md:text-lg">{rest}</span>
        </>
      )}
    </p>
  );
}

function BlockTitle({ children }) {
  if (!children) return null;
  return (
    <h3 className="m-0 mb-3 font-display text-xl font-extrabold tracking-tight text-text">{children}</h3>
  );
}

function DecisionBlock({ block }) {
  const { t } = useTranslation();
  const titleId = useId();
  const { finding, quote } = block;
  return (
    <article className="cs-decision" data-layout={block.layout || "beside"} aria-labelledby={titleId}>
      <div className="cs-decision-text">
        <h3 id={titleId} className="m-0 mb-6 font-display text-2xl font-extrabold leading-tight tracking-tight text-text">
          {block.title}
        </h3>
        <dl className="m-0 flex flex-col gap-5">
          <div>
            <dt className="cs-hand-label">{t("project.blocks.evidence")}</dt>
            <dd className="m-0 text-base leading-relaxed text-text-meta">
              {finding.count && <strong className="mr-1.5 font-display text-xl font-extrabold text-text">{finding.count}</strong>}
              {finding.text}
            </dd>
          </div>
          {quote && (
            <div>
              <dt className="sr-only">{t("project.results.verbatim")}</dt>
              <dd className="m-0">
                <VerbatimList verbatims={[quote]} />
              </dd>
            </div>
          )}
          <div>
            <dt className="cs-hand-label">{t("project.blocks.decision")}</dt>
            <dd className="m-0 text-base leading-relaxed text-text">{block.decision}</dd>
          </div>
          {block.open && (
            <div>
              <dt className="cs-hand-label">{t("project.blocks.open")}</dt>
              <dd className="m-0 text-base leading-relaxed text-text-meta">{block.open}</dd>
            </div>
          )}
        </dl>
      </div>
      <div className="cs-decision-media">
        <SectionMedia items={block.figures} flat />
      </div>
    </article>
  );
}

// Lane colours of the research map above, what each became in the interface
// below. The colour never stands alone: every swatch has its name beside it
// (WCAG 1.4.1), and names sit on the page ground because white fails 4.5:1
// on two of the lane fills.
function PaletteBlock({ block }) {
  return (
    <div className="cs-palette">
      <BlockTitle>{block.title}</BlockTitle>
      {block.text && <p className="m-0 mb-6 max-w-[62ch] text-base leading-relaxed text-text-meta">{block.text}</p>}
      <div className="grid gap-8 md:grid-cols-2">
        {block.groups.map((group) => (
          <div key={group.title} className={group.wide ? "md:col-span-2" : undefined}>
            <p className="cs-hand-label m-0">{group.title}</p>
            <ul className={`cs-swatches ${group.wide ? "cs-swatches--lanes" : ""}`}>
              {group.items.map((item) => (
                <li key={item.name}>
                  {item.ink ? (
                    <span className="cs-state" style={{ background: item.color, color: item.ink, borderColor: item.ink }}>
                      {item.name}
                    </span>
                  ) : (
                    <>
                      <span aria-hidden="true" className="cs-swatch" style={{ background: item.color }} />
                      <span className="text-sm font-semibold text-text">{item.name}</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function ColumnsBlock({ block }) {
  return (
    <div>
      <BlockTitle>{block.title}</BlockTitle>
      {block.text && <p className="m-0 mb-6 max-w-[62ch] text-base leading-relaxed text-text-meta">{block.text}</p>}
      <div className={`grid gap-10 ${block.columns.length > 2 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
        {block.columns.map((col) => (
          <div key={col.title}>
            <h4 className="cs-hand-label m-0 mb-2">{col.title}</h4>
            <ul className="m-0 flex list-disc flex-col gap-2.5 pl-5 text-base leading-relaxed text-text-meta marker:text-primary-500">
              {col.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function FactsBlock({ block }) {
  return (
    <dl className="m-0 border-t rule-t">
      {block.items.map((item) => (
        <div key={item.label} className="grid grid-cols-1 gap-1 border-b rule-b py-4 sm:grid-cols-[180px_1fr] sm:gap-4">
          <dt className="cs-hand-label">{item.label}</dt>
          <dd className="m-0 max-w-[70ch] text-sm leading-relaxed text-text-meta">
            {Array.isArray(item.value) ? item.value.join(" · ") : item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// The full skill list: the header shows the core ones, this keeps the rest on the page
// with their links into the Projects skill filter.
function SkillsBlock({ block, tags = [] }) {
  return (
    <div>
      <BlockTitle>{block.title}</BlockTitle>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {tags.map((tag) => {
          const href = getSkillFilterHref(tag);
          return (
            <li key={tag}>
              {href ? (
                <Link to={href} className="inline-block rounded-full focus-ring"><Badge tone="accent">{tag}</Badge></Link>
              ) : <Badge tone="accent">{tag}</Badge>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const RENDERERS = {
  prose: ({ block }) => (
    <div>
      <BlockTitle>{block.title}</BlockTitle>
      <p className="m-0 max-w-[68ch] text-base leading-relaxed text-text-meta">{block.text}</p>
    </div>
  ),
  figures: ({ block }) => <SectionMedia items={block.figures} flat />,
  quotes: ({ meta }) => <VerbatimList verbatims={meta.verbatims} />,
  stats: ({ block }) => <MetricsStrip metrics={block.items} title={block.title} intro={block.intro} />,
  decision: DecisionBlock,
  palette: PaletteBlock,
  columns: ColumnsBlock,
  facts: FactsBlock,
  skills: ({ block, meta }) => <SkillsBlock block={block} tags={meta.tags} />,
  chain: ({ meta }) => <EvidenceChain items={meta.evidenceChain} numbered={false} />,
};

export function SectionBlocks({ text, blocks, meta }) {
  return (
    <div className="cs-blocks">
      <OpenProse text={text} />
      {blocks.map((block, i) => {
        const Block = RENDERERS[block.type];
        if (!Block) throw new Error(`SectionBlocks: unknown block type "${block.type}"`);
        return (
          <div key={i} className="cs-block" data-block={block.type}>
            <Block block={block} meta={meta} />
          </div>
        );
      })}
    </div>
  );
}
