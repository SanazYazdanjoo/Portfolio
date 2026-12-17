// DEMO ONLY — the on/off switch for the "designer layer" (taste.css).
// It stamps `taste` on <html>; every rule in taste.css is scoped under
// html.taste, and the few extra elements it uses are display:none without
// it. Delete this file, its mount in App.jsx and the taste-* markup once a
// decision is made.
import React, { useEffect, useState } from "react";

const KEY = "taste-demo";

export function TasteSwitch() {
  const [on, setOn] = useState(() => {
    try { return localStorage.getItem(KEY) !== "off"; } catch { return true; }
  });
  useEffect(() => {
    document.documentElement.classList.toggle("taste", on);
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch { /* private mode */ }
  }, [on]);
  return (
    <button
      type="button"
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
      className="taste-switch focus-ring"
    >
      <span className="taste-switch-track" aria-hidden="true"><span className="taste-switch-knob" /></span>
      Designer layer: <strong>{on ? "On" : "Off"}</strong>
    </button>
  );
}
