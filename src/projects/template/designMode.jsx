// DEMO (demo/case-study-designs): switch between visual directions for the
// case-study pages. The chosen direction becomes the only one before a PR,
// and this switch is deleted.
import { createContext, useContext, useEffect, useState } from "react";

const DesignContext = createContext("current");
const KEY = "case-study-design";
const OPTIONS = [
  ["current", "Current"],
  ["chapters", "Chapters"],
  ["notebook", "Notebook"],
  ["blend", "Blend"],
];
const DEFAULT = import.meta.env?.MODE === "test" ? "current" : "blend";

export function useDesign() {
  return useContext(DesignContext);
}

function initial() {
  if (typeof window === "undefined") return DEFAULT;
  const q = new URLSearchParams(window.location.search).get("design");
  if (OPTIONS.some(([v]) => v === q)) return q;
  try { return window.sessionStorage.getItem(KEY) || DEFAULT; } catch { return DEFAULT; }
}

export function DesignProvider({ children }) {
  const [design, setDesign] = useState(initial);
  useEffect(() => {
    try { window.sessionStorage.setItem(KEY, design); } catch { /* private mode */ }
  }, [design]);
  return (
    <DesignContext.Provider value={design}>
      {children}
      <div
        role="group"
        aria-label="Compare case-study designs"
        className="no-print fixed bottom-4 left-4 z-[80] flex items-center gap-1 rounded-full border border-text/15 bg-bg/95 p-1 shadow-lg backdrop-blur"
      >
        <span className="px-2 text-xs text-text-meta">Design</span>
        {OPTIONS.map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => { setDesign(value); window.scrollTo?.(0, 0); }}
            aria-pressed={design === value}
            className={`px-3 py-1.5 text-xs font-bold rounded-full transition-colors focus-ring ${
              design === value ? "bg-primary-600 [color:var(--on-primary-600)]" : "text-text-meta hover:text-text"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </DesignContext.Provider>
  );
}
