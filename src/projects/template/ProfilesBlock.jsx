// Role profiles as one row of cards that scrolls sideways. The row is a plain
// scroll-snap list, so swiping, a trackpad and the arrow keys all work without
// script; the two buttons only scroll it by one view. Print shows every card.
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "../../context/LanguageContext";
import { HandArrow } from "../../components/HandArrow";
import { NewTabHint } from "../../components/NewTabHint";

// Cards fully in view, 1-based, from where the row is scrolled to.
function visibleRange(list) {
  const view = list.getBoundingClientRect();
  const shown = [...list.children].flatMap((card, i) => {
    const box = card.getBoundingClientRect();
    return box.width > 0 && box.left >= view.left - 2 && box.right <= view.right + 2 ? [i + 1] : [];
  });
  return shown.length ? [shown[0], shown[shown.length - 1]] : null;
}

export function ProfilesBlock({ block }) {
  const { t } = useTranslation();
  const listRef = useRef(null);
  const titleId = useId();
  const total = block.profiles.length;
  const [[first, last], setRange] = useState([1, 1]);

  const update = useCallback(() => {
    const next = listRef.current && visibleRange(listRef.current);
    if (next) setRange((prev) => (prev[0] === next[0] && prev[1] === next[1] ? prev : next));
  }, []);

  // The row can start inside a closed fold; the observer fires once it opens.
  useEffect(() => {
    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(update);
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [update]);

  const move = (direction) => {
    const list = listRef.current;
    const step = list.children[1].offsetLeft - list.children[0].offsetLeft;
    list.scrollBy({ left: direction * step * Math.max(1, last - first + 1) });
  };

  const buttons = [
    { direction: -1, arrow: "back", label: t("project.blocks.previousProfiles"), atEnd: first === 1 },
    { direction: 1, arrow: "forward", label: t("project.blocks.nextProfiles"), atEnd: last === total },
  ];

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <h3 id={titleId} className="m-0 font-display text-xl font-extrabold tracking-tight text-text">{block.title}</h3>
        <div className="no-print flex shrink-0 items-center gap-2">
          <span className="mr-1 text-sm tabular-nums text-text-meta">
            {first === last ? first : `${first}–${last}`} / {total}
          </span>
          {buttons.map(({ direction, arrow, label, atEnd }) => (
            // aria-disabled, not disabled: focus stays put at the last card.
            <button
              key={arrow}
              type="button"
              aria-label={label}
              aria-disabled={atEnd}
              onClick={() => !atEnd && move(direction)}
              className="cs-profiles-button focus-ring"
            >
              <HandArrow direction={arrow} />
            </button>
          ))}
        </div>
      </div>
      <p className="m-0 mt-2 max-w-[62ch] text-base leading-relaxed text-text-meta">{block.text}</p>
      {/* Focusable so the arrow keys can scroll it (axe scrollable-region-focusable). */}
      <div
        ref={listRef}
        role="list"
        aria-labelledby={titleId}
        tabIndex={0}
        onScroll={update}
        className="cs-profiles focus-ring"
      >
        {block.profiles.map((profile) => (
          <div key={profile.name} role="listitem" className="cs-profile">
            <div className="flex items-center gap-4">
              <span className="cs-profile-icon" style={{ borderColor: profile.ring, borderStyle: profile.line }}>
                <img src={profile.icon} alt="" width="160" height="160" loading="lazy" />
              </span>
              <div>
                <h4 className="m-0 font-display text-lg font-extrabold leading-tight tracking-tight text-text">{profile.name}</h4>
                <p className="m-0 mt-1 text-sm text-text-meta">{profile.role}</p>
              </div>
            </div>
            <p className="m-0 mt-4 font-hand text-quote leading-snug text-text">“{profile.quote}”</p>
            <p className="m-0 mt-auto pt-4 text-sm text-text-meta">
              <strong className="font-bold text-text">{t("project.blocks.profileEvidence")}:</strong> {profile.evidence}
            </p>
          </div>
        ))}
      </div>
      <a
        href={block.link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="no-print mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary-600 hover:text-primary-500 focus-ring"
      >
        {block.link.label}
        <HandArrow direction="up-right" className="h-3 w-3" />
        <NewTabHint />
      </a>
    </div>
  );
}
