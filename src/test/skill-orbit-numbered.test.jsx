// The floating skill pills on the numbered layout. PR 40 switched them off
// there, and Sanaz asked for them back, so this pins that they appear.
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { motionValue } from "framer-motion";
import { useSkillOrbit } from "../projects/template/SkillOrbit";
import { projectData as ibs } from "../projects/digitalising-ibs-travel-reimbursements/digitalising-ibs-travel-reimbursements.data";

const IDS = ["challenge", "solution", "design", "prototype", "results"];
const activeSections = IDS.map((id) => ({ id }));
let top;

beforeEach(() => {
  top = 900;
  vi.stubGlobal("matchMedia", (query) => ({
    matches: query.includes("1536px"), media: query,
    addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
  }));
  const first = document.createElement("section");
  first.id = "challenge";
  first.getBoundingClientRect = () => ({ top });
  document.body.appendChild(first);
});
afterEach(() => {
  document.getElementById("challenge").remove();
  vi.unstubAllGlobals();
});

const orbit = (activeId, scrollY = motionValue(0), floatInFirst = true) =>
  renderHook(() => useSkillOrbit({
    tags: ibs.tags, tagEvidence: ibs.tagEvidence, activeId, activeSections, scrollY, floatInFirst,
  })).result;

describe("floating skill pills on the numbered layout", () => {
  it.each(IDS.slice(1))("floats skills beside %s", (id) => {
    expect(orbit(id).current.pills.length).toBeGreaterThan(0);
  });

  it("waits for the hero to scroll away before floating the first section's skills", () => {
    const scrollY = motionValue(0);
    const result = orbit("challenge", scrollY);
    expect(result.current.pills).toEqual([]);
    top = 100;
    act(() => scrollY.set(800));
    expect(result.current.pills).toContain("UX Research");
    top = 900;
    act(() => scrollY.set(0));
    expect(result.current.pills).toEqual([]);
  });

  it("keeps the first section empty on the classic layout, where the pills live in the header", () => {
    const scrollY = motionValue(0);
    const result = orbit("challenge", scrollY, false);
    top = 100;
    act(() => scrollY.set(800));
    expect(result.current.pills).toEqual([]);
  });
});
