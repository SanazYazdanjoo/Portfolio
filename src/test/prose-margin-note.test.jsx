import { describe, it, expect } from "vitest";
import { renderWithProviders } from "./renderWithProviders";
import ProjectTemplate from "../projects/ProjectTemplate";
import { projectData as gazeData } from "../projects/gaze-assisted-input/gaze-assisted-input.data";

// Section prose opens on its key sentence (template/Calm.jsx). With no
// explicit quote that is the paragraph's own first sentence, and it must
// appear exactly once: the old right-rail pull-quote repeated it word for
// word beside the paragraph.
const firstSentence = (text) => text.match(/^.*?[.!?](?=\s|$)/)[0].trim();

describe("Prose lead sentence", () => {
  it("is shown once, not repeated, for gaze Challenge, Solution and Methodology", () => {
    const { container } = renderWithProviders(<ProjectTemplate meta={gazeData} />);
    for (const id of ["challenge", "solution", "methodology"]) {
      const section = container.querySelector(`section#${id}`);
      const lead = firstSentence(gazeData[id].en);
      const occurrences = section.textContent.split(lead).length - 1;
      expect(occurrences, `${id}: lead sentence repeated`).toBe(1);
    }
  });

  it("still lifts the lead sentence when a project sets no quote", () => {
    const meta = { ...gazeData, challengeQuote: undefined };
    const { container } = renderWithProviders(<ProjectTemplate meta={meta} />);
    const lead = firstSentence(gazeData.challenge.en);
    const hits = [...container.querySelectorAll("section#challenge *")].filter(
      (el) => el.childElementCount === 0 && el.textContent.trim() === lead
    );
    expect(hits.length).toBeGreaterThan(0);
  });
});
