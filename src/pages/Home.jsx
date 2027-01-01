// The homepage, built to the "Ink & Bloom" design reference
// (templates/portfolio-homepage).
//
// Structure, section by section, exactly as the reference lays it out:
//
//   hero      72px top / 88px bottom · text cols 1-7 · portrait cols 9-12
//   work      88px · heading and context note, 56px below it the flagship
//             cards, then the compact "More Experiments" rows
//   about     88px · warm band, ruled top and bottom
//             heading full width · bio cols 1-6 · timeline cols 8-12 ·
//             expertise in three pipeline groups, 4 cols each
//   build     48px · the colophon strip, on plain paper
//   contact   88px · warm band, ruled top
//             heading full width · availability, email, links, colophon
//             cols 1-7, on the heading's own axis
//
// No component on this page sets a size or a length of its own: every value
// is a token from the reference's scale (see theme.css) reached through a
// Tailwind key. design-system.test.js fails the build on any that is not.

import React from "react";
import { Hero } from "../components/Hero";
import { UntangleLine } from "../components/UntangleLine";
import { AboutBio } from "../components/AboutMe";
import { StackedProjectCard } from "../components/StackedProjectCard";
import { sortedProjects } from "../data/projects";
import { profileData as rawProfile } from "../data/profile";
import { SkillTagRow } from "../components/SkillTagRow";
import { CompactProjectCard } from "../components/CompactProjectCard";
import { BuildNote } from "../components/BuildNote";
import { ComingSoonRow } from "../components/ComingSoonRow";
import { HomeContact } from "../components/HomeContact";
import { useLocalizedProfile } from "../hooks/useLocalizedProfile";
import { useInViewReveal, revealClass } from "../hooks/useReveal";
import { useTranslation } from "../context/LanguageContext";
import CareerArc from "../components/CareerArc";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { EmptyState } from "../components/EmptyState";

// Eyebrow + heading. The eyebrow is the handwritten .hand-kicker the case
// studies use, and the heading is the section role, 34px, in every section
// without exception. data-no-sketch lifts the cursor's ink trail here, so
// the drawn curve never crosses the heading or its note.
function SectionHeading({ eyebrow, heading, note }) {
  const [ref, inView] = useInViewReveal({ amount: 0.2 });
  return (
    <div ref={ref} className={`${revealClass(inView)} taste-heading`} data-no-sketch="true" style={{ "--reveal-dur": "0.3s" }}>
      <span className="taste-numeral" aria-hidden="true">{String(eyebrow).match(/^\d+/)?.[0]}</span>
      <p className="hand-kicker">{eyebrow}</p>
      <h2 className="text-h2 font-display font-bold text-text-display">{heading}</h2>
      {note && <p className="heading-note mt-s12 text-small text-dim">{note}</p>}
    </div>
  );
}

export default function Home() {
  const profileData = useLocalizedProfile(rawProfile);
  const localizedProjects = useLocalizedProfile(sortedProjects);
  const { t } = useTranslation();

  useDocumentMeta({
    title: `${profileData.name} — ${profileData.role}`,
    description: profileData.profileSummary,
  });

  const onHome     = localizedProjects.filter((p) => !p.excludeFromHome);
  const live       = onHome.filter((p) => p.status !== "coming-soon");
  const flagship   = live.filter((p) => p.homeTier !== "secondary");
  const secondary  = live.filter((p) => p.homeTier === "secondary");
  const comingSoon = onHome.filter((p) => p.status === "coming-soon");
  const hasAnyProjects = live.length > 0 || comingSoon.length > 0;

  return (
    <div className="w-full">

      {/* Hero — the one section the reference gives a different top pad. */}
      <section id="Hero-Section" className="pb-s88" style={{ paddingTop: "var(--hero-pad-top)" }}>
        <Hero data={profileData} />
      </section>

      <section id="projects" className="section-pad scroll-mt-s56">
        <div className="grid-12 mb-s56">
          <div className="md:col-span-7">
            <SectionHeading
              eyebrow={t("home.projects.kicker")}
              heading={t("projects.heading")}
              note={t("home.projects.note")}
            />
          </div>
        </div>

        {hasAnyProjects ? (
          <div>
            {flagship.map((project, i) => (
              <StackedProjectCard key={project.slug} project={project} index={i} />
            ))}
            {comingSoon.map((project, i) => (
              <ComingSoonRow key={project.slug} project={project} index={flagship.length + i} />
            ))}
            {secondary.length > 0 && (
              <div className="pt-s48">
                <div className="grid-12">
                  <h3 className="md:col-span-12 text-card-title font-display font-bold text-text border-t rule-t pt-s32">
                    {t("home.projects.more")}
                  </h3>
                </div>
                {secondary.map((project) => (
                  <CompactProjectCard key={project.slug} project={project} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid-12">
            <div className="md:col-span-12">
              <EmptyState title={t("home.projects.empty")} />
            </div>
          </div>
        )}
      </section>

      {/* About — the heading runs the full width above the content rather
          than sitting in a sidebar beside it. Below it the bio takes cols
          1-6 (the measure comes from the columns and not from a max-width)
          and the timeline takes cols 8-12, wide enough for its proof lines. */}
      <section
        id="about"
        className="section-pad scroll-mt-s56 bg-surface-warm border-y rule-tb"
      >
        <div className="grid-12">
          <div className="md:col-span-12 mb-s48">
            <SectionHeading eyebrow={t("home.about.kicker")} heading={t("about.heading")} />
          </div>
          <div className="md:col-span-6">
            <AboutBio data={profileData} />
          </div>
          <div className="md:col-start-8 md:col-span-5 mt-s48 md:mt-0">
            <CareerArc variant="compact" />
          </div>
          {/* Core expertise, grouped by the same three stages the hero's
              positioning names, so research and engineering carry equal
              weight. Content: profile.expertiseGroups in data.json. */}
          {profileData.expertiseGroups?.length > 0 && (
            <div className="md:col-span-12 mt-s56">
              <h3 className="text-label font-mono uppercase text-text-meta mb-s24">
                {t("home.about.coreExpertise")}
              </h3>
              <div className="mb-s24"><UntangleLine /></div>
            </div>
          )}
          {profileData.expertiseGroups?.map((group, i) => (
            <div key={group.id} className={`md:col-span-4 ${i > 0 ? "mt-s32 md:mt-0" : ""}`}>
              <h4 className="text-body font-display font-bold text-text mb-s12">{group.title}</h4>
              <SkillTagRow tags={group.items} />
            </div>
          ))}
        </div>
      </section>

      <BuildNote />

      <section
        id="contact"
        className="section-pad scroll-mt-s56 bg-surface-warm border-t rule-t"
      >
        <div className="grid-12">
          <div className="md:col-span-12 mb-s48">
            <SectionHeading
              eyebrow={t("home.contact.kicker")}
              heading={t("contact.headline")}
            />
          </div>
          {/* Column 1, the same axis as the heading above it. */}
          <div className="md:col-span-7">
            <HomeContact data={profileData} />
          </div>
        </div>
      </section>

    </div>
  );
}
