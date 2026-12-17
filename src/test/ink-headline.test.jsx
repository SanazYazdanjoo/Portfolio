import React from "react";
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { InkHeadline } from "../components/InkHeadline";

// The ink-in split is animation only: the heading must still read as the
// exact sentence, with the last two words under the drawn underline.
describe("InkHeadline", () => {
  const text = "I connect user evidence with technical implementation.";

  it("keeps the headline text intact", () => {
    const { container } = render(<h1><InkHeadline text={text} /></h1>);
    expect(container.querySelector("h1").textContent).toBe(text);
    expect(container.querySelectorAll(".fx-word")).toHaveLength(7);
  });

  it("puts the last two words under the underline, hidden from assistive tech", () => {
    const { container } = render(<h1><InkHeadline text={text} /></h1>);
    const host = container.querySelector(".fx-underline-host");
    expect(host.textContent).toBe("technical implementation.");
    expect(host.querySelector("svg").getAttribute("aria-hidden")).toBe("true");
  });

  it("handles a one-word headline", () => {
    const { container } = render(<h1><InkHeadline text="Hello" /></h1>);
    expect(container.textContent).toBe("Hello");
  });
});
