// DEMO (demo/calm-case-studies): a switch between the current case-study
// layout ("classic") and a lighter, skim-first one ("calm"). Lets the two be
// compared on the same content in a preview build. If calm is kept, the
// classic branches and the floating switch are deleted before the PR.
import { createContext, useContext, useEffect, useState } from "react";

const LayoutModeContext = createContext("classic");
const KEY = "case-study-layout";

export function useLayoutMode() {
  return useContext(LayoutModeContext);
}

export function useIsCalm() {
  return useContext(LayoutModeContext) === "calm";
}

// The existing test suite describes the current layout, so it keeps running
// against "classic" in this demo; the preview build defaults to "calm".
const DEFAULT_MODE = import.meta.env?.MODE === "test" ? "classic" : "calm";

function initialMode() {
  if (typeof window === "undefined") return DEFAULT_MODE;
  const q = new URLSearchParams(window.location.search).get("layout");
  if (q === "classic" || q === "calm") return q;
  try {
    return window.sessionStorage.getItem(KEY) || DEFAULT_MODE;
  } catch {
    return DEFAULT_MODE;
  }
}

export function LayoutModeProvider({ children }) {
  const [mode, setMode] = useState(initialMode);
  useEffect(() => {
    try { window.sessionStorage.setItem(KEY, mode); } catch { /* private mode */ }
  }, [mode]);
  return (
    <LayoutModeContext.Provider value={mode}>
      {children}
      <LayoutSwitch mode={mode} onChange={setMode} />
    </LayoutModeContext.Provider>
  );
}

function LayoutSwitch({ mode, onChange }) {
  const btn = (value, label) => (
    <button
      type="button"
      onClick={() => onChange(value)}
      aria-pressed={mode === value}
      className={`px-3 py-1.5 text-xs font-bold rounded-full transition-colors focus-ring ${
        mode === value ? "bg-primary-600 [color:var(--on-primary-600)]" : "text-text-meta hover:text-text"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div
      role="group"
      aria-label="Compare case-study layouts"
      className="no-print fixed bottom-4 left-4 z-[80] flex items-center gap-1 rounded-full border border-text/15 bg-bg/95 p-1 shadow-lg backdrop-blur"
    >
      <span className="px-2 font-mono text-2xs uppercase text-text-meta">Layout</span>
      {btn("classic", "Current")}
      {btn("calm", "Lighter")}
    </div>
  );
}
