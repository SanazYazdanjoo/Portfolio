// The colophon strip between About and Contact: how this site was made, and
// a direct link to its source. It sits on plain paper on purpose, so the warm
// About band and the Contact band never touch.
//
// The stack it names is this repository's own. The repo is one click away, so
// a technology that is not in it does not belong in the sentence.

import React from "react";
import { useTranslation } from "../context/LanguageContext";
import { REPO_URL } from "../data/site";
import { HandArrow } from "./HandArrow";
import { NewTabHint } from "./NewTabHint";

export function BuildNote() {
  const { t } = useTranslation();

  return (
    <aside className="py-s48" aria-label={t("home.build.label")}>
      <div className="grid-12 items-center">
        <p className="md:col-span-8 text-lead text-text">
          <strong className="font-bold text-text-display">{t("home.build.lead")}</strong>{" "}
          {t("home.build.body")}
        </p>
        <div className="md:col-start-9 md:col-span-4 mt-s20 md:mt-0 flex md:justify-end">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-s8 text-body font-medium text-primary-600 border-b rule-b pb-s2
                       hover:text-primary-500 transition-colors duration-200 focus-ring"
          >
            {t("home.build.link")} <HandArrow />
            <NewTabHint />
          </a>
        </div>
      </div>
    </aside>
  );
}
