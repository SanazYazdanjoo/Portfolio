// The app scrolls inside a custom container (scrollRef), not the window, so
// React Router's default hash/scroll handling doesn't reach it: hash links
// need a manual scrollIntoView, and route changes need an explicit reset to
// top or the previous page's scroll position leaks into the next one.
//
// Because that container is the only scroller, the shell around it has to
// fit the visible viewport exactly — see `.app-shell` in index.css for why
// it is a dvh-based class and not Tailwind's h-screen. `overscroll-y-contain`
// on the container is the second half of the same rule: it keeps a flick at
// either end from chaining out to the document.

import React, { useRef, useEffect, useState, Suspense, lazy } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { scrollBehavior } from "./utils/motion";
// The two shell overlays are ornament and assistant, not content: neither
// is needed for first paint, and on a throttled phone their mount work sat
// inside the load's long tasks (Lighthouse mobile, Sept 2026: TBT ~1 s).
// They load in their own chunk once the main thread goes idle.
const SketchTrail = lazy(() =>
  import("./components/SketchTrail").then((m) => ({ default: m.SketchTrail }))
);
// The pointer- and scroll-driven motion effects (portrait tilt, magnetic
// CTA, scroll ink line, card parallax, counting stats) are enhancement too,
// so they ride the same idle-time chunk. Their CSS entrances (headline
// ink-in, drawn underline, line boil) live in motion-effects.css and need
// no JS at all.
const MotionEffects = lazy(() =>
  import("./components/MotionEffects").then((m) => ({ default: m.MotionEffects }))
);
const AskPortfolio = lazy(() =>
  import("./components/AskPortfolio").then((m) => ({ default: m.AskPortfolio }))
);

// True once the browser has had an idle moment after mount (or 1.5 s, on
// engines without requestIdleCallback), so deferred work never races the
// route's own first render.
function useAfterIdle() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const ric = window.requestIdleCallback;
    if (ric) {
      const id = ric(() => setReady(true), { timeout: 2000 });
      return () => window.cancelIdleCallback?.(id);
    }
    const id = setTimeout(() => setReady(true), 1500);
    return () => clearTimeout(id);
  }, []);
  return ready;
}
import { ShakeProbe } from "./components/ShakeProbe";
import { TasteSwitch } from "./components/TasteSwitch";
import { RouteSkeleton } from "./components/RouteSkeleton";
import { useTranslation } from "./context/LanguageContext";
import { Analytics } from "@vercel/analytics/react"

export default function App() {
  const { t } = useTranslation();
  const scrollRef = useRef(null);
  const location = useLocation();
  const overlaysReady = useAfterIdle();

  // The nav no longer changes size on scroll: the reference sets the
  // wordmark at one size, so there is nothing for a scroll listener to do.

  // Hash anchors and route-change scroll reset
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    if (location.hash) {
      // Target section may mount a frame or two after navigation;
      // retry up to ~10 frames before giving up.
      let attempts = 0;
      const tryScroll = () => {
        const target = document.getElementById(location.hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
        } else if (attempts++ < 10) {
          requestAnimationFrame(tryScroll);
        }
      };
      requestAnimationFrame(tryScroll);
    } else {
      // New route, no hash: start at the top, instantly.
      el.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.pathname, location.hash]);

  // Reduced motion: the shell and the homepage animate with CSS only, and
  // theme.css's prefers-reduced-motion block zeroes every duration. Pages
  // that still use framer-motion get <MotionConfig reducedMotion="user">
  // from main.jsx's withMotion() wrapper, so the library never loads here.
  return (
    <>
      <div className="app-shell flex flex-col bg-bg relative">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200]
 focus:bg-bg focus:text-text focus:px-s16 focus:py-s8 focus:border focus:border-primary-600 focus-ring"
        >
          {t("common.skipToContent")}
        </a>
        <header className="w-full z-50 shrink-0 bg-bg border-b rule-b no-print">
          <Nav />
        </header>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto overflow-x-hidden overscroll-y-contain
                     relative z-10"
          style={{ scrollBehavior: "smooth" }}
        >
          <main id="main-content" tabIndex={-1}>
            <Suspense fallback={<RouteSkeleton />}>
              <Outlet />
            </Suspense>
          </main>

          <Footer />
        </div>

        {/* Both fixed overlays live OUTSIDE the custom scroll container, as
            shell-level siblings. SketchTrail used to render inside it, which
            (a) put a position:fixed full-viewport layer into iOS's async
            scrolling subtree — the layer type WebKit repositions out of step
            with the scrolled content — and (b) trapped its z-[100] inside
            the container's own stacking context (layer 10 at shell level),
            under the chat pill it was meant to draw over. */}
        {overlaysReady && (
          <Suspense fallback={null}>
            <SketchTrail />
            <MotionEffects />
            {/* VITE_ASK_AI=off in the Vercel env hides the assistant without
                a code change (e.g. while job-searching). On by default. */}
            {import.meta.env.VITE_ASK_AI !== "off" && <AskPortfolio />}
          </Suspense>
        )}

        {/* On-device oscillation probe, mounted only when the URL carries
            ?probe. See components/ShakeProbe.jsx. */}
        {location.search.includes("probe") && <ShakeProbe scrollRef={scrollRef} />}
        <TasteSwitch />

        <Analytics/>
      </div>
    </>
  );
}