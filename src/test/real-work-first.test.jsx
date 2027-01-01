// The real work comes first: on the homepage cards, at the top of every case
// study, and engineering skills stand beside research and design on About.
import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "./renderWithProviders";
import { StackedProjectCard } from "../components/StackedProjectCard";
import About from "../pages/About";
import { fullProjects } from "./fullProjects";

const project = {
  id: "x", title: "X", thumbnail: "/drawing.png", cardImage: "/screen.webp", cardImageAlt: "The real screen",
};

describe("real work first", () => {
  it("shows the artefact on a homepage card, and the drawing only as decoration", () => {
    const { container } = renderWithProviders(<StackedProjectCard project={project} index={0} />);
    expect(screen.getByAltText("The real screen").className).toContain("opacity-100");
    expect(container.querySelector('img[src="/drawing.png"]').className).toContain("opacity-0");
  });

  it("shows the drawing when a project has no artefact", () => {
    const { container } = renderWithProviders(
      <StackedProjectCard project={{ ...project, cardImage: undefined }} index={0} />
    );
    expect(container.querySelector('img[src="/drawing.png"]').className).toContain("opacity-100");
  });

  it("gives every case study a described opening picture", () => {
    for (const p of fullProjects) {
      expect(p.heroScreenshot, p.id).toBeTruthy();
      expect(p.heroScreenshotAlt?.en, p.id).toBeTruthy();
      expect(p.heroScreenshotAlt?.de, p.id).toBeTruthy();
    }
  });

  it("lists coding skills under core expertise on About", () => {
    renderWithProviders(<About />, { route: "/about" });
    expect(screen.getAllByText("React & TypeScript").length).toBeGreaterThan(0);
  });
});
