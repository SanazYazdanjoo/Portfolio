import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";
import { useTranslation } from "../context/LanguageContext";
import { imageDims } from "../utils/imageDims";
import { NeedsInputMarker } from "../components/NeedsInputMarker";
import { HandArrow } from "../components/HandArrow";
import { HandClose } from "../components/HandIcons";
import { isNeedsInput } from "../data/needsInput";
import { Disclosure } from "./template/Calm";
import { NewTabHint } from "../components/NewTabHint";

function EmbedMedia({ figure, prefersReducedMotion }) {
  const { t } = useTranslation();
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  const slowAfterMs = figure.slowAfterMs ?? 7000;

  useEffect(() => {
    if (loaded) return undefined;

    const timeoutId = window.setTimeout(() => {
      setSlow(true);
    }, slowAfterMs);

    return () => window.clearTimeout(timeoutId);
  }, [loaded, slowAfterMs]);

  const loadingText = slow
    ? figure.slowLoadingText || figure.loadingText || t("common.loading")
    : figure.loadingText || t("common.loading");
  const loadingDetail = slow
    ? figure.slowLoadingDetail || figure.loadingDetail
    : figure.loadingDetail;
  const iframeTitle = figure.alt || figure.title || "Embedded design";
  const motionClass = prefersReducedMotion
    ? ""
    : "transition-opacity duration-300 ease-smooth";

  return (
    <div
      className="relative w-full aspect-[4/3] sm:aspect-video bg-white print:hidden"
      aria-busy={!loaded}
      data-embed-state={loaded ? "loaded" : slow ? "slow" : "loading"}
    >
      <div
        role={loaded ? undefined : "status"}
        aria-live="polite"
        aria-hidden={loaded ? "true" : undefined}
        className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-surface px-6 text-center ${motionClass} ${
          loaded ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <span
          aria-hidden="true"
          className={`mb-2 h-8 w-8 rounded-full border-2 border-text/15 border-t-primary-600 ${
            prefersReducedMotion ? "" : "animate-spin"
          }`}
        />
        <strong className="font-display text-base font-bold text-text">
          {loadingText}
        </strong>
        {loadingDetail && (
          <span className="max-w-md text-sm leading-relaxed text-text-meta">
            {loadingDetail}
          </span>
        )}
        {slow && figure.externalHref && (
          <a
            href={figure.externalHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 font-mono text-2xs font-bold uppercase text-primary-600 underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-primary-500 hover:decoration-current focus-ring"
          >
            {figure.externalLabel || t("project.media.openFullPage")}
            <HandArrow direction="up-right" className="h-3 w-3" />
            <NewTabHint />
          </a>
        )}
      </div>

      <iframe
        src={figure.src}
        title={iframeTitle}
        loading="lazy"
        allowFullScreen
        tabIndex={loaded ? 0 : -1}
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full border-0 bg-white ${motionClass} ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

// Third-party embeds (Figma boards, the Vercel demo) load only on click.
// Until then the visitor's browser makes no request to the third party:
// that keeps the page light and means nothing is sent to Figma or Vercel
// before the visitor chooses to load it (GDPR pre-consent). The notice
// names the host so the choice is an informed one; "Open in new tab" is
// the alternative for anyone who would rather not embed it here.
function embedProvider(src) {
  let host;
  try { ({ hostname: host } = new URL(src)); } catch { return { host: src, provider: src, kind: "demo" }; }
  if (/(^|\.)figma\.com$/.test(host)) return { host: "figma.com", provider: "Figma", kind: "figma" };
  if (/(^|\.)vercel\.app$/.test(host)) return { host, provider: "Vercel", kind: "demo" };
  return { host, provider: host, kind: "demo" };
}

function ClickToLoadEmbed({ figure, prefersReducedMotion }) {
  const { t } = useTranslation();
  const [requested, setRequested] = useState(false);
  if (requested) return <EmbedMedia figure={figure} prefersReducedMotion={prefersReducedMotion} />;

  const { host, provider, kind } = embedProvider(figure.src);
  const label = kind === "figma" ? t("project.embed.loadFigma") : t("project.embed.loadDemo");
  const notice = t("project.embed.notice").replaceAll("{host}", host).replaceAll("{provider}", provider);
  const external = figure.externalHref || figure.src;

  // With a static `preview` the reader sees the content before deciding: our
  // own image, served from this site, so still no third-party request.
  const preview = figure.preview;
  const gate = (
    <div
      data-embed-gate=""
      className={`relative flex w-full flex-col items-center justify-center gap-3 bg-surface px-6 text-center print:hidden ${
        preview ? "py-8" : "aspect-[4/3] sm:aspect-video"
      }`}
    >
      <button
        type="button"
        onClick={() => setRequested(true)}
        className="inline-flex items-center gap-2 border-2 border-text bg-bg px-5 py-3 text-2xs font-black uppercase text-text transition-colors duration-200 hover:border-primary-600 hover:text-primary-600 focus-ring"
      >
        {label}
      </button>
      <p className="max-w-md text-sm leading-relaxed text-text-meta">{notice}</p>
      <a
        href={external}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-mono text-2xs font-bold uppercase text-primary-600 underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-primary-500 hover:decoration-current focus-ring"
      >
        {figure.openLabel || t("project.embed.openNewTab")}
        <HandArrow direction="up-right" className="h-3 w-3" />
        {figure.openLabel && <NewTabHint />}
      </a>
    </div>
  );
  if (!preview) return gate;
  return (
    <>
      <img
        src={preview.src}
        alt={preview.alt}
        loading="lazy"
        decoding="async"
        {...imageDims(preview.src)}
        className="block h-auto w-full bg-white"
      />
      {gate}
    </>
  );
}

function ZoomOverlay({ figure, onClose }) {
  const { t } = useTranslation();
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialog) return;

      const focusable = dialog.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && (active === first || active === dialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={figure.alt || t("project.media.enlargedDefault")}
      tabIndex={-1}
      className="fixed inset-0 z-[100] overflow-auto bg-black/85 md:bg-black/80 md:backdrop-blur-md print:hidden focus-ring"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t("project.media.closeLabel")}
        className="fixed right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full rule-circle rule-circle-lg [--rule-line-color:rgb(255_255_255/0.25)] [--rule-fill-color:rgb(0_0_0/0.7)] text-white shadow-lg transition-colors duration-200 hover:[--rule-line-color:rgb(255_255_255)] hover:[--rule-fill-color:rgb(0_0_0)] focus-ring-light"
      >
        <HandClose className="h-5 w-5" />
      </button>

      <div className="px-4 pb-16 pt-20">
        <img
          src={figure.src}
          alt={figure.alt}
          onClick={(e) => e.stopPropagation()}
          className="mx-auto block h-auto w-full max-w-[1800px]"
        />
        {figure.caption && (
          <p className="mx-auto mt-4 max-w-3xl text-center font-mono text-2xs uppercase leading-relaxed text-white/70">
            {figure.caption}
          </p>
        )}
      </div>
    </div>,
    document.body
  );
}

// A very wide figure (a swimlane, a long flow) shrinks to unreadable when
// it sits beside the text, so the split layouts stack it under the words.
function leadShape(figure) {
  const d = imageDims(figure?.poster || figure?.src);
  if (!d) return undefined;
  return d.width / d.height >= 1.9 ? "wide" : undefined;
}

export default function SectionMedia({ items, flat = false }) {
  const { t } = useTranslation();
  // One figure carries the section; the rest wait
  // behind a single "Show N more figures" so a section never opens onto a
  // wall of diagrams. Interactive embeds count as the lead when they come
  // first, since they are the most direct evidence.
  if (!flat && items && items.length > 1) {
    // Usually one; a project may mark the first few `keepOpen`.
    let open = 1;
    while (items[open - 1].keepOpen && items[open]?.keepOpen) open += 1;
    const lead = items.slice(0, open);
    const rest = items.slice(open);
    return (
      <>
        <div data-media-lead="" data-shape={leadShape(lead[0])}><SectionMediaGrid items={lead} /></div>
        {rest.length > 0 && <Disclosure
          className="mt-8 cs-more-figures"
          label={t("project.calm.moreFigures").replace("{n}", String(rest.length))}
          openLabel={t("project.calm.fewerFigures")}
        >
          <SectionMediaGrid items={rest} />
        </Disclosure>}
      </>
    );
  }
  return <SectionMediaGrid items={items} />;
}

// Tall posters are previewed, not printed in full. The crop
// fades out at the bottom; clicking still opens the whole figure (zoom or
// the full document), so nothing is lost, only deferred.
const CALM_CROP = {
  maxHeight: "min(560px, 70vh)",
  WebkitMaskImage: "linear-gradient(to bottom, #000 82%, transparent 100%)",
  maskImage: "linear-gradient(to bottom, #000 82%, transparent 100%)",
};

// A muted demo loop with a visible pause control.
//
// WCAG 2.2.2 (Pause, Stop, Hide): anything that moves on its own for longer
// than five seconds, next to other content, needs a way to stop it. Under
// prefers-reduced-motion the grid already shows the poster instead of the
// video; this button covers everyone else — someone reading the prose next
// to the loop who finds it distracting. Muted, so 1.4.2 Audio Control does
// not apply.
function LoopingVideo({ figure: f }) {
  const { t } = useTranslation();
  const videoRef = useRef(null);
  // The label follows the element's own play/pause events, not the click:
  // autoplay can be refused by the browser (data saver, a codec it lacks),
  // and the button must never offer "Pause" on a video that is not moving.
  const [paused, setPaused] = useState(true);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play()?.catch?.(() => {});
    else v.pause();
  };

  return (
    <div className="relative">
      <video
        ref={videoRef}
        src={f.src}
        poster={f.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        aria-label={f.alt}
        className={`w-full h-auto block print:hidden ${f.className || ""}`}
      />
      <button
        type="button"
        onClick={toggle}
        className="no-print absolute bottom-2 right-2 inline-flex min-h-[32px] min-w-[32px] items-center justify-center gap-1.5
                   rounded-full bg-bg/90 px-3 py-1 font-mono text-2xs uppercase text-text
                   border rule-frame [--rule-line-color:var(--text-meta)] hover:text-primary-600 focus-ring"
      >
        <span aria-hidden="true">{paused ? "\u25B6" : "\u275A\u275A"}</span>
        {paused ? t("project.media.playVideo") : t("project.media.pauseVideo")}
      </button>
    </div>
  );
}

function SectionMediaGrid({ items }) {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const [zoomed, setZoomed] = useState(null);
  const triggerRef = useRef(null);

  const closeZoom = useCallback(() => {
    setZoomed(null);
    triggerRef.current?.focus();
  }, []);

  if (!items || items.length === 0) return null;

  return (
    <>
      <div data-section-media="" className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-12">
        {items.map((f, i) => {
          const isVideo = f.type === "video";
          const isEmbed = f.type === "embed";
          const isLink = !!f.href && !isEmbed;
          const needsArtwork =
            f.pending === true ||
            !f.src ||
            isNeedsInput(f.src) ||
            (isVideo && isNeedsInput(f.poster));
          const canZoom =
            !isLink &&
            !isVideo &&
            !isEmbed &&
            f.zoom !== false &&
            !!f.src &&
            !needsArtwork;
          const linkLabel = f.linkLabel || t("project.media.openFullPage");

          const media = needsArtwork ? (
            <div
              role="img"
              aria-label={f.alt}
              className="flex min-h-[160px] flex-col items-center justify-center gap-2 p-8 text-center"
            >
              <span className="font-mono text-2xs uppercase text-text-meta">
                {t("project.media.pending")}
              </span>
              {f.pendingFile && (
                <span className="break-all font-mono text-2xs text-text-meta/70">
                  {f.pendingFile}
                </span>
              )}
              {isNeedsInput(f.src) && <NeedsInputMarker path={`figures[${i}].src`} />}
            </div>
          ) : isEmbed ? (
            <ClickToLoadEmbed figure={f} prefersReducedMotion={prefersReducedMotion} />
          ) : isVideo && !prefersReducedMotion ? (
            <LoopingVideo figure={f} />
          ) : (
            <img
              src={isVideo ? f.poster : f.src}
              alt={f.alt}
              loading="lazy"
              decoding="async"
              {...imageDims(isVideo ? f.poster : f.src)}
              className={`w-full h-auto block ${f.className || ""} ${f.scrollX ? "min-w-[820px] md:min-w-0" : ""}`}
            />
          );

          return (
            <figure
              key={i}
              className={`m-0 ${f.span === 2 ? "sm:col-span-2" : ""} ${
                f.printHidden || needsArtwork || (isEmbed && !f.preview) ? "print:hidden" : ""
              }`}
            >
              {(f.label || f.title || f.description) && (
                <div className="mb-4">
                  {f.label && !f.title && (
                    <p className="m-0 mb-2 font-mono text-2xs uppercase text-primary-600">
                      {f.label}
                    </p>
                  )}
                  {f.title && (
                    <h3 className="m-0 mb-2 font-display text-lg md:text-xl font-extrabold tracking-tight text-text">
                      {f.title}
                    </h3>
                  )}
                  {f.description && (
                    <p className="m-0 text-sm md:text-base leading-relaxed text-text-meta">
                      {f.description}
                    </p>
                  )}
                </div>
              )}

              {/* `scrollX`: on a phone a wide diagram keeps a readable
                  width and scrolls sideways. The link or zoom button inside
                  makes the scroller reachable by keyboard. */}
              <div
                style={!isEmbed && !isVideo && !f.uncropped ? CALM_CROP : undefined}
                data-scroll-x={f.scrollX ? "" : undefined}
                className={`border rule-frame-in [--rule-fill-color:rgb(var(--muted-rgb)/0.3)] overflow-hidden ${
                  isLink
                    ? "transition-colors duration-200 hover:[--rule-line-color:var(--primary-600)]"
                    : ""
                }`}
              >
                {isLink ? (
                  <a
                    href={f.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${linkLabel}: ${f.alt} ${t("common.opensInNewTab")}`}
                    className="group relative block focus-ring"
                  >
                    {media}
                    <span
                      aria-hidden="true"
                      data-corner-cta=""
                      className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 border rule-frame [--rule-fill-color:var(--bg)] px-2.5 py-1.5 font-mono text-2xs font-bold uppercase text-text no-print transition-colors duration-200 group-hover:[--rule-line-color:var(--primary-600)] group-hover:text-primary-600"
                    >
                      {linkLabel}
                      <HandArrow direction="up-right" className="w-3 h-3" />
                    </span>
                  </a>
                ) : canZoom ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setZoomed(f);
                    }}
                    aria-label={`${t("project.media.enlarge")}: ${f.alt}`}
                    className="group block w-full cursor-zoom-in appearance-none border-0 bg-transparent p-0 focus-ring"
                  >
                    {media}
                  </button>
                ) : (
                  media
                )}

                {isVideo && !prefersReducedMotion && (
                  <img
                    src={f.poster}
                    alt={f.alt}
                    className="w-full h-auto hidden print:block"
                  />
                )}
              </div>

              {(f.caption || isLink) && (
                <figcaption className="mt-2.5 font-mono text-2xs uppercase text-text-meta leading-relaxed">
                  {f.caption}
                  {canZoom && (
                    <span className="ml-2 normal-case tracking-normal text-text-meta print:hidden">
                      &mdash; {t("project.media.clickToEnlarge")}
                    </span>
                  )}
                  {isLink && (
                    <span className="ml-2 normal-case tracking-normal text-text-meta print:hidden">
                      {f.caption && <>&mdash; </>}
                      {t("project.media.opensNewTab")}
                    </span>
                  )}
                </figcaption>
              )}

              {f.takeaway && (
                <div className="mt-4 border-l-2 rule-edge-l [--rule-line-color:var(--primary-600)] pl-4">
                  <p className="m-0 mb-1 font-mono text-2xs uppercase text-primary-600">
                    {f.takeawayLabel || t("project.media.whatItShows")}
                  </p>
                  <p className="m-0 text-sm leading-relaxed text-text-meta">
                    {f.takeaway}
                  </p>
                </div>
              )}
            </figure>
          );
        })}
      </div>

      {zoomed && <ZoomOverlay figure={zoomed} onClose={closeZoom} />}
    </>
  );
}
