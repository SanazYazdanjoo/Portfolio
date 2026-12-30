// The product itself, inside the header under the call to action: one real
// screenshot at full column width with two or three callouts pinned to it. Used instead of
// ProjectHero by a project that writes `heroCallouts`.
//
// The pins carry letters, not numbers, because the page's sections are
// numbered. Each letter is repeated in the caption list below, which is also
// what a screen reader gets: the pins themselves are aria-hidden.
//
// On a phone the screenshot keeps a readable minimum width and scrolls
// sideways inside its frame, rather than shrinking to a thumbnail.

import { imageDims } from "../../utils/imageDims";
import { useTranslation } from "../../context/LanguageContext";
import { HandArrow } from "../../components/HandArrow";
import { NewTabHint } from "../../components/NewTabHint";

const LETTERS = ["A", "B", "C", "D"];

export function ProductHero({ meta }) {
  const { t } = useTranslation();
  const callouts = meta.heroCallouts || [];
  return (
    <figure className="cs-product-hero m-0 mb-12">
      <div className="cs-stage">
        <div
          className="cs-product-frame cs-frame overflow-x-auto focus-ring"
          role="region"
          aria-label={t("project.hero.scrollRegion")}
          tabIndex={0}
        >
          <div className="relative min-w-[820px] md:min-w-0">
            <img
              src={meta.heroScreenshot}
              alt={meta.heroScreenshotAlt || ""}
              {...imageDims(meta.heroScreenshot)}
              decoding="async"
              className="block h-auto w-full"
            />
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
        <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3 md:gap-8">
          {callouts.map((c, i) => (
            <li key={c.title} className="flex gap-3">
              <span aria-hidden="true" className="cs-pin-letter cs-pin-letter--key">{LETTERS[i]}</span>
              <span className="text-sm leading-relaxed text-text-meta">
                <strong className="block text-base font-bold text-text">{c.title}</strong>
                {c.text}
              </span>
            </li>
          ))}
        </ul>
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
      </figcaption>
    </figure>
  );
}
