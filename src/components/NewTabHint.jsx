// Screen-reader-only note for links that open a new tab.
//
// Sighted visitors get the up-right arrow; screen-reader users would
// otherwise land in a new tab with no warning and a dead Back button
// (WCAG technique G201; W3C principle "content operates in predictable ways").
// Put it last inside the <a>, after the visible text, so the accessible name
// still starts with what is on screen (2.5.3 Label in Name).

import React from "react";
import { useTranslation } from "../context/LanguageContext";

export function NewTabHint() {
  const { t } = useTranslation();
  return <span className="sr-only"> {t("common.opensInNewTab")}</span>;
}
