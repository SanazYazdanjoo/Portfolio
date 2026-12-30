// A project in the classic layout (long prose per section, figure groups,
// at-a-glance summary) that uses every optional field the template supports.
// The IBS case study was that fixture until it moved to the numbered
// `sectionBlocks` layout (2026-12); the classic layout still serves the other
// case studies, so its optional fields stay covered here.
import { projectData as ibsData } from "../projects/digitalising-ibs-travel-reimbursements/digitalising-ibs-travel-reimbursements.data";

const both = (text) => ({ en: text, de: `${text} (de)` });
const figure = (name) => ({
  type: "image", src: `/${name}.webp`, span: 2, title: both(`${name} title`), alt: both(`${name} alt`),
});

export const classicData = {
  ...ibsData,
  sectionBlocks: undefined, appendix: undefined, heroCallouts: undefined, heroStats: undefined, heroTags: undefined, heroCta: undefined,
  glance: { problem: both("The problem."), did: both("The work."), stands: both("The status.") },
  about: both("About this project."),
  process: [{ phase: "discover", type: both("Research"), title: both("A step"), annotation: both("What happened.") }],
  challengeQuote: both("The key sentence of the challenge."),
  methodology: both("How the work was done."),
  metrics: [{ value: "3", label: both("things counted") }],
  figures: {
    challenge: [figure("process-map")],
    design: [figure("palette"), figure("sheet")],
  },
};
