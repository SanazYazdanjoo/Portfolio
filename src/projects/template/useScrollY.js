// Scroll position in the app's custom scroll container (the closest
// `.overflow-y-auto` ancestor — see App.jsx: the app scrolls inside a div,
// not the window), as a motion value in pixels. The reading-progress line is
// site-wide and lives in components/MotionEffects.jsx.
//
// `enabled: false` attaches no listener and leaves the value at 0. Phones
// pass it: nothing reads the value there.

import { useEffect } from "react";
import { useMotionValue } from "framer-motion";

export function useScrollY(mainRef, { enabled = true } = {}) {
  const scrollY = useMotionValue(0);

  useEffect(() => {
    if (!enabled) return;
    const root = mainRef.current?.closest(".overflow-y-auto");
    if (!root) return;
    const update = () => scrollY.set(root.scrollTop);
    update();
    root.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      root.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [mainRef, scrollY, enabled]);

  return scrollY;
}
