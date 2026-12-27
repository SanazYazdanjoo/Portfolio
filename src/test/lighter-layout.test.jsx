import { describe, it, expect } from "vitest";
import { screen, fireEvent, within } from "@testing-library/react";
import { renderWithProviders } from "./renderWithProviders";
import ProjectTemplate from "../projects/ProjectTemplate";
import SectionMedia from "../projects/SectionMedia";
import { registerImageDims } from "../utils/imageDims";
import { projectData as deskbirdData } from "../projects/deskbird-hybrid-work/deskbird-hybrid-work.data";
import { projectData as ibsData } from "../projects/digitalising-ibs-travel-reimbursements/digitalising-ibs-travel-reimbursements.data";

describe("Lighter case-study layout", () => {
  it("opens with an 'In 30 seconds' summary with its own sentences when the project writes them", () => {
    renderWithProviders(<ProjectTemplate meta={ibsData} />);
    const glance = screen.getByRole("region", { name: "In 30 seconds" });
    expect(within(glance).getByText(ibsData.glance.problem.en)).toBeInTheDocument();
    expect(within(glance).getByText(ibsData.glance.did.en)).toBeInTheDocument();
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

  it("places the hero illustration under the header at a capped width, not as a banner", () => {
    const { container } = renderWithProviders(<ProjectTemplate meta={deskbirdData} />);
    const hero = container.querySelector(".cs-hero");
    expect(hero).not.toBeNull();
    expect(hero.className).toMatch(/max-w-\[760px\]/);
    expect(container.querySelector(".cs-column").contains(hero)).toBe(true);
  });

  it("marks a very wide lead figure so the split layout can stack it", () => {
    registerImageDims("/wide-test.webp", 2400, 800);
    registerImageDims("/square-test.webp", 800, 800);
    const { container, unmount } = renderWithProviders(
      <SectionMedia items={[{ src: "/wide-test.webp", alt: "W" }, { src: "/b.webp", alt: "B" }]} />
    );
    expect(container.querySelector("[data-media-lead]")).toHaveAttribute("data-shape", "wide");
    unmount();
    const { container: c2 } = renderWithProviders(
      <SectionMedia items={[{ src: "/square-test.webp", alt: "S" }, { src: "/b.webp", alt: "B" }]} />
    );
    expect(c2.querySelector("[data-media-lead]")).not.toHaveAttribute("data-shape");
  });
});
