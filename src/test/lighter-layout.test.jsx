import { describe, it, expect } from "vitest";
import { screen, fireEvent, within } from "@testing-library/react";
import { renderWithProviders } from "./renderWithProviders";
import ProjectTemplate from "../projects/ProjectTemplate";
import SectionMedia from "../projects/SectionMedia";
import { registerImageDims } from "../utils/imageDims";
import { projectData as deskbirdData } from "../projects/deskbird-hybrid-work/deskbird-hybrid-work.data";
import { classicData } from "./classicFixture";

describe("Lighter case-study layout", () => {
  it("opens with an 'In 30 seconds' summary with its own sentences when the project writes them", () => {
    renderWithProviders(<ProjectTemplate meta={classicData} />);
    const glance = screen.getByRole("region", { name: "In 30 seconds" });
    expect(within(glance).getByText(classicData.glance.problem.en)).toBeInTheDocument();
    expect(within(glance).getByText(classicData.glance.did.en)).toBeInTheDocument();
  });

  it("drops the process gallery when the evidence chain already tells that story", () => {
    const { container } = renderWithProviders(<ProjectTemplate meta={classicData} />);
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

  it("opens with the real picture right under the title, before the facts", () => {
    const { container } = renderWithProviders(<ProjectTemplate meta={deskbirdData} />);
    const header = container.querySelector(".cs-header");
    const order = [...header.querySelectorAll("h1, .cs-product-hero, .cs-metrics, .cs-meta")];
    expect(order.map((el) => el.tagName)).toEqual(["H1", "FIGURE", "DIV", "DL"]);
    expect(container.querySelector(".cs-hero")).toBeNull();
    // Still says which picture is generated.
    expect(within(header).getByText(/Google Gemini/)).toBeInTheDocument();
  });

  it("shows each deskbird step as one sentence and opens the detail on request", () => {
    const { container } = renderWithProviders(<ProjectTemplate meta={deskbirdData} />);
    const steps = container.querySelector("#process-body");
    const toggles = within(steps).getAllByRole("button", { name: "How we did it", hidden: true });
    expect(toggles).toHaveLength(deskbirdData.process.length);
    const full = within(steps).getByText(deskbirdData.process[0].annotation.en);
    expect(full).not.toBeVisible();
    fireEvent.click(toggles[0]);
    expect(full).toBeVisible();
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
