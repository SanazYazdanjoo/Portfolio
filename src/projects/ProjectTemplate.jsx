// Section headings follow one pattern: a border-t divider, a numbered
// kicker in primary-600, then a font-display heading in ink, matching the
// rhythm used elsewhere on the site. The process rail renders as a vertical
// numbered stepper (suits a research process better than a horizontal
// scroll rail, and reads naturally in the narrow content column below).
// Header tags render as a quiet, mid-dot-separated eyebrow line, and
// methods as a plain ink list, rather than chips. Metrics are font-display
// ink, with the kicker as the only coral accent.
//
// Layout is three tracks at xl+: a sticky section TOC, a capped-width prose
// column, and a right rail used for pull-quotes lifted out of the three
// long-form sections (Challenge/Solution/Methodology). Below xl the rail
// content simply doesn't render — it's a wide-screen enhancement, not new
// information (the same sentence already lives in the paragraph).
//
// The TOC collapses to an icon rail, and the content column's cap widens to
// match when it does — the freed 180-220px goes to the figures, which is the
// only reason to collapse a nav in the first place. The state is session-
// scoped (see template/useSessionState.js).
//
// Below md the page is a different, simpler thing: a plain document. No
// sticky bar, no scroll-spy, no scroll-progress bar, no scroll-linked
// listener, no reveal-on-scroll entrances, no shared-layout pills, no JS
// title fitting — an in-flow section index under the header, and then the
// sections, each a plain <section> (see template/CollapsibleSection.jsx).
// This is the fifth answer to "the page shakes on my phone", and the first
// that does not try to make one more piece of scroll-driven machinery
// behave inside iOS WebKit's async overflow scroller. The earlier four
// (8e6a8c4, ada7454, 64850e0, 41c1228) each removed a real cause and each
// left the page still shaking, while every screenshot of it looked fine —
// which says the trouble was never one broken frame but an alternation
// between valid ones, and the way to have no alternation is to have
// nothing on the page that can change between two frames of a scroll.
// Reader-driven motion (collapsing a section, Read more) stays; it runs
// when the reader is not scrolling.
//
// Default export is ProjectTemplate({ meta, children }). All data comes
// from src/projects/*/<slug>.data.js. This file is only the composition layer:
// each building block lives in ./template/ (one concern per file — see
// template/constants.js for the folder's naming constraints).

import { useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionMedia from "./SectionMedia";
import { HandArrow } from "../components/HandArrow";
import { useTranslation } from "../context/LanguageContext";
import { useIsMobile } from "../hooks/useIsMobile";
import { useLocalizedProfile } from "../hooks/useLocalizedProfile";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { profileData as rawProfile } from "../data/profile";
import { projects as allProjects } from "../data/projects";

import {
  SECTIONS,
  PROSE_SECTIONS,
  VERBATIM_SECTIONS,
  DEFAULT_VERBATIM_SECTION,
} from "./template/constants";
import { ClampedText } from "./template/ClampedText";
import { ContentSection } from "./template/CollapsibleSection";
import { Prose } from "./template/Prose";
import { ProcessGallerySection } from "./template/ProcessGallery";
import { ParticipantVoices } from "./template/ParticipantVoices";
import { ConceptLineage, ConceptPack } from "./template/ConceptLineage";
import { StudyDesign } from "./template/StudyDesign";
import { SidebarNav, MobileSectionIndex } from "./template/SectionNav";
import { MetricsStrip } from "./template/MetricsStrip";
import { DesignTokensPanel } from "./template/DesignTokensPanel";
import { VerbatimRail, VerbatimInline, VerbatimList } from "./template/Verbatims";
import { OutcomeBlock } from "./template/OutcomeBlock";
import { NotBuiltBlock } from "./template/NotBuiltBlock";
import { ResearchPhases } from "./template/ResearchPhases";
import { PrototypeLink } from "./template/PrototypeLink";
import { ProjectNavCard } from "./template/ProjectNavCard";
import { ProjectHeader } from "./template/ProjectHeader";
import { EvidenceChain } from "./template/EvidenceChain";
import { ProjectHero } from "./template/ProjectHero";
import { ProductHero } from "./template/ProductHero";
import { SectionBlocks } from "./template/SectionBlocks";
import { MethodologyAppendix } from "./template/MethodologyAppendix";
import { FlownTagsProvider, SkillOrbitRail, useSkillOrbit } from "./template/SkillOrbit";
import { useSectionState } from "./template/useSectionState";
import { useScrollProgress } from "./template/useScrollProgress";
import { useSessionState } from "./template/useSessionState";
import "../styles/case-study.css";
import { AtAGlance, CalmProse, Disclosure } from "./template/Calm";
import { NewTabHint } from "../components/NewTabHint";

export default function ProjectTemplate({ meta: rawMeta, children }) {
  const { t } = useTranslation();
  const mainRef = useRef(null);
  // The one switch for the phone rendering described in the header comment.
  const isMobile = useIsMobile();

  const meta = useLocalizedProfile(rawMeta);
  const profileData = useLocalizedProfile(rawProfile);

  // A project that writes `sectionBlocks` gets the numbered, product-first
  // layout: short open prose plus typed blocks per section, numbers in the
  // kickers and the contents list, and one appendix at the end.
  const blocksFor = (id) => meta.sectionBlocks?.[id];
  const numbered = !!meta.sectionBlocks;

  // The at-a-glance strip renders from whichever field is actually present,
  // rather than from a boolean. `resultsAtAGlance` is the per-project
  // override — its own title and its own items — for a case study whose
  // numbers are not study results; otherwise the strip falls back to
  // `metrics` under the default "Study at a Glance" heading. Absent both, it
  // renders nothing. This replaced a `resultsDetail` flag that was read as
  // `!== false`, i.e. opt-out: setting it to `true` did exactly what omitting
  // it did, so the flag could never actually turn the strip off for the one
  // project that set it, and a study-shaped heading sat above a set of
  // artefact counts. Presence of data is the gate now — there is no flag to
  // set truthfully and have nothing happen.
  const glance = meta.resultsAtAGlance;
  const glanceItems = glance?.items ?? meta.metrics;

  // Where participant quotes render. They are evidence, and which section
  // they are evidence *for* is a per-project judgement the data makes:
  // survey answers describing a broken process argue the Challenge, quotes
  // from a study that ran argue the Results. Unrecognised values fall back
  // rather than rendering nowhere — a typo in a data file must not silently
  // delete content, which is the whole failure mode this template keeps
  // relearning. Gated on the presence of `verbatims`, never on a flag.
  const hasVerbatims = meta.verbatims?.length > 0;
  const verbatimSection = VERBATIM_SECTIONS.includes(meta.verbatimsIn)
    ? meta.verbatimsIn
    : DEFAULT_VERBATIM_SECTION;
  const verbatimsIn = (id) => hasVerbatims && verbatimSection === id;

  // Start each fresh browsing session with the rail compact; once a reader
  // opens it, their choice still persists while they move between projects.
  const [navCollapsed, , toggleNav] = useSessionState("project-toc-collapsed", true);

  useDocumentMeta({
    title: `${meta.title} — ${profileData.name}`,
    description: meta.tagline || meta.challenge,
  });

  const activeSections = useMemo(
    () =>
      SECTIONS.filter((s) => {
        // The evidence chain under "About" already tells the
        // research → validation story in seven rows; the process gallery
        // retold it in five long steps. Keep the short one.
        if (s.id === "process" && meta.evidenceChain?.length > 0) return false;
        const value = meta[s.dataKey];
        const hasValue = Array.isArray(value) ? value.length > 0 : !!value;
        if (s.id === "prototype") {
          return hasValue || !!meta.prototypeUrl || (meta.figures?.prototype?.length > 0);
        }
        // Results carries the outcome and not-built blocks too, so it stands
        // on any of the three. Keep this in sync with the render guard below.
        if (s.id === "results") {
          return hasValue || !!meta.outcome?.body || meta.notBuilt?.items?.length > 0;
        }
        return hasValue;
      }).map((s) => {
        // Per-project title override (meta.sectionTitles, localized by
        // useLocalizedProfile) — the sidebar and pill bar read `label`.
        const label = meta.sectionTitles?.[s.id]?.label;
        return label ? { ...s, label } : s;
      }),
    [meta]
  );

  // Section kicker/heading: the per-project override wins, the site-wide
  // translation key is the default. One resolver for every section so the
  // override mechanism cannot be half-wired for some heading and not another.
  const kickerFor = (id) => meta.sectionTitles?.[id]?.kicker || t(`project.${id}.kicker`);
  const headingFor = (id) => meta.sectionTitles?.[id]?.heading || t(`project.${id}.heading`);

  const {
    activeId,
    openSections,
    toggleSection,
    navigateToSection,
    allOpen,
    toggleAllSections,
    sectionNumber,
    staggerDelayFor,
  } = useSectionState(activeSections, { spy: !isMobile });

  const { scrollProgress, scrollY } = useScrollProgress(mainRef, { enabled: !isMobile });

  // Skill pills that follow the reader into the section they evidence — see
  // template/SkillOrbit.jsx. Declared here because both ends of the flight
  // live in this tree: the header row the pills leave, and the rail track
  // they land in.
  const orbit = useSkillOrbit({
    tags: meta.tags,
    tagEvidence: meta.tagEvidence,
    activeId,
    activeSections,
    // The numbered layout opens straight into a section with evidence of its
    // own and its hero pills stay put, so there the first section floats too.
    floatInFirst: numbered,
    scrollY,
  });

  const orderedProjects = useMemo(
    () => allProjects.filter((p) => p.status !== "coming-soon"),
    []
  );
  const currentIndex = orderedProjects.findIndex((p) => p.id === meta.id);
  const rawPrev = currentIndex > 0 ? orderedProjects[currentIndex - 1] : null;
  const rawNext =
    currentIndex >= 0 && currentIndex < orderedProjects.length - 1
      ? orderedProjects[currentIndex + 1]
      : null;
  const { prev: prevProject, next: nextProject } = useLocalizedProfile({ prev: rawPrev, next: rawNext });

  const methods = meta.methods || [];
  const tags = meta.tags || [];
  const hasHeroImage = !!meta.thumbnail;

  // Research Methods + Tech Stack. Home is the Methodology section; when a
  // project has no methodology prose (the portfolio case study dropped its
  // own), the block falls back into Prototype rather than silently holding
  // data nothing renders — `methods` is required by the data contract, so
  // "no methodology" must not mean "no methods anywhere".
  const methodsAndStack =
    ((methods && methods.length > 0) || (meta.techStack && meta.techStack.length > 0)) && (
      <div className="mt-8 flex flex-col gap-6 border-l-2 rule-l pl-5">

        {/* Research Methods */}
        {methods && methods.length > 0 && (
          <div>
            <span className="block font-mono text-2xs uppercase text-text-meta mb-2">
              {t("project.meta.methods")}
            </span>
            <div className="text-sm text-text-meta leading-relaxed">
              {methods.map((m, i, arr) => (
                <span key={m.en || m}>
                  <span className="font-medium text-text-meta">{m.en || m}</span>
                  {i < arr.length - 1 && <span className="mx-2 text-text/25">·</span>}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack */}
        {meta.techStack && meta.techStack.length > 0 && (
          <div>
            <span className="block font-mono text-2xs uppercase text-text-meta mb-2">
              {t("project.methodology.techStack")}
            </span>
            <div className="text-sm text-text-meta leading-relaxed">
              {meta.techStack.map((tech, i, arr) => (
                <span key={tech}>
                  <span className="font-medium text-text-meta">{tech}</span>
                  {i < arr.length - 1 && <span className="mx-2 text-text/25">·</span>}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    );

  return (
    <div ref={mainRef} data-layout={numbered ? "numbered" : undefined} className="cs-page min-h-screen bg-bg pt-20 md:pt-24">
      {/* Scroll-progress bar — portaled to <body>, for two reasons that are
          really one. Rendered here it sat INSIDE the scroll container, and
          (a) its z-[70] only counted inside that container's own stacking
          context (`relative z-10` in App.jsx), which at the shell level is
          layer 10 entire — so the bar painted UNDERNEATH the opaque z-50
          header and was invisible on device, and (b) a position:fixed node
          inside iOS's async overflow scroller is exactly the layer type the
          engine repositions out of step with the content around it. At body
          level it is a plain viewport-fixed strip and its z-index means
          what it says.

          Not on phones. The bar is driven from a scroll listener a frame
          behind the compositor, and the phone page has no scroll-driven
          anything (header comment). */}
      {!isMobile && createPortal(
        <motion.div
          aria-hidden="true"
          className="no-print fixed top-0 left-0 right-0 h-[5px] rule-stroke bg-primary origin-left z-[70]"
          style={{ scaleX: scrollProgress }}
        />,
        document.body
      )}

      {/* No banner above the content: every case study places its
          illustration under the header at a capped width (ProjectHero
          `inline`), because a full-width banner took the whole first screen.
          The old `heroBelowHeader` flag is now the behaviour for all. */}

      {/* Content wrapper — solid bg + z-10 so it slides over the sticky banner */}
      <div className="relative z-10 w-full bg-bg pb-16 pt-8 md:pt-12">
        <div className="w-full px-4 md:px-8 max-w-wide mx-auto">
          <div className="flex items-start">
            {/* Widths are the collapse: the aside drops to a 56px rail and
                the content column's cap rises by roughly what the aside gave
                up. Hiding the nav without moving this cap would leave the
                reclaimed space empty, which is not reclaiming it. */}
            <aside
              className={`cs-rail hidden md:block shrink-0 no-print sticky top-36 self-start
                          transition-[width,padding] duration-300 ease-smooth
                          ${navCollapsed
                            ? "w-14 pr-4"
                            : "w-[180px] lg:w-[220px] pr-8 lg:pr-10"}`}
            >
              <SidebarNav sections={activeSections} activeId={activeId}
                onNavigate={navigateToSection} allOpen={allOpen} onToggleAll={toggleAllSections}
                collapsed={navCollapsed} onToggleCollapsed={toggleNav} />
            </aside>

            <div
              className={`cs-column flex-1 min-w-0 md:border-l md:rule-l md:pl-8 lg:pl-10
                          transition-[max-width] duration-300 ease-smooth
                          ${navCollapsed ? "max-w-[1280px]" : "max-w-[1060px]"}`}
              /* The reading measure travels with the collapse. Widening the
                 column while every prose block stayed pinned to 68ch only grew
                 the empty gutter to its right, which is not reclaiming space.
                 Set once here; every prose block below reads it, with 68ch
                 as the fallback so the blocks still cap when rendered alone. */
              style={{ "--measure": navCollapsed ? "88ch" : "68ch" }}
            >
              <FlownTagsProvider value={orbit.flown}>
                <ProjectHeader meta={meta} tags={tags} hero={meta.heroScreenshot ? <ProductHero meta={meta} /> : null} />
                {!numbered && <AtAGlance meta={meta} />}
                {!meta.heroScreenshot && hasHeroImage && <ProjectHero meta={meta} scrollY={scrollY} inline />}
              </FlownTagsProvider>

              {/* Phone section index — in flow, scrolls away with the header
                  (see template/SectionNav.jsx for why it is not a sticky bar). */}
              <MobileSectionIndex numbered={numbered} sections={activeSections} onNavigate={navigateToSection} />

              {/* Deliberately NOT `isolate`: isolating this subtree while it
                  overlapped the old composited pill bar made iOS composite
                  the ENTIRE article as one layer — a 17k-px tile set that
                  re-rasterized mid-scroll and showed stale ghost frames
                  ("two of everything", observed on-device). There is no bar
                  to overlap now, and below md the sections are plain
                  elements (see ContentSection), so nothing here earns a GPU
                  layer at all. */}
              <article className="min-w-0">

              {meta.about && (
                <ContentSection id="about" number={sectionNumber("about")}
                  isOpen={openSections.has("about")} onToggle={() => toggleSection("about")}
                  staggerDelayMs={staggerDelayFor("about")}
                  kicker={kickerFor("about")} heading={headingFor("about")}>
                  <CalmProse text={meta.about} />
                  {/* The research → validation chain, for the case study
                      that writes one (IBS). Data-gated; see EvidenceChain. */}
                  <EvidenceChain items={meta.evidenceChain} />
                </ContentSection>
              )}

              {/* Process gallery — replaces the hero image when present. Keep
                  this as one ternary: the two branches are alternatives for the
                  same slot, and splitting them into separate guards is how the
                  gallery branch went missing before. */}
              {meta.process && meta.process.length > 0 ? (meta.evidenceChain?.length > 0 ? null : (
                <ProcessGallerySection items={meta.process} compact={meta.processCompact} milestones={meta.milestones} number={sectionNumber("process")}
                  kicker={kickerFor("process")} heading={headingFor("process")}
                  isOpen={openSections.has("process")} onToggle={() => toggleSection("process")}
                  staggerDelayMs={staggerDelayFor("process")} />
              )) : meta.heroImage && !hasHeroImage && (
                <motion.div
                  className="photo-frame rule-frame-in text-text w-full aspect-video bg-muted mb-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <img src={meta.heroImage} alt={meta.title}
                    className="w-full h-full object-cover contrast-110" />
                </motion.div>
              )}

              {/* Challenge, Solution and Design share one anatomy — heading,
                  prose, optional pull-quote, optional figure grid — so they
                  render from PROSE_SECTIONS rather than three near-identical
                  blocks. Adding the next one is a line in constants.js plus
                  two translation keys; it cannot be half-added, which is how
                  `design` came to sit in a data file rendering nothing.
                  Verbatims slot in after the prose and before the figures for
                  whichever section the data assigns them to. */}
              {PROSE_SECTIONS.map(({ id, textKey, quoteKey, rail }) =>
                meta[textKey] ? (
                  <ContentSection key={id} id={id} number={sectionNumber(id)}
                    isOpen={openSections.has(id)} onToggle={() => toggleSection(id)}
                    staggerDelayMs={staggerDelayFor(id)}
                    kicker={kickerFor(id)} heading={headingFor(id)} keepNumber={numbered}>
                    {blocksFor(id) ? (
                      <SectionBlocks text={meta[textKey]} blocks={blocksFor(id)} meta={meta} />
                    ) : (
                    <Prose text={meta[textKey]} quote={meta[quoteKey]} rail={rail || !!meta[quoteKey]}>
                      {verbatimsIn(id) && <VerbatimList verbatims={meta.verbatims} />}
                      {/* Participant voices argue the brief, so they sit
                          with the Challenge — see template/ParticipantVoices. */}
                      {id === "challenge" && <ParticipantVoices voices={meta.participantVoices} />}
                      {/* Research numbers sit with the problem they
                          describe, when a project keeps its results strip
                          for checks made after building. */}
                      {id === "challenge" && meta.researchAtAGlance && (
                        <MetricsStrip metrics={meta.researchAtAGlance.items}
                          title={meta.researchAtAGlance.title} intro={meta.researchIntro} />
                      )}
                      <SectionMedia items={meta.figures?.[id]} />
                    </Prose>
                    )}
                  </ContentSection>
                ) : null
              )}

              {/* Concept development — the lineage from ideation to the
                  concepts the client saw, the pack each had to carry, and
                  the concept figures. Sits after the Solution it explains.
                  Gated on conceptLineage, matching SECTIONS. */}
              {meta.conceptLineage?.length > 0 && (
                <ContentSection id="concepts" number={sectionNumber("concepts")}
                  isOpen={openSections.has("concepts")} onToggle={() => toggleSection("concepts")}
                  staggerDelayMs={staggerDelayFor("concepts")}
                  kicker={kickerFor("concepts")} heading={headingFor("concepts")}>
                  <ConceptLineage lineage={meta.conceptLineage} />
                  <ConceptPack items={meta.conceptPack} />
                  <SectionMedia items={meta.figures?.concepts} />
                </ContentSection>
              )}

              {/* Design System — an intro paragraph over a compact token
                  panel whose values resolve from the live stylesheet, not
                  from a copy (see template/DesignTokensPanel.jsx). Sits
                  between the prose sections and Prototype to match its
                  position in SECTIONS. */}
              {meta.designSystem && (
                <ContentSection id="designSystem" number={sectionNumber("designSystem")}
                  isOpen={openSections.has("designSystem")} onToggle={() => toggleSection("designSystem")}
                  staggerDelayMs={staggerDelayFor("designSystem")}
                  kicker={kickerFor("designSystem")} heading={headingFor("designSystem")}>
                  <Prose text={meta.designSystem}>
                    <DesignTokensPanel />
                    {/* Data-gated: only a project that supplies
                        designSystemUrl gets this link, so the other case
                        studies' Design System sections are untouched.
                        Deliberately the inline-link treatment (coral +
                        drawn hairline), not the gold PrototypeLink — that
                        mark is once-per-page and the prototype link one
                        section below already spends it. */}
                    {meta.designSystemUrl && (
                      <a
                        href={meta.designSystemUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 rule-underline hover:text-primary-500 transition-colors focus-ring"
                      >
                        {t("project.designSystem.figmaLink")}
                        <HandArrow direction="up-right" className="w-3.5 h-3.5" />
                        <NewTabHint />
                      </a>
                    )}
                  </Prose>
                </ContentSection>
              )}

              {(meta.prototype || meta.prototypeUrl || (meta.figures?.prototype?.length > 0)) && (
                <ContentSection id="prototype" number={sectionNumber("prototype")}
                  isOpen={openSections.has("prototype")} onToggle={() => toggleSection("prototype")}
                  staggerDelayMs={staggerDelayFor("prototype")}
                  kicker={kickerFor("prototype")} heading={headingFor("prototype")} keepNumber={numbered}>
                  {blocksFor("prototype") ? (
                    <SectionBlocks text={meta.prototype} blocks={blocksFor("prototype")} meta={meta} />
                  ) : (
                  <>
                  {meta.prototype && <CalmProse text={meta.prototype} defaultOpen={meta.openProse?.includes("prototype")} />}

                  {meta.prototypeUrl && (
                    <PrototypeLink
                      href={meta.prototypeUrl}
                      label={meta.prototypeUrlLabel || t("project.prototype.openLink")}
                    />
                  )}

                  <SectionMedia items={meta.figures?.prototype} />

                  {/* Fallback home for Methods + Tech Stack when there is no
                      Methodology section to carry them (see methodsAndStack). */}
                  {!meta.methodology && methodsAndStack}
                  </>
                  )}
                </ContentSection>
              )}

              {/* Accessibility statement — prose only, same anatomy as the
                  other sections. Position matches its SECTIONS entry:
                  after Prototype, before Methodology/Results. */}
              {meta.accessibility && (
                <ContentSection id="accessibility" number={sectionNumber("accessibility")}
                  isOpen={openSections.has("accessibility")} onToggle={() => toggleSection("accessibility")}
                  staggerDelayMs={staggerDelayFor("accessibility")}
                  kicker={kickerFor("accessibility")} heading={headingFor("accessibility")}>
                  <Prose text={meta.accessibility} />
                </ContentSection>
              )}

              {meta.methodology && (
                <ContentSection id="methodology" number={sectionNumber("methodology")}
                  isOpen={openSections.has("methodology")} onToggle={() => toggleSection("methodology")}
                  staggerDelayMs={staggerDelayFor("methodology")}
                  kicker={kickerFor("methodology")} heading={headingFor("methodology")}>
                  <Prose text={meta.methodology} quote={meta.methodologyQuote} rail>
                    <SectionMedia items={meta.figures?.methodology} />

                    {/* Study design record — plans, instrument, pilots,
                        models, landscapes. Takes the raw entries for the
                        two lists that carry status/owner beside their
                        bilingual text (see template/StudyDesign.jsx). */}
                    {(() => {
                      const detail = (
                        <>
                          <StudyDesign
                            studyPlans={rawMeta.studyPlans}
                            surveySections={meta.surveySections}
                            pilots={meta.pilots}
                            models={rawMeta.contextualDesignModels}
                            competitiveReview={meta.competitiveReview}
                          />
                          {methodsAndStack}
                        </>
                      );
                      return (
                        <Disclosure className="mt-10" label={t("project.calm.methodsDetail")}>
                          {detail}
                        </Disclosure>
                      );
                    })()}

                  </Prose>
                </ContentSection>
              )}

              {(meta.results || meta.outcome?.body || meta.notBuilt?.items?.length > 0) && (
                <ContentSection id="results" number={sectionNumber("results")}
                  isOpen={openSections.has("results")} onToggle={() => toggleSection("results")}
                  staggerDelayMs={staggerDelayFor("results")}
                  kicker={kickerFor("results")} heading={headingFor("results")} keepNumber={numbered}>
                  {blocksFor("results") ? (
                    <SectionBlocks text={meta.results} blocks={blocksFor("results")} meta={meta} />
                  ) : (
                  <>
                  {/* `metrics` always stays in the data even when the strip here
                      renders from `resultsAtAGlance` instead — the project card
                      reads `metrics` for its own "Impact at a glance" row. The
                      two surfaces are allowed to show different numbers: the
                      card counts artefacts, this strip reports measurements. */}
                  <div className={verbatimsIn("results") ? "xl:grid xl:grid-cols-[1fr_240px] xl:gap-10 items-start" : ""}>
                    <div className="max-w-measure transition-[max-width] duration-300 ease-smooth">
                      {/* Gated on the items the strip below actually renders,
                          not on `metrics`, so the notice can never describe a
                          strip the reader isn't looking at. */}
                      {glanceItems?.some((m) => m.pending) && (
                        <p className="mb-6 border-l-2 rule-l pl-4 text-sm text-text-meta leading-relaxed">
                          {t("project.results.pendingNotice")}
                        </p>
                      )}
                      {meta.results && <CalmProse text={meta.results} defaultOpen={meta.openProse?.includes("results")} />}
                      <SectionMedia items={meta.figures?.results} />

                      <MetricsStrip metrics={glanceItems} title={glance?.title}
                        intro={meta.metricsIntro} />

                      {verbatimsIn("results") && <VerbatimInline verbatims={meta.verbatims} />}
                    </div>
                    {verbatimsIn("results") && <VerbatimRail verbatims={meta.verbatims} />}
                  </div>

                  {/* Limits first, then outcome: what was deliberately not
                      built qualifies the results above it, and reads as a
                      caveat rather than an afterthought when it precedes the
                      closing outcome rather than trailing it. */}
                  <NotBuiltBlock notBuilt={meta.notBuilt} />

                  <OutcomeBlock outcome={meta.outcome} />
                  </>
                  )}
                </ContentSection>
              )}

              {meta.limitations?.length > 0 && (
                <ContentSection id="limitations" number={sectionNumber("limitations")}
                  isOpen={openSections.has("limitations")} onToggle={() => toggleSection("limitations")}
                  staggerDelayMs={staggerDelayFor("limitations")}
                  kicker={kickerFor("limitations")} heading={headingFor("limitations")}>
                  {/* A short closing list renders in full: behind "Read more" a
                      visitor saw only its first bullet, and the next steps the
                      list ends on — the point of ending there — were folded
                      away. Long lists still clamp. */}
                  {(() => {
                    const list = (
                      <ul className="flex list-disc flex-col gap-3 pl-5 text-lg leading-[1.7] text-text marker:text-primary-500">
                        {meta.limitations.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    );
                    return meta.limitations.length <= 5 ? (
                      <div className="max-w-measure transition-[max-width] duration-300 ease-smooth">{list}</div>
                    ) : (
                      <ClampedText className="max-w-measure transition-[max-width] duration-300 ease-smooth">{list}</ClampedText>
                    );
                  })()}
                </ContentSection>
              )}

              {meta.implications && (
                <ContentSection id="implications" number={sectionNumber("implications")}
                  isOpen={openSections.has("implications")} onToggle={() => toggleSection("implications")}
                  staggerDelayMs={staggerDelayFor("implications")}
                  kicker={kickerFor("implications")} heading={headingFor("implications")}>
                  <ClampedText className="max-w-measure transition-[max-width] duration-300 ease-smooth">
                    <p className="text-lg leading-[1.7] text-text">
                      {meta.implications}
                    </p>
                  </ClampedText>
                </ContentSection>
              )}

              {meta.phases && meta.phases.length > 0 && (
                <ResearchPhases
                  phases={meta.phases}
                  intro={meta.phasesIntro}
                  number={sectionNumber("phases")}
                  isOpen={openSections.has("phases")}
                  onToggle={() => toggleSection("phases")}
                  staggerDelayMs={staggerDelayFor("phases")}
                />
              )}

              {meta.conclusion && (
                <ContentSection id="conclusion" number={sectionNumber("conclusion")}
                  isOpen={openSections.has("conclusion")} onToggle={() => toggleSection("conclusion")}
                  staggerDelayMs={staggerDelayFor("conclusion")}
                  kicker={kickerFor("conclusion")} heading={headingFor("conclusion")}>
                  <SectionMedia items={meta.conclusion} />
                </ContentSection>
              )}

              <MethodologyAppendix meta={meta} />

              {/* Escape hatch for per-project custom content */}
              {children}

              {/* Prev / next — lateral navigation instead of a dead end */}
              {(prevProject || nextProject) && (
                <nav
                  aria-label={t("project.nav.label")}
                  className="pt-10 mt-10 border-t rule-t grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {prevProject ? <ProjectNavCard project={prevProject} direction="prev" /> : <div aria-hidden="true" />}
                  {nextProject && <ProjectNavCard project={nextProject} direction="next" />}
                </nav>
              )}

              {/* Footer back link */}
              <div className="pt-10 border-t rule-t">
                <Link
                  to="/projects"
                  className="inline-flex min-h-[24px] items-center gap-2 text-2xs font-black uppercase
                             text-text-meta hover:text-primary-600
                             transition-colors duration-200 group focus-ring"
                >
                  <HandArrow direction="back" className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform" />
                  {t("project.footer.back")}
                </Link>
              </div>

              </article>
            </div>

            {/* Third track: the skill orbit. Only above 2xl, where the
                gutter to the right of the capped prose column is actually
                free — see template/SkillOrbit.jsx for why it is not an xl
                feature. */}
            <SkillOrbitRail pills={orbit.pills} enabled={orbit.enabled} />
          </div>
        </div>
      </div>
    </div>
  );
}
