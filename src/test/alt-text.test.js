// Every image on the site has a text alternative (WCAG 1.1.1), in both
// languages. Three guards, because images reach the page three ways:
//
//  1. <img> written in a component        → must carry an alt attribute.
//     alt="" is allowed: it is how a decorative image (AI illustrations,
//     doodles, a thumbnail inside a link that already says its title) tells
//     screen readers to skip it. A missing attribute is never allowed —
//     screen readers then read the file name.
//  2. figures in a case study's data file → every one with a src needs
//     non-empty { en, de } alt text.
//  3. the homepage card's real artefact   → cardImage needs cardImageAlt.
//
// A new image that breaks any of these fails the build (npm run build runs
// the test suite first).

import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { fullProjects } from "./fullProjects";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "..");

function jsxFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "test" ? [] : jsxFiles(path);
    return /\.jsx$/.test(name) ? [path] : [];
  });
}

// Blank out comments (keeping line breaks, so line numbers stay right):
// prose like "no <img>, so a missing thumb…" is not markup.
const stripComments = (code) =>
  code
    .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "))
    .replace(/(^|[^:])\/\/.*$/gm, "$1");

const hasText = (v) => typeof v === "string" && v.trim().length > 0;

// Walk a data tree and collect every object that is a media figure: it has a
// src and is an image or a video (embeds are iframes with their own title).
function collectFigures(node, path, out) {
  if (Array.isArray(node)) {
    node.forEach((n, i) => collectFigures(n, `${path}[${i}]`, out));
  } else if (node && typeof node === "object") {
    const isMedia =
      "src" in node && "alt" in node && node.type !== "embed" && node.type !== "link";
    if (isMedia || ("src" in node && ("caption" in node || "type" in node) && node.type !== "embed")) {
      out.push({ path, figure: node });
    }
    for (const [k, v] of Object.entries(node)) {
      if (k === "alt" || k === "caption") continue;
      collectFigures(v, `${path}.${k}`, out);
    }
  }
}

describe("alt text", () => {
  it("every <img> in a component has an alt attribute", () => {
    const missing = [];
    for (const file of jsxFiles(SRC)) {
      const code = stripComments(readFileSync(file, "utf8"));
      // Each <img ... /> or <img ...> tag, across lines.
      for (const m of code.matchAll(/<img\b([\s\S]*?)\/?>/g)) {
        if (!/\balt\s*=/.test(m[1])) {
          const line = code.slice(0, m.index).split("\n").length;
          missing.push(`${relative(SRC, file)}:${line}`);
        }
      }
    }
    expect(missing, `<img> without alt:\n${missing.join("\n")}`).toEqual([]);
  });

  it("every ProjectPicture is given an alt prop", () => {
    const missing = [];
    for (const file of jsxFiles(SRC)) {
      const code = stripComments(readFileSync(file, "utf8"));
      for (const m of code.matchAll(/<ProjectPicture\b([\s\S]*?)\/>/g)) {
        if (!/\balt\s*=/.test(m[1])) {
          missing.push(`${relative(SRC, file)}:${code.slice(0, m.index).split("\n").length}`);
        }
      }
    }
    expect(missing, `<ProjectPicture> without alt:\n${missing.join("\n")}`).toEqual([]);
  });

  it("every case-study figure has alt text in English and German", () => {
    const bad = [];
    let checked = 0;
    for (const project of fullProjects) {
      const figures = [];
      collectFigures(project, project.slug, figures);
      for (const { path, figure } of figures) {
        if (!figure.src) continue; // "figure in preparation" placeholders
        checked += 1;
        const alt = figure.alt;
        if (!alt || !hasText(alt.en) || !hasText(alt.de)) bad.push(path);
      }
    }
    // Guard the guard: if the walk stops finding figures, this test would
    // pass vacuously.
    expect(checked).toBeGreaterThan(30);
    expect(bad, `figures missing en/de alt:\n${bad.join("\n")}`).toEqual([]);
  });

  it("every homepage card artefact has alt text in English and German", () => {
    const bad = fullProjects
      .filter((p) => p.cardImage)
      .filter((p) => !hasText(p.cardImageAlt?.en) || !hasText(p.cardImageAlt?.de))
      .map((p) => p.slug);
    expect(bad, `cardImage without cardImageAlt: ${bad.join(", ")}`).toEqual([]);
  });
});
