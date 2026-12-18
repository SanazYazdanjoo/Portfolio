# Accessibility audit — WCAG 2.2 AA

**Date:** 18 December 2026 · **Standard:** W3C WAI, WCAG 2.2 level AA
**Scope:** all 19 public routes (13 pages + 6 case studies), light and dark theme, desktop (1280 px) and phone (390 px, touch). `/admin` is private and out of scope.

## Method

1. **Automated scan** with axe-core 4.14 in Chromium (rule tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice`). Each page was scrolled through first so lazy figures and reveals were in place. Re-run any time with `npm run a11y` (see `scripts/a11y-audit.mjs`).
2. **Keyboard pass:** tabbed through 10 representative pages and checked that every focused control shows a visible focus indicator and scrolls into view.
3. **Reflow (1.4.10):** every page at 320 px wide, checked for horizontal scrolling.
4. **Motion review:** read every animation and auto-playing element against 2.2.2 Pause, Stop, Hide and 2.3.3 Animation from Interactions, with and without `prefers-reduced-motion`.

Automated tools find roughly a third to a half of real accessibility problems. This audit has not yet been confirmed with a screen reader (NVDA / VoiceOver) or with disabled users; that is the next step.

## Baseline (before fixes)

| Rule | WCAG | Where | Pages |
|---|---|---|---|
| Label in Name | 2.5.3 (A) | EN/DE language switch: visible "DE", accessible name "Auf Deutsch wechseln"; "+5 more" skills button named "Show all 12 skills" | all 19 |
| Heading order | 1.3.1 (A) | Figure titles were `h4` directly under section `h2`; contact and credential cards jumped from `h1` to `h3` | 6 |
| Colour contrast | 1.4.3 (AA) | CV section index in light grey (1.47:1 and 2.53:1); career-arc highlight card year and summary (4.2:1 light, 3.73:1 dark) | 2 |
| Landmarks | 1.3.1 / best practice | CV page had a second `<main>` nested in the site's `<main>` | 1 |
| Target size | 2.5.8 (AA) | "Read more" buttons and "Back to all projects" link were 15 px tall | 2 |

Manual review found two more:

| Issue | WCAG | Where |
|---|---|---|
| Looping demo videos autoplay with no way to stop them | 2.2.2 (A) | Gaze-assisted input, Smart home case studies |
| Click-to-scroll navigation (CV, design system, in-page links) scrolled smoothly even with reduced motion requested; the CSS reduced-motion rule cannot reach `scrollIntoView({ behavior: "smooth" })` | 2.3.3 (AAA, best practice) | CV, design system, hash links |

## Fixes

- **Language switch** keeps "DE"/"EN" at the start of its accessible name ("DE – Auf Deutsch wechseln") and carries `lang` for the language it is written in. Test added.
- **Skills toggle** drops the `aria-label`; the visible "+5 more" stays the name, with "(Show all 12 skills)" added for screen readers only.
- **Heading structure:** figure titles are `h3` (CSS selectors updated), contact column titles and credential card titles are `h2`.
- **Contrast:** CV index uses gray-600 / gray-500 (7.6:1 and 4.8:1); the highlighted career-arc card uses solid white text (4.7:1 on the dark-mode red, more in light).
- **Landmarks:** the CV body is a `div` inside the site's single `main`.
- **Target size:** "Read more" / disclosure buttons and both "back to projects" links have a 24 px minimum height; the footer link also gained the site's focus ring.
- **Videos:** every looping demo has a visible Pause / Play button. Its label follows the video's real play state. Under reduced motion the poster image is shown instead, as before.
- **Reduced motion:** a shared `scrollBehavior()` helper in `src/utils/motion.js` returns an instant jump when reduced motion is requested; every programmatic scroll uses it. Existing motion effects (tilt, magnetic pull, parallax, reveals, draw-ins) already respected `prefers-reduced-motion` and are unchanged.

## Result (after fixes)

`npm run a11y`: **19 routes × 3 passes, 0 failing nodes.** Keyboard: every focused control showed a focus ring. Reflow: no horizontal scroll at 320 px on any page.

### Documented exceptions

- **Decorative numerals** (career-arc step numbers on /about, the hand-drawn "404"): blush on white is 2.15:1, but these are `aria-hidden` decoration and the same information is in the text beside them. WCAG 1.4.3 exempts pure decoration.
- **Two target-size reports to check by hand** (EmbraceMe "Read more", Smart home "Back to all projects"): axe counts the click-through sketch overlay (`pointer-events: none`) and a clipped figure as covering the target. Both targets measured 24 px tall with nothing on top of them in the rendered page.
- **Third-party:** the Cookiebot consent banner and Vercel Analytics load from outside the site and were not part of this scan.

## Follow-up: alt text review (1.1.1 Non-text Content)

All 272 rendered images on the 19 routes were listed in English and German, with every collapsed section opened. None had a missing `alt` attribute, but the quality of the alt text was reviewed by hand:

- **Real work artefacts on the homepage cards** (IBS participant table, hybrid-work interest picker, EmbraceMe final build, gaze study chart, smart-home paper prototype) had `alt=""`, although they show actual work. Each now has an English and German description written from the image (`cardImageAlt` in `card.js`).
- **Portraits** went from the bare name to "Portrait of Sanaz Yazdanjoo" / "Porträt von Sanaz Yazdanjoo".
- **"How I Work" diagram** on /about had an English-only alt on the German page; it is now translated, and describes the drawing as well as the four steps.
- **Thumbnails inside links** (/projects grid and list) used the project title as alt, so screen readers read the title twice. They are now `alt=""`, since the link text already names the project (technique H2).

Kept decorative on purpose (`alt=""`): the AI-generated case-study hero illustrations (the `h1` beside them names the project), the previous/next project thumbnails inside their links, and the flower doodle.

`src/test/alt-text.test.js` now fails the build if a component renders an `<img>` with no `alt`, a case-study figure lacks English or German alt text, or a homepage card artefact has no description.

## Follow-up: W3C WAI accessibility principles

Checked against every rule on [W3C WAI: Accessibility Principles](https://www.w3.org/WAI/fundamentals/accessibility-principles/) (updated 15 July 2024).

| Principle | Rule | Status |
|---|---|---|
| Perceivable | Text alternatives for non-text content | Pass: see the alt-text review above |
| Perceivable | Captions and other alternatives for multimedia | Pass: demo videos are silent; each has a text description and a caption |
| Perceivable | Content can be presented in different ways | Pass: headings, lists and landmarks fixed in the first round |
| Perceivable | Content is easier to see and hear | Pass: contrast, 320 px reflow, 200 % text and WCAG text-spacing override checked |
| Operable | Functionality is available from a keyboard | Pass: no keyboard traps; search, figure zoom and certificate dialogs close with Esc and return focus |
| Operable | Users have enough time | Pass: no time limits; videos can be paused; the contact-page status dot now pulses 3 times and stops |
| Operable | No seizures or physical reactions | Pass: nothing flashes; all motion respects reduced motion |
| Operable | Easy to navigate and find content | Pass: unique page titles (CV title fixed), skip link, nav + sitemap + search, visible focus |
| Operable | Input modalities beyond keyboard | Pass: Label in Name and 24 px targets fixed in the first round |
| Understandable | Text is readable and understandable | Pass: `lang` switches with the language; the language button carries its own `lang` |
| Understandable | Predictable | Pass: same navigation on every page; links that open a new tab now say so to screen readers |
| Understandable | Help avoid and correct mistakes | Pass: the chat field now has a label; errors are announced with `role="alert"` |
| Robust | Compatible with user tools | Pass: search results no longer nest a link inside a listbox option |

Fixes in this round:

- **Chat assistant field** had only a placeholder; it now has an accessible name and a visible focus ring (3.3.2, 4.1.2).
- **Site search results** were links inside `role="option"`, a nested interactive control. Options now navigate directly when clicked; arrow keys and Enter work as before (4.1.2).
- **Links that open a new tab** (LinkedIn, GitHub, Figma, certificate verification and more) now include "(opens in a new tab)" for screen readers (`NewTabHint`, technique G201).
- **CV page title** was "UX Engineer — Sanaz Yazdanjoo", almost the same as the home page title; it is now "Curriculum Vitae / Lebenslauf — Sanaz Yazdanjoo" (2.4.2).
- **Contact-page status dot** pulsed forever; it now stops after three pulses (2.2.2).
- **CV sidebar name** wraps instead of overflowing at 200 % text size (1.4.4).

## Still to do

- Screen-reader walkthrough (NVDA + Firefox, VoiceOver + Safari) of the home page, one case study and the contact page.
- Check the Cookiebot banner with keyboard and screen reader on the live site.
- Captions or a text description for the demo videos if they ever gain sound (they are muted today, so 1.2.x does not apply).
