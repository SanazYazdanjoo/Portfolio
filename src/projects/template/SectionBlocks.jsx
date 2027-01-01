// A section body made of typed blocks, for a case study that writes
// `sectionBlocks` (keyed by section id) instead of one long paragraph per
// section. The prose is short and always open: there is no "Read more" in
// this layout. Detail a first-pass reader does not need goes into a `fold`
// beside the point it supports, or to the MethodologyAppendix at the end.
//
// Block types: figures, showcase (figures on a full-width dark band), quotes, stats, decision, pairs, profiles, palette, columns, facts,
// skills, chain, prose, fold (other blocks behind one labelled toggle). An unknown type throws in tests (projects.test.js)
// rather than rendering nothing.

import { useId } from "react";
import { Link } from "react-router-dom";
import SectionMedia from "../SectionMedia";
import { useTranslation } from "../../context/LanguageContext";
import { HandArrow } from "../../components/HandArrow";
import { NewTabHint } from "../../components/NewTabHint";
import { getSkillFilterHref } from "../../utils/skillEvidence";
import { Disclosure, firstSentence } from "./Calm";
import { EvidenceChain } from "./EvidenceChain";
import { MetricsStrip } from "./MetricsStrip";
import { ProfilesBlock } from "./ProfilesBlock";
import { VerbatimList } from "./Verbatims";

/** Lead sentence a step larger in regular weight, the rest right below it, nothing folded away. */
export function OpenProse({ text }) {
  if (!text) return null;
  const lead = firstSentence(text);
  const rest = text.trim().slice(lead.length).trim();
  return (
    <p className="max-w-[62ch]">
      <span className="cs-lead block text-lg font-normal leading-relaxed text-text">
        {lead}
      </span>
      {rest && (
        <>
          {" "}
          <span className="mt-4 block text-base leading-[1.7] text-text-meta">{rest}</span>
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
            <dt className="cs-label">{t("project.blocks.evidence")}</dt>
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
            <dt className="cs-label">{t("project.blocks.decision")}</dt>
            <dd className="m-0 text-base leading-relaxed text-text">{block.decision}</dd>
          </div>
          {block.open && (
            <div>
              <dt className="cs-label">{t("project.blocks.open")}</dt>
              <dd className="m-0 text-base leading-relaxed text-text-meta">{block.open}</dd>
            </div>
          )}
        </dl>
      </div>
      {block.figures?.length > 0 && (
        <div className={`cs-decision-media ${block.layout === "stacked" ? "cs-stage" : ""}`}>
          <SectionMedia items={block.figures} flat />
        </div>
      )}
    </article>
  );
}

// Before/after pairs: two pictures side by side at a readable size, with what
// changed and what is still open in text, not inside the picture.
function PairsBlock({ block }) {
  const { t } = useTranslation();
  return (
    <div>
      <BlockTitle>{block.title}</BlockTitle>
      {block.text && <p className="m-0 max-w-[62ch] text-base leading-relaxed text-text-meta">{block.text}</p>}
      {block.pairs.map((pair) => (
        <section key={pair.title} className="cs-pair" aria-label={pair.title}>
          <h4 className="m-0 mb-2 font-display text-lg font-extrabold tracking-tight text-text">{pair.title}</h4>
          <p className="m-0 max-w-[68ch] text-base leading-relaxed text-text">{pair.text}</p>
          {pair.open && (
            <p className="m-0 mt-2 max-w-[68ch] text-base leading-relaxed text-text-meta">
              <strong className="font-bold text-text">{t("project.blocks.open")}:</strong> {pair.open}
            </p>
          )}
          <SectionMedia items={pair.figures} flat />
        </section>
      ))}
      {block.link && (
        <a
          href={block.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="no-print mt-8 inline-flex items-center gap-1 text-sm font-bold text-primary-600 hover:text-primary-500 focus-ring"
        >
          {block.link.label}
          <HandArrow direction="up-right" className="h-3 w-3" />
          <NewTabHint />
        </a>
      )}
    </div>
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
            <p className="cs-label m-0">{group.title}</p>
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
      {/* Two lists sit side by side. Three or more become full-width rows,
          heading left and list right, so no list is squeezed into a third
          of the column. */}
      <div className={block.columns.length > 2 ? "cs-list-rows" : "grid gap-10 md:grid-cols-2"}>
        {block.columns.map((col) => (
          <div key={col.title}>
            <h4 className="cs-label m-0 mb-3">{col.title}</h4>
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
    <dl className="m-0">
      {block.items.map((item) => (
        <div key={item.label} className="cs-fact">
          <dt className="cs-label">{item.label}</dt>
          <dd className="m-0 max-w-[70ch] text-base leading-relaxed text-text-meta">
            {Array.isArray(item.value) ? item.value.join(" · ") : item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// The full skill list as one quiet line of text, set like the tech-stack row.
// The header shows the core ones as chips; each skill here keeps its link into
// the Projects skill filter.
function SkillsBlock({ block, tags = [] }) {
  return (
    <div className="cs-fact">
      <h3 className="cs-label m-0">{block.title}</h3>
      <ul className="cs-dot-list">
        {tags.map((tag) => {
          const href = getSkillFilterHref(tag);
          return (
            <li key={tag}>
              {href ? <Link to={href} className="focus-ring">{tag}</Link> : <span>{tag}</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FoldBlock({ block, meta }) {
  return (
    <Disclosure label={block.label} className="cs-fold">
      <BlockList blocks={block.blocks} meta={meta} />
    </Disclosure>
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
  showcase: ({ block }) => <div className="cs-showcase"><SectionMedia items={block.figures} flat /></div>,
  quotes: ({ meta }) => <VerbatimList verbatims={meta.verbatims} />,
  stats: ({ block }) => <MetricsStrip metrics={block.items} title={block.title} intro={block.intro} soft />,
  decision: DecisionBlock,
  pairs: PairsBlock,
  profiles: ProfilesBlock,
  palette: PaletteBlock,
  columns: ColumnsBlock,
  facts: FactsBlock,
  skills: ({ block, meta }) => <SkillsBlock block={block} tags={meta.tags} />,
  chain: ({ meta }) => <EvidenceChain items={meta.evidenceChain} numbered={false} />,
  fold: FoldBlock,
};

function BlockList({ blocks, meta }) {
  return blocks.map((block, i) => {
    const Block = RENDERERS[block.type];
    if (!Block) throw new Error(`SectionBlocks: unknown block type "${block.type}"`);
    return (
      <div key={i} className="cs-block" data-block={block.type}>
        <Block block={block} meta={meta} />
      </div>
    );
  });
}

export function SectionBlocks({ text, blocks, meta }) {
  return (
    <div className="cs-blocks">
      <OpenProse text={text} />
      <BlockList blocks={blocks} meta={meta} />
    </div>
  );
}
