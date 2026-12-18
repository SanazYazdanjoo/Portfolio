// The motion contract, in one place.
//
// EASE is the site's only easing curve — the same one the design system
// publishes under "Motion". It used to be copy-pasted into thirteen files as
// a bare `[0.22, 0.61, 0.36, 1]`, which is how a "no exceptions" rule quietly
// becomes twenty exceptions: half the entrances had drifted to framer's
// generic `easeOut` instead.
//
// The one thing that legitimately does NOT use it: a continuous rotation
// (the loading spinner, the prototype badge's drifting shapes). An eased loop
// visibly stutters once per cycle, so those stay `linear` on purpose.
//
// Reduced motion is handled globally rather than per-component — the
// `prefers-reduced-motion` block in theme.css for CSS reveals (the shell and
// the homepage animate with CSS only; see hooks/useReveal.js), and
// <MotionConfig reducedMotion="user"> from components/MotionRoot.jsx for the
// pages that still use framer-motion.
export const EASE = [0.22, 0.61, 0.36, 1];

// scrollIntoView({ behavior: "smooth" }) is JavaScript, so the CSS
// reduced-motion block cannot reach it. Every programmatic scroll asks here
// instead: smooth by default, an instant jump for people who asked the OS for
// less motion (WCAG 2.3.3 Animation from Interactions).
export function scrollBehavior() {
  if (typeof window === "undefined" || !window.matchMedia) return "smooth";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}
