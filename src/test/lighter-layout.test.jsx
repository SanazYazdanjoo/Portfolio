import { describe, it, expect } from "vitest";
import { screen, fireEvent, within } from "@testing-library/react";
import { renderWithProviders } from "./renderWithProviders";
import ProjectTemplate from "../projects/ProjectTemplate";
import SectionMedia from "../projects/SectionMedia";
import { projectData as ibsData } from "../projects/digitalising-ibs-travel-reimbursements/digitalising-ibs-travel-reimbursements.data";

describe("Lighter case-study layout", () => {
  it("opens with an 'In 30 seconds' summary built from the page's own sentences", () => {
    renderWithProviders(<ProjectTemplate meta={ibsData} />);
    const glance = screen.getByRole("region", { name: "In 30 seconds" });
    expect(within(glance).getByText(ibsData.challengeQuote.en)).toBeInTheDocument();
    expect(within(glance).getByText(ibsData.solutionQuote.en)).toBeInTheDocument();
  });

  it("drops the process gallery when the evidence chain already tells that story", () => {
    const { container } = renderWithProviders(<ProjectTemplate meta={ibsData} />);
    expect(container.querySelector("section#process")).toBeNull();
    expect(container.querySelector("section#about")).not.toBeNull();
  });

  it("shows one figure and keeps the rest behind 'Show N more figures'", () => {
    const items = [
      { src: "/a.webp", alt: "A" },
      { src: "/b.webp", alt: "B" },
      { src: "/c.webp", alt: "C" },
    ];
    renderWithProviders(<SectionMedia items={items} />);
    const toggle = screen.getByRole("button", { name: /show 2 more figures/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: /enlarge figure: a$/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /enlarge figure: b$/i })).not.toBeInTheDocument();
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: /enlarge figure: b$/i })).toBeInTheDocument();
  });
});
