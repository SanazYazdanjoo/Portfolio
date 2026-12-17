// Motion lab — demo-only. Mounts the JS half of the candidate effects and a
// small switchboard so each one can be judged on its own. Nothing here is
// meant to ship as-is: effects that are kept get folded into their
// components, and this folder is deleted.
import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { EFFECTS, readFlags, writeFlags, applyFlags } from "./effects";
import "./motionLab.css";

// Set the flags before React's first paint, so CSS entrances (the headline
// ink-in) start from their first frame instead of flashing in finished.
if (typeof document !== "undefined") applyFlags(readFlags());

const reducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
const finePointer = () =>
  window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches;
const scroller = () => document.querySelector(".app-shell .overflow-y-auto");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* 3. Portrait tilt ---------------------------------------------------------- */
function useTilt(on, path) {
  useEffect(() => {
    if (!on || reducedMotion() || !finePointer()) return undefined;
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
  }, [on, path]);
}

/* 5. Magnetic button --------------------------------------------------------- */
function useMagnetic(on, path) {
  useEffect(() => {
    if (!on || reducedMotion() || !finePointer()) return undefined;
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
  }, [on, path]);
}

/* 6 + 8. Scroll-linked: ink progress line and card parallax ------------------ */
function useScrollLinked(progressOn, parallaxOn, barRef, path) {
  useEffect(() => {
    const sc = scroller();
    if (!sc) return undefined;
    const parallax = parallaxOn && !reducedMotion();
    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = barRef.current;
      if (bar) {
        const header = document.querySelector(".app-shell header");
        bar.style.top = `${header ? header.getBoundingClientRect().bottom - 2 : 0}px`;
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
  }, [progressOn, parallaxOn, barRef, path]);
}

/* 7. Counting numbers -------------------------------------------------------- */
function useCountUp(on, path) {
  useEffect(() => {
    if (!on || reducedMotion() || typeof IntersectionObserver !== "function") return undefined;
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
  }, [on, path]);
}

export function MotionLab() {
  const [flags, setFlags] = useState(readFlags);
  // Open on desktop, folded to a pill on phones where it would cover the page.
  const [open, setOpen] = useState(
    () => typeof window === "undefined" || window.innerWidth >= 768
  );
  const barRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    applyFlags(flags);
    writeFlags(flags);
  }, [flags]);

  useTilt(flags.tilt, pathname);
  useMagnetic(flags.magnetic, pathname);
  useScrollLinked(flags.progress, flags.parallax, barRef, pathname);
  useCountUp(flags.count, pathname);

  const setAll = (value) =>
    setFlags(Object.fromEntries(EFFECTS.map((e) => [e.id, value])));

  return (
    <>
      {flags.progress && (
        <div ref={barRef} className="fx-progress" aria-hidden="true" style={{ transform: "scaleX(0)" }} />
      )}
      {open ? (
        <section className="fx-panel" aria-label="Motion lab" data-no-sketch="true">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <h2>Motion lab · demo only</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Hide motion lab">
              Hide
            </button>
          </div>
          <p style={{ margin: "6px 0 4px", color: "var(--text-meta)", fontSize: 12 }}>
            Switch effects on and off to compare. Choices are remembered in this browser.
          </p>
          {EFFECTS.map((e) => (
            <label key={e.id}>
              <input
                type="checkbox"
                checked={Boolean(flags[e.id])}
                onChange={(ev) => setFlags((f) => ({ ...f, [e.id]: ev.target.checked }))}
              />
              <span>{e.label}</span>
              <small>{e.hint}</small>
            </label>
          ))}
          <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
            <button type="button" onClick={() => window.location.reload()}>Replay intro</button>
            <button type="button" onClick={() => setAll(true)}>All on</button>
            <button type="button" onClick={() => setAll(false)}>All off</button>
          </div>
        </section>
      ) : (
        <button type="button" className="fx-pill" onClick={() => setOpen(true)} data-no-sketch="true">
          Motion lab
        </button>
      )}
    </>
  );
}
