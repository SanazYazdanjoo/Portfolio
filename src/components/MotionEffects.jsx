// The JS half of the homepage motion effects (the CSS half is
// styles/motion-effects.css). Vanilla pointer and scroll listeners only, so
// the homepage still never loads framer-motion; App.jsx lazy-loads this after
// the first idle moment, like SketchTrail. Every effect is progressive: it
// looks its targets up by class or data-fx-target and does nothing when they
// are not on the page.
//
//   portrait tilt     .photo-frame tilts toward the cursor, with a sheen
//   magnetic button   [data-fx-target="magnetic"] leans toward the cursor
//   scroll ink line   a coral line under the nav fills as the page scrolls
//   card parallax     card illustrations drift against their frames
//   counting numbers  [data-fx-target="count"] counts up to its real value
//
// Under prefers-reduced-motion the tilt, magnetic pull, parallax and
// count-up never start; the ink line still tracks position, which is
// information rather than motion. Tilt and magnetic pull also need a fine
// pointer, so touch screens never get them.
import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const reducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
const finePointer = () =>
  window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches;
const scroller = () => document.querySelector(".app-shell .overflow-y-auto");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* Portrait tilt ---------------------------------------------------------- */
function useTilt(path) {
  useEffect(() => {
    if (reducedMotion() || !finePointer()) return undefined;
    const el = document.querySelector(".photo-frame");
    if (!el) return undefined;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add("fx-tilting");
      el.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
      el.style.setProperty("--fx-gx", `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--fx-gy", `${((y + 0.5) * 100).toFixed(1)}%`);
    };
    const leave = () => {
      el.classList.remove("fx-tilting");
      el.style.transform = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      leave();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [path]);
}

/* Magnetic button --------------------------------------------------------- */
function useMagnetic(path) {
  useEffect(() => {
    if (reducedMotion() || !finePointer()) return undefined;
    const els = [...document.querySelectorAll('[data-fx-target="magnetic"]')];
    if (!els.length) return undefined;
    const RANGE = 70;
    const PULL = 0.28;
    const MAX = 10;
    const move = (e) => {
      for (const el of els) {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const near =
          e.clientX > r.left - RANGE && e.clientX < r.right + RANGE &&
          e.clientY > r.top - RANGE && e.clientY < r.bottom + RANGE;
        el.style.translate = near
          ? `${clamp((e.clientX - cx) * PULL, -MAX, MAX).toFixed(1)}px ${clamp((e.clientY - cy) * PULL, -MAX, MAX).toFixed(1)}px`
          : "";
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      els.forEach((el) => (el.style.translate = ""));
    };
  }, [path]);
}

/* Scroll-linked: ink line and card parallax ------------------ */
function useScrollLinked(barRef, path) {
  useEffect(() => {
    const sc = scroller();
    if (!sc) return undefined;
    const parallax = !reducedMotion();
    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = barRef.current;
      if (bar) {
        const header = document.querySelector(".app-shell header");
        bar.style.top = `${header ? header.getBoundingClientRect().bottom + 1 : 0}px`;
        const max = sc.scrollHeight - sc.clientHeight;
        bar.style.transform = `scaleX(${max > 0 ? sc.scrollTop / max : 0})`;
      }
      if (parallax) {
        const vh = sc.clientHeight;
        document.querySelectorAll(".card-figure > div").forEach((el) => {
          const r = el.parentElement.getBoundingClientRect();
          const t = clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1);
          el.style.translate = `0 ${(t * 14).toFixed(1)}px`;
        });
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    sc.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Route content lands a beat after the path changes.
    const late = setTimeout(update, 400);
    return () => {
      sc.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(late);
      document.querySelectorAll(".card-figure > div").forEach((el) => (el.style.translate = ""));
    };
  }, [barRef, path]);
}

/* Counting numbers -------------------------------------------------------- */
function useCountUp(path) {
  useEffect(() => {
    // navigator.webdriver: the build's prerender (scripts/prerender.mjs) is a
    // headless browser, and a snapshot taken mid-count would ship "23
    // respondents" in the static HTML crawlers read.
    if (navigator.webdriver || reducedMotion() || typeof IntersectionObserver !== "function") return undefined;
    const cleanups = [];
    const start = setTimeout(() => {
      const els = document.querySelectorAll('[data-fx-target="count"]');
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            io.unobserve(entry.target);
            run(entry.target);
          }
        },
        { threshold: 0.6 }
      );
      const run = (el) => {
        const final = el.textContent;
        const m = final.match(/^(\d{1,3}(?:,\d{3})*|\d+)$/);
        if (!m) return;
        const target = Number(final.replace(/,/g, ""));
        if (target < 2) return;
        const fmt = final.includes(",")
          ? (n) => n.toLocaleString("en-US")
          : (n) => String(n);
        const dur = 900 + Math.min(700, target / 3);
        const t0 = performance.now();
        el.style.fontVariantNumeric = "tabular-nums";
        let id = 0;
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = p < 1 ? fmt(Math.round(target * eased)) : final;
          if (p < 1) id = requestAnimationFrame(tick);
        };
        id = requestAnimationFrame(tick);
        cleanups.push(() => {
          cancelAnimationFrame(id);
          el.textContent = final;
        });
      };
      els.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }, 300);
    return () => {
      clearTimeout(start);
      cleanups.forEach((f) => f());
    };
  }, [path]);
}

export function MotionEffects() {
  const barRef = useRef(null);
  const { pathname } = useLocation();

  useTilt(pathname);
  useMagnetic(pathname);
  useScrollLinked(barRef, pathname);
  useCountUp(pathname);

  return <div ref={barRef} className="fx-progress" aria-hidden="true" style={{ transform: "scaleX(0)" }} />;
}
