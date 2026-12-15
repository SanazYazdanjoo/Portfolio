// The Education section once shipped with only the degree names: the page read
// `date` and `institution`, the data says `year` and `school`.
import { describe, it, expect } from "vitest";
import { screen, within } from "@testing-library/react";
import { renderWithProviders } from "./renderWithProviders";
import { profileData } from "../data/profile";
import { formatPeriod } from "../utils/formatPeriod";
import de from "../translations/de";
import CV from "../pages/CurriculumVitae";

describe("CV education", () => {
  it("shows school and dates for every degree", () => {
    renderWithProviders(<CV />);
    const section = within(document.getElementById("education"));
    for (const edu of profileData.education) {
      expect(section.getByText(edu.school, { exact: false })).toBeInTheDocument();
      expect(section.getByText(edu.year)).toBeInTheDocument();
    }
    expect(section.getByText(profileData.education[0].grade.en)).toBeInTheDocument();
    expect(screen.getByText("12/2024 – Present")).toBeInTheDocument();
  });

  it("translates an open-ended date range into German", () => {
    expect(formatPeriod("12/2024 – Present", (key) => de[key])).toBe("12/2024 – heute");
  });
});
