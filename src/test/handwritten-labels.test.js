// The drawn pills and the ghost section numbers share the handwritten face.
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

const read = (f) => readFileSync(f, "utf8");
const rule = (css, selector) => css.slice(css.indexOf(`${selector} {`)).split("}")[0];

describe("handwritten labels", () => {
  it("every skill pill uses .pill-label and never capitals or the mono face", () => {
    for (const file of ["SkillTagRow", "Badge", "TagChip"]) {
      const src = read(`src/components/${file}.jsx`);
      expect(src, file).toContain("pill-label");
      const pill = src.match(/[^`"]*(?:rule-pill|pill-label)[^`"]*/g).join(" ");
      expect(pill, file).not.toMatch(/\buppercase\b|font-mono/);
    }
    const css = rule(read("src/styles/theme.css"), ".pill-label");
    expect(css).toContain("var(--font-hand)");
    expect(css).not.toContain("text-transform");
  });

  it("the ghost number is a solid handwritten fill, hidden from screen readers", () => {
    const css = rule(read("src/styles/designer-layer.css"), "html .taste-numeral");
    expect(css).toContain("var(--font-family-hand)");
    expect(css).toContain("user-select: none");
    expect(css).not.toContain("text-stroke");
    for (const file of ["src/pages/About.jsx"]) {
      expect(read(file)).toMatch(/className="taste-numeral" aria-hidden="true"/);
    }
    // The homepage counts its sections once, in the kicker.
    expect(read("src/pages/Home.jsx")).not.toContain("taste-numeral");
  });

  it("the homepage and the case studies share one handwritten kicker", () => {
    const css = read("src/styles/designer-layer.css");
    expect(css).toMatch(/html \.hand-kicker,\s*html \.cs-page \.cs-kicker \{[^}]*var\(--font-family-hand\)[^}]*text-transform: none/);
    const home = read("src/pages/Home.jsx");
    expect(home).toContain('<p className="hand-kicker">{eyebrow}</p>');
    // The cursor's ink trail must not draw across the headings.
    expect(home).toMatch(/taste-heading`\} data-no-sketch="true"/);
  });
});
