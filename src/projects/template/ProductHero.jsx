// The work itself, inside the header right under the title: one real picture
// at full column width. Every case study that writes `heroScreenshot` opens
// this way; ProjectHero (the illustration) is the fallback for one that has none.
//
// `heroCallouts` pins two or three lettered notes to the picture. Letters, not
// numbers, because the page's sections can be numbered. Each letter is repeated
// in the caption list below, which is also what a screen reader gets: the pins
// themselves are aria-hidden.
//
// On a phone the whole picture would be too small to read, so a callout can
// bring its own crop (`phone`): the crops replace the picture there, each above
// its note. Callouts without crops keep the picture at a readable minimum width,
// scrolling sideways in its frame. A picture without callouts fits the screen.

import { imageDims } from "../../utils/imageDims";
import { useTranslation } from "../../context/LanguageContext";
import { HandArrow } from "../../components/HandArrow";
import { NewTabHint } from "../../components/NewTabHint";

const LETTERS = ["A", "B", "C", "D"];

export function ProductHero({ meta }) {
  const { t } = useTranslation();
  const callouts = meta.heroCallouts || [];
  const crops = callouts.length > 0 && callouts.every((c) => c.phone);
  const pans = callouts.length > 0 && !crops;
  return (
    <figure className="cs-product-hero m-0 mb-12">
      <div className={`cs-stage ${crops ? "hidden md:block print:block" : ""}`}>
        <div
          className={`cs-product-frame cs-frame ${pans ? "overflow-x-auto focus-ring" : "overflow-hidden"}`}
          {...(pans ? { role: "region", "aria-label": t("project.hero.scrollRegion"), tabIndex: 0 } : {})}
        >
          <div className={`relative ${pans ? "min-w-[820px] md:min-w-0" : ""}`}>
            <picture>
              {/* Hidden on a phone, so point it at the crop shown there. */}
              {crops && <source media="(max-width: 767px)" srcSet={callouts[0].phone} />}
              <img
                src={meta.heroScreenshot}
                alt={meta.heroScreenshotAlt || ""}
                {...imageDims(meta.heroScreenshot)}
                fetchpriority="high"
                className="block h-auto w-full"
              />
            </picture>
            {callouts.map((c, i) => (
              <span
                key={c.title}
                aria-hidden="true"
                className="cs-pin-letter"
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
              >
                {LETTERS[i]}
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption>
        {callouts.length > 0 && (
          <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-3 md:gap-8">
            {callouts.map((c, i) => (
              <li key={c.title}>
                {crops && (
                  <img
                    src={c.phone}
                    alt=""
                    {...imageDims(c.phone)}
                    loading="lazy"
                    className="cs-frame mb-4 block h-auto w-full md:hidden print:hidden"
                  />
                )}
                <div className="flex gap-3">
                  <span aria-hidden="true" className="cs-pin-letter cs-pin-letter--key">{LETTERS[i]}</span>
                  <span className="text-sm leading-relaxed text-text-meta">
                    <strong className="block text-base font-bold text-text">{c.title}</strong>
                    {c.text}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-5 text-sm text-text-meta">
          {meta.heroCaption}{" "}
          <a
            href={meta.heroScreenshot}
            target="_blank"
            rel="noopener noreferrer"
            className="no-print inline-flex items-center gap-1 font-bold text-primary-600 hover:text-primary-500 focus-ring"
          >
            {t("project.media.openFullSize")}
            <HandArrow direction="up-right" className="h-3 w-3" />
            <NewTabHint />
          </a>
        </p>
        {meta.heroIsGenerated && (
          <p className="mt-2 text-sm text-text-meta">{t("project.media.cardCredit")}</p>
        )}
        {/* How client artefacts on this page were treated (redactions,
            anonymisation): a provenance line, read once, at the top. */}
        {meta.assetDisclosure && (
          <p className="mt-2 text-sm text-text-meta">{meta.assetDisclosure}</p>
        )}
      </figcaption>
    </figure>
  );
}
