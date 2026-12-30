// The homepage's content contract: work first, bio second, contact last;
// three flagship cards, one compact row, and a build note that names only
// technologies this repository uses.
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { screen, within } from "@testing-library/react";
import { renderWithProviders } from "./renderWithProviders";
import Home from "../pages/Home";
import { projects } from "../data/projects";
import { REPO_URL } from "../data/site";
import en from "../translations/en";
import de from "../translations/de";

describe("homepage", () => {
  it("runs work → about → contact, numbered 01–03 in both languages", () => {
    const { container } = renderWithProviders(<Home />);
    const ids = [...container.querySelectorAll("section[id]")].map((s) => s.id);
    expect(ids).toEqual(["Hero-Section", "projects", "about", "contact"]);
    for (const dict of [en, de]) {
      expect(dict["home.projects.kicker"]).toMatch(/^01 — /);
      expect(dict["home.about.kicker"]).toMatch(/^02 — /);
      expect(dict["home.contact.kicker"]).toMatch(/^03 — /);
    }
  });

  it("shows three flagship cards and EmbraceMe as the one compact row", () => {
    const { container } = renderWithProviders(<Home />);
    const hrefs = [...container.querySelectorAll("#projects article a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual([
      "/projects/digitalising-ibs-travel-reimbursements",
      "/projects/deskbird-hybrid-work",
      "/projects/gaze-assisted-input",
      "/projects/embraceme-soft-robotics",
    ]);
    expect(screen.queryByText(en["projects.inProgress"])).toBeNull();
  });

  it("keeps the smart-home case study routable while it is off the homepage", () => {
    const smartHome = projects.find((p) => p.id === "smart-home-control");
    expect(smartHome.excludeFromHome).toBe(true);
    expect(smartHome.href).toBe("/projects/smart-home-control");
  });

  it("marks each career entry Academic or Industry, with a proof line on industry ones", () => {
    const { container } = renderWithProviders(<Home />);
    const about = within(container.querySelector("#about"));
    expect(about.getAllByText(en["home.career.academic"])).toHaveLength(2);
    expect(about.getAllByText(en["home.career.industry"])).toHaveLength(3);
    expect(about.getByText("Built & shipped 10+ production client websites")).toBeInTheDocument();
  });

  it("links the build note to the repo and names only what the repo uses", () => {
    renderWithProviders(<Home />);
    const link = screen.getByRole("link", { name: new RegExp(en["home.build.link"]) });
    expect(link).toHaveAttribute("href", REPO_URL);
    const pkg = JSON.parse(readFileSync("package.json", "utf8"));
    const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
    const named = { React: "react", TypeScript: "typescript", Vite: "vite", "Tailwind CSS": "tailwindcss" };
    for (const dict of [en, de]) {
      for (const [label, dep] of Object.entries(named)) {
        if (dict["home.build.body"].includes(label)) expect(deps, label).toContain(dep);
      }
    }
  });
});
