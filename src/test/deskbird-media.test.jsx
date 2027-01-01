// The deskbird case study resolves figures by filename through a Vite glob
// (see deskbird-hybrid-work.data.js, MEDIA RESOLUTION). These tests pin the
// plumbing: unresolved files stay trackable in source data, but the published
// Deskbird page renders only figures whose image files actually exist.
import { describe, it, expect } from "vitest";
import { screen, within, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "./renderWithProviders";
import { ProcessGallerySection } from "../projects/template/ProcessGallery";
import { projectData } from "../projects/deskbird-hybrid-work/deskbird-hybrid-work.data";
import Project2, { enrichedProjectData } from "../projects/deskbird-hybrid-work/index";
import { useTranslation } from "../context/LanguageContext";

// The template has no language switch of its own (it lives in the site Nav),
// so the test mounts one against the same provider.
function LangToggle() {
  const { toggleLang } = useTranslation();
  return <button type="button" onClick={toggleLang}>toggle-lang</button>;
}

const allFigures = projectData.process
  .flatMap((s) => s.figures ?? [])
  .concat(Object.values(projectData.figures).flat());

const enrichedFigures = enrichedProjectData.process
  .flatMap((s) => s.figures ?? [])
  .concat(Object.values(enrichedProjectData.figures ?? {}).flat());

describe("deskbird media resolution", () => {
  it("every figure carries the fields the renderer needs", () => {
    for (const f of allFigures) {
      expect(typeof f.pendingFile).toBe("string");
      expect(typeof f.alt.en).toBe("string");
      expect(typeof f.alt.de).toBe("string");
      expect([1, 2]).toContain(f.span);
    }
    expect(projectData.process.every((s) => !("imagePath" in s))).toBe(true);
  });

  it("resolves known uploaded base files and keeps unresolved filenames trackable in source data", () => {
    const byFile = new Map(allFigures.map((f) => [f.pendingFile, f]));
    expect(byFile.get("met_ucd-process.png")?.src).toBeTruthy();
    expect(byFile.get("p10_interests-modal.png")?.src).toBeTruthy();

    const missing = [...new Set(allFigures.filter((f) => !f.src).map((f) => f.pendingFile))];
    expect(missing.length).toBeGreaterThan(0);
    expect(missing.every((name) => typeof name === "string" && name.length > 0)).toBe(true);
  });
});

describe("process steps with figures", () => {
  const items = [
    {
      phase: "discover", type: "Study", title: "Step one", annotation: "Did a thing.",
      figures: [
        { src: null, pendingFile: "p01_a.png", alt: "Alt A", caption: "Cap A", span: 2 },
        { src: "/real.png", alt: "Alt B", caption: "Cap B", span: 1 },
      ],
    },
  ];

  it("renders each step's figures through the shared grid", () => {
    renderWithProviders(<ProcessGallerySection items={items} number="03" isOpen onToggle={() => {}} />);
    const step = screen.getByRole("listitem");
    expect(within(step).getByRole("img", { name: "Alt A" })).toHaveTextContent("p01_a.png");
    expect(within(step).getByAltText("Alt B")).toBeInTheDocument();
    expect(within(step).getByText("Cap A")).toBeInTheDocument();
    expect(step.querySelector("[data-section-media]")).not.toBeNull();
  });
});

describe("deskbird page end to end", () => {
  it("renders resolved images only and hides unresolved placeholders in both languages", () => {
    const { container } = renderWithProviders(<><LangToggle /><Project2 /></>, { route: "/projects/deskbird-hybrid-work" });
    const grids = container.querySelectorAll("[data-section-media]");
    const real = () => Array.from(grids).flatMap((g) => Array.from(g.querySelectorAll("figure img")));
    const placeholders = () => Array.from(grids).flatMap((g) => Array.from(g.querySelectorAll("figure [role='img']")));

    // Embeds (the live Figma prototype) render as a click-to-load gate — no
    // iframe until the visitor asks — so they are counted separately from
    // image figures.
    const embedFigures = enrichedFigures.filter((figure) => figure.type === "embed");
    const imageFigures = enrichedFigures.filter((figure) => figure.type !== "embed" && figure.type !== "video");
    const embeds = () => Array.from(grids).flatMap((g) => Array.from(g.querySelectorAll("figure [data-embed-gate]")));

    expect(enrichedFigures.length).toBeGreaterThan(0);
    expect(enrichedFigures.every((figure) => Boolean(figure.src))).toBe(true);
    expect(real()).toHaveLength(imageFigures.length);
    expect(embeds()).toHaveLength(embedFigures.length);
    expect(placeholders()).toHaveLength(0);

    const modal = enrichedProjectData.figures.solution[0];
    // Twice: it opens the page, and it illustrates the Solution.
    expect(screen.getAllByAltText(modal.alt.en)).toHaveLength(2);

    // Do not pin this test to a process-array index: hiding unresolved media can
    // legitimately leave any individual step with zero figures. Instead verify
    // the first actual resolved process figure that has the expected metadata.
    const processFigure = enrichedProjectData.process
      .flatMap((step) => step.figures ?? [])
      .find((figure) => figure?.src && figure?.alt?.en && figure?.alt?.de && figure?.caption?.en && figure?.caption?.de);

    expect(processFigure).toBeTruthy();
    // Folded under "How we did it", so look past the closed panel.
    expect(screen.getByRole("img", { name: processFigure.alt.en, hidden: true })).toBeInTheDocument();
    expect(screen.getByText(processFigure.caption.en)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "toggle-lang" }));
    expect(screen.getAllByAltText(modal.alt.de)).toHaveLength(2);
    expect(screen.getByRole("img", { name: processFigure.alt.de, hidden: true })).toBeInTheDocument();
    expect(screen.getByText(processFigure.caption.de)).toBeInTheDocument();
    expect(placeholders()).toHaveLength(0);
    expect(real()).toHaveLength(imageFigures.length);
    expect(embeds()).toHaveLength(embedFigures.length);
  });
});
