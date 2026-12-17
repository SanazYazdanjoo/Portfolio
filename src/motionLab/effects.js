// Motion lab — a demo-only switchboard for candidate motion effects.
//
// Every effect here is opt-in, homepage-scoped and CSS/vanilla JS only, so
// the homepage still never loads framer-motion. Each one is gated on a
// `data-fx-<id>` attribute on <html>, set by <MotionLab />, which means an
// effect that is switched off costs nothing but a listener check.
//
// This file is the one list: add or drop an effect here and the panel, the
// <html> flags and the defaults all follow.

export const EFFECTS = [
  {
    id: "ink-words",
    label: "Headline ink-in",
    hint: "The hero headline settles in word by word, like ink soaking into paper.",
  },
  {
    id: "scribble",
    label: "Drawn underline",
    hint: "A hand-drawn stroke writes itself under the headline once it lands.",
  },
  {
    id: "tilt",
    label: "Portrait tilt",
    hint: "The portrait tilts gently toward the cursor, with a soft paper sheen.",
  },
  {
    id: "boil",
    label: "Line boil",
    hint: "Hovered frames jitter like hand-drawn animation (8 fps line boil).",
  },
  {
    id: "magnetic",
    label: "Magnetic button",
    hint: "The main button leans toward the cursor; its arrow nudges forward.",
  },
  {
    id: "progress",
    label: "Scroll ink line",
    hint: "A thin ink stroke under the nav fills as you read down the page.",
  },
  {
    id: "count",
    label: "Counting numbers",
    hint: "Project numbers (57 respondents, 1,810 tests…) count up when they appear.",
  },
  {
    id: "parallax",
    label: "Card parallax",
    hint: "Project illustrations drift slightly against their frames as you scroll.",
  },
];

const KEY = "motion-lab";

export function readFlags() {
  const all = Object.fromEntries(EFFECTS.map((e) => [e.id, true]));
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    return { ...all, ...saved };
  } catch {
    return all;
  }
}

export function writeFlags(flags) {
  try {
    localStorage.setItem(KEY, JSON.stringify(flags));
  } catch {
    /* private mode — flags just don't persist */
  }
}

/** Mirror the flags onto <html> as data-fx-<id> attributes. */
export function applyFlags(flags) {
  const root = document.documentElement;
  for (const { id } of EFFECTS) {
    if (flags[id]) root.setAttribute(`data-fx-${id}`, "");
    else root.removeAttribute(`data-fx-${id}`);
  }
}
