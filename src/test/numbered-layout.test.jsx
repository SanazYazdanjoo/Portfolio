// The numbered, product-first layout (`sectionBlocks`), tested on the one case
// study that uses it.
import { describe, it, expect, afterEach } from "vitest";
import { screen, within, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "./renderWithProviders";
import ProjectTemplate from "../projects/ProjectTemplate";
import { projectData as ibs } from "../projects/digitalising-ibs-travel-reimbursements/digitalising-ibs-travel-reimbursements.data";

const IDS = ["challenge", "solution", "design", "prototype", "results"];
const render = () => renderWithProviders(<ProjectTemplate meta={ibs} />);

afterEach(() => window.localStorage.removeItem("portfolio-lang"));

describe("numbered case-study layout", () => {
  it.each(["en", "de"])("%s: exactly five sections, numbered the same in the contents and the kickers", (lang) => {
    window.localStorage.setItem("portfolio-lang", lang);
    const { container } = render();
    const index = container.querySelector(".cs-index[data-numbered]");
    const buttons = within(index).getAllByRole("button");
    expect(buttons.map((b) => b.dataset.sectionId)).toEqual(IDS);
    IDS.forEach((id, i) => {
      const number = String(i + 1).padStart(2, "0");
      expect(buttons[i].textContent).toMatch(new RegExp(`^${number}`));
      expect(container.querySelector(`#${id} .cs-kicker`).textContent).toBe(ibs.sectionTitles[id].kicker[lang]);
      expect(ibs.sectionTitles[id].kicker[lang]).toMatch(new RegExp(`^${number} · `));
    });
  });

  it("keeps the decisions open and folds only supporting detail, which stays in the DOM", () => {
    const { container } = render();
    expect(screen.queryByRole("button", { name: /read more|more figures|more skills/i })).toBeNull();
    const folds = Object.values(ibs.sectionBlocks).flat().filter((b) => b.type === "fold");
    expect(folds).toHaveLength(1);
    for (const fold of folds) {
      const button = screen.getByRole("button", { name: fold.label.en });
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(document.getElementById(button.getAttribute("aria-controls"))).toHaveAttribute("hidden");
    }
    expect(container.querySelectorAll(".cs-fold .cs-decision")).toHaveLength(0);
    const toggle = screen.getByRole("button", { name: ibs.appendix.title.en });
    const body = container.querySelector("#appendix-body");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(body).toHaveAttribute("hidden");
    expect(body.textContent).toContain(ibs.appendix.blocks[0].text.en);
    fireEvent.click(toggle);
    expect(body).not.toHaveAttribute("hidden");
  });

  it("shows each survey quote once, outside the appendix", () => {
    const { container } = render();
    const quotes = [...container.querySelectorAll("blockquote")].map((q) => q.querySelector("p").textContent);
    expect(quotes).toHaveLength(3);
    expect(new Set(quotes).size).toBe(3);
  });

  it("makes no third-party request before consent, and shows a local preview for every embed", () => {
    const { container } = render();
    expect(container.querySelector("iframe")).toBeNull();
    const gates = [...container.querySelectorAll("[data-embed-gate]")];
    expect(gates).toHaveLength(3);
    for (const gate of gates) {
      const img = gate.previousElementSibling;
      expect(img.tagName).toBe("IMG");
      expect(img.getAttribute("src")).not.toMatch(/^https?:/);
      expect(img.alt.length).toBeGreaterThan(10);
    }
    // Two ways to the demo: the button in the hero and the link on the embed.
    const demoLinks = screen.getAllByRole("link", { name: /open live demo/i });
    expect(demoLinks).toHaveLength(2);
    expect(demoLinks[0].closest("header")).not.toBeNull();
    for (const link of demoLinks) {
      expect(link).toHaveAttribute("href", "https://ibs-fktn.vercel.app/");
      expect(link).toHaveAttribute("target", "_blank");
    }
  });

  it("keeps the AI disclosure at the end of the page, not in the header", () => {
    const { container } = render();
    const closing = within(container.querySelector("#results"));
    expect(closing.getByText(ibs.aiAssistance.en)).toBeInTheDocument();
    expect(container.querySelector(".cs-header").textContent).not.toContain(ibs.aiAssistance.en);
  });

  it("keeps every skill tag on the page", () => {
    const { container } = render();
    const section = container.querySelector("#results [data-block='skills']");
    for (const tag of ibs.tags) expect(within(section).getByText(tag)).toBeInTheDocument();
  });

  it("keeps the scope limits visible outside the appendix", () => {
    const { container } = render();
    const page = container.cloneNode(true);
    page.querySelector("#appendix").remove();
    for (const limit of [/formal usability test has not run yet/, /payment step is still manual/, /only partly built/, /fictional data/, /one traced claim, not an average/, /survey is small and self-selected/]) {
      expect(page.textContent).toMatch(limit);
    }
  });

  it("states n=6 and 43+ days once, and keeps methods and role profiles out of the appendix", () => {
    const { container } = render();
    const page = container.cloneNode(true);
    expect(page.textContent.match(/n=6/g)).toHaveLength(1);
    expect(page.textContent.match(/43\+/g)).toHaveLength(1);
    const research = page.querySelector("#challenge");
    expect(research.textContent).toContain(ibs.methods[0].en);
    expect(research.textContent).toContain("Seven role profiles");
    expect(page.querySelector("#appendix").textContent).not.toContain("Seven role profiles");
  });

  it("gives every still figure the same straight frame and an open strip", () => {
    const { container } = render();
    const figures = [...container.querySelectorAll("[data-section-media] figure")];
    expect(figures.length).toBeGreaterThan(8);
    for (const figure of figures) {
      const frame = figure.querySelector(".cs-frame");
      expect(frame).not.toBeNull();
      if (frame.querySelector("[data-embed-gate]")) continue;
      const strip = frame.querySelector("[data-open-strip]");
      expect(strip).not.toBeNull();
      // A figure that opens in place says so; one that opens a document
      // names the document instead.
      if (strip.closest("button")) expect(strip.textContent).toBe("Click to enlarge");
      else expect(strip.closest("a").getAttribute("href")).toMatch(/\.html$/);
    }
  });

  it.each(["en", "de"])("%s: shows the seven role profiles as one scrolling row of real text", (lang) => {
    window.localStorage.setItem("portfolio-lang", lang);
    const { container } = render();
    const row = container.querySelector(".cs-profiles");
    const { profiles } = Object.values(ibs.sectionBlocks).flat().flatMap((b) => b.blocks ?? []).find((b) => b.type === "profiles");
    const cards = row.querySelectorAll('[role="listitem"]');
    expect(cards).toHaveLength(7);
    cards.forEach((card, i) => {
      for (const field of ["name", "role", "quote", "evidence"]) expect(card.textContent).toContain(profiles[i][field][lang]);
    });
    expect(row).toHaveAttribute("tabindex", "0");
  });

  it("scrolls the role profiles with the buttons and stops at the first one", () => {
    const { container } = render();
    const row = container.querySelector(".cs-profiles");
    const calls = [];
    row.scrollBy = (options) => calls.push(options);
    const [previous, next] = container.querySelectorAll(".cs-profiles-button");
    expect(previous).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(previous);
    expect(calls).toHaveLength(0);
    fireEvent.click(next);
    expect(calls).toHaveLength(1);
  });

  it("shows the wireframes and the design system without a click", () => {
    const { container } = render();
    const gates = container.querySelectorAll("#design [data-embed-gate]");
    expect(gates).toHaveLength(2);
    for (const gate of gates) expect(gate.closest("[hidden]")).toBeNull();
  });

  it("lists the skills as text links, not chips", () => {
    const { container } = render();
    const skills = container.querySelector("#results [data-block='skills']");
    expect(skills.querySelectorAll("li")).toHaveLength(ibs.tags.length);
    expect(skills.querySelector(".rule-pill")).toBeNull();
  });

  it("leads with title, call to action and product picture, then the numbers and details", () => {
    const { container } = render();
    const header = container.querySelector(".cs-header");
    const order = [...header.querySelectorAll("h1, .cs-hero-cta, .cs-product-hero, .cs-metrics, .cs-meta")];
    expect(order.map((el) => el.tagName)).toEqual(["H1", "A", "FIGURE", "DIV", "DL"]);
  });

  it("puts the live demo, and only the live demo, on the dark band", () => {
    const { container } = render();
    const bands = container.querySelectorAll(".cs-showcase");
    expect(bands).toHaveLength(1);
    expect(bands[0].querySelectorAll("[data-embed-gate]")).toHaveLength(1);
    expect(within(bands[0]).getByRole("link", { name: /open live demo/i })).toBeInTheDocument();
  });

  it("shows results and limits before the demo and the technical details", () => {
    const { container } = render();
    const text = container.querySelector("article").textContent;
    const at = (s) => text.indexOf(s);
    expect(at("94/120")).toBeGreaterThan(-1);
    expect(at("94/120")).toBeLessThan(at("Limits of the evidence"));
    expect(at("Limits of the evidence")).toBeLessThan(at("Try the web version"));
    expect(at("Try the web version")).toBeLessThan(at("Tech stack"));
    expect(container.querySelector(".cs-metrics").textContent).toContain("94/120");
  });

  it("shows each replaced artefact as its own before and after pair", () => {
    const { container } = render();
    const pairs = container.querySelectorAll(".cs-pair");
    expect(pairs).toHaveLength(4);
    for (const pair of pairs) {
      expect(pair.querySelectorAll("figure img")).toHaveLength(2);
      expect(pair.textContent).toMatch(/Still open:/);
    }
  });

  it("gives every note on the top picture its own phone crop", () => {
    for (const callout of ibs.heroCallouts) expect(callout.phone).toBeTruthy();
    const { container } = render();
    const notes = container.querySelectorAll(".cs-product-hero figcaption li");
    expect(notes).toHaveLength(ibs.heroCallouts.length);
    for (const note of notes) expect(note.querySelector("img")).toHaveClass("md:hidden");
  });
});
