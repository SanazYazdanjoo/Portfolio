// The contact section: availability, the address at its own display size,
// and one row of three links. The colophon lives in the footer, beside the
// copyright line.

import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "../context/LanguageContext";
import { HandArrow } from "./HandArrow";
import { NewTabHint } from "./NewTabHint";

const LINK =
  "inline-flex items-center gap-s6 text-body font-medium text-text border-b rule-b pb-s2 " +
  "hover:text-primary-600 transition-colors duration-200 focus-ring";

export function HomeContact({ data }) {
  const { contact } = data;
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-s28">
      <p className="doodle-text text-aside text-text">{contact.availability}</p>

      <a
        href={`mailto:${contact.email}`}
        /* overflow-wrap:anywhere, not break-word: in a flex column the
           address's min-content width ignores break-word, so at 390px the
           unbroken address pushed the page wider than the screen. */
        className="text-email font-display font-bold text-text [overflow-wrap:anywhere] max-w-full self-start
                   rule-underline pb-s8
                   hover:text-primary-600 transition-colors duration-200 focus-ring"
      >
        {contact.email}
      </a>

      <div className="flex flex-wrap gap-s24">
        {contact.linkedin && (
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={LINK}>
            LinkedIn <HandArrow direction="up-right" />
            <NewTabHint />
          </a>
        )}
        {contact.github && (
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className={LINK}>
            GitHub <HandArrow direction="up-right" />
            <NewTabHint />
          </a>
        )}
        <Link to="/cv" className={LINK}>{t("nav.cv")} <HandArrow direction="up-right" /></Link>
      </div>
    </div>
  );
}
