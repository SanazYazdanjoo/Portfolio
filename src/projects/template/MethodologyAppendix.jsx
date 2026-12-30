// The page's one collapsible: all background a first-pass reader can skip.
// Closed by default, always in the DOM (prerendered HTML and print keep it).
import { useState } from "react";
import { Chevron } from "./Chevron";
import { SectionBlocks } from "./SectionBlocks";

export function MethodologyAppendix({ meta }) {
  const [open, setOpen] = useState(false);
  const appendix = meta.appendix;
  if (!appendix) return null;
  return (
    <section id="appendix" className="cs-section cs-appendix scroll-mt-6 md:scroll-mt-32">
      <h2 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="appendix-body"
          onClick={() => setOpen((v) => !v)}
          className="group flex w-full items-center justify-between gap-4 border-0 bg-transparent p-0 text-left font-display text-2xl font-extrabold leading-tight tracking-tight text-text focus-ring md:text-3xl"
        >
          <span>{appendix.title}</span>
          <span className="shrink-0 text-primary-600"><Chevron isOpen={open} className="h-6 w-6" /></span>
        </button>
      </h2>
      <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-text-meta">{appendix.summary}</p>
      <div id="appendix-body" hidden={!open} className="pt-4 print:!block">
        <SectionBlocks blocks={appendix.blocks} meta={meta} />
      </div>
    </section>
  );
}
