// About is the narrative page: current positioning first, then the career path
// that produced it, then the way that combination shows up in practice.
// Human-facing profile copy stays in data.json; this page only composes it.

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { profileData as rawProfile } from "../data/profile";
import { SkillTagRow } from "../components/SkillTagRow";
import { useLocalizedProfile } from "../hooks/useLocalizedProfile";
import { voluntaryItems as rawVoluntary } from "../data/voluntary";
import { TESTIMONIALS_PUBLISHED, testimonialItems as rawTestimonials } from "../data/testimonials";
import { useTranslation } from "../context/LanguageContext";
import CareerArc from "../components/CareerArc";
import { HandArrow } from "../components/HandArrow";
import { InkCtaButton } from "../components/Button";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { EASE } from "../utils/motion";
import { EARLY_VIEWPORT, SETTLED } from "../utils/reveal";
import { formatPeriod } from "../utils/formatPeriod";
import { NewTabHint } from "../components/NewTabHint";

// Visible by default: a settle, never a fade from 0 (see utils/reveal.js).
const fadeUp = {
  hidden: { y: 12 },
  show: (i = 0) => ({
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: EASE },
  }),
};

function SectionHeader({ eyebrow, title, sub, num }) {
  return (
    <motion.div
      className="mb-12 taste-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={EARLY_VIEWPORT}
    >
      {num && <span className="taste-numeral" aria-hidden="true">{num}</span>}
      <p className="mb-s8 text-label font-mono uppercase text-primary-600">
        {eyebrow}
      </p>
      <h2 className="type-section">{title}</h2>
      {sub && <p className="mt-5 max-w-xl text-sm leading-relaxed text-dim">{sub}</p>}
    </motion.div>
  );
}

export default function About() {
  const profileData = useLocalizedProfile(rawProfile);
  const voluntaryItems = useLocalizedProfile(rawVoluntary);
  const testimonials = useLocalizedProfile(rawTestimonials);
  const { t } = useTranslation();

  useDocumentMeta({
    title: `${t("about.heading")} — ${profileData.name}`,
    description: profileData.bio,
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-bg">
      {/* Identity: who I am now. */}
      <section className="page-shell relative pb-24 font-sans text-text md:pb-32">
        <div className="relative grid w-full grid-cols-1 items-start gap-y-12 md:grid-cols-12 md:gap-x-10">
          <motion.div
            className="z-10 flex flex-col pt-12 md:col-span-7 md:pt-24"
            initial={{ y: 12 }}
            whileInView={SETTLED}
            viewport={EARLY_VIEWPORT}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <p className="mb-4 text-label font-mono uppercase text-primary-600">
              {profileData.role}
            </p>
            <h1
              className="relative z-10 mb-7 font-display text-display font-extrabold text-text"
              style={{ fontVariationSettings: "'opsz' 96" }}
            >
              {t("about.heading")}
            </h1>
            <p className="max-w-[62ch] text-lg font-normal leading-relaxed text-text">
              {profileData.bio}
            </p>
            {/* What to hire her for, before the career story explains why:
                the homepage's three groups, so engineering stands beside
                research and design here too. Content: profile.expertiseGroups
                in data.json. */}
            {profileData.expertiseGroups?.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-4 text-label font-mono uppercase text-primary-600">
                  {t("cv.skillCategory.core")}
                </h2>
                <div className="flex flex-col gap-5">
                  {profileData.expertiseGroups.map((group) => (
                    <div key={group.id}>
                      <h3 className="mb-2 font-display text-base font-bold text-text">{group.title}</h3>
                      <SkillTagRow tags={group.items} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            id="AboutAvatarImg"
            className="relative z-20 flex justify-end md:col-span-5 md:-mt-16 lg:-mt-24"
            initial={{ y: 12 }}
            whileInView={SETTLED}
            viewport={EARLY_VIEWPORT}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          >
            <div className="relative w-full max-w-[360px]">
              <div className="photo-frame rule-frame-in taste-photo">
                <img
                  src={profileData.aboutImage}
                  alt={t("common.portraitAlt").replace("{name}", profileData.name)}
                  draggable={false}
                    className="protect-photo h-auto w-full object-cover"
                  style={{ aspectRatio: "4/5" }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why this profile exists: the career progression behind the current role. */}
      <section className="relative border-t py-20 rule-t">
        <div className="page-shell">
          <SectionHeader
            num="01"
            eyebrow={t("about.howIGotHere")}
            title={t("about.theBridge")}
          />
          <CareerArc variant="full" />
        </div>
      </section>

      {/* How the positioning works in practice: a familiar Double Diamond
          expressed through the same research-to-validation narrative. */}
      <section className="border-t py-20 rule-t">
        <div className="page-shell">
          <SectionHeader
            num="02"
            eyebrow={t("about.methodology")}
            title={t("about.howIWork")}
          />

          <motion.figure
            className="mx-auto w-fit max-w-full overflow-hidden bg-white"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={EARLY_VIEWPORT}
          >
            <img
              src="/assets/How-I-Work.jpg"
              alt={t("about.howIWorkAlt")}
              className="mx-auto block h-auto w-auto max-w-full"
              loading="lazy"
              decoding="async"
            />
          </motion.figure>
        </div>
      </section>

      {/* Credentials are supporting proof, not the main narrative, so they sit
          after the career + working-method story. */}
      {profileData.certifications && profileData.certifications.length > 0 && (
        <section className="border-t py-20 rule-t">
          <div className="page-shell">
            <SectionHeader
              num="03"
              eyebrow={t("cv.certifications")}
              title={t("credentials.heading")}
            />
            <ul className="max-w-2xl space-y-3">
              {profileData.certifications.slice(0, 4).map((cert, i) => (
                <li
                  key={i}
                  className="flex flex-wrap items-baseline gap-x-2 text-sm text-text-meta"
                >
                  <span className="font-bold text-text">{cert.title}</span>
                  <span className="text-text-meta" aria-hidden="true">&mdash;</span>
                  <span>{cert.provider}</span>
                  {cert.year && <span className="text-dim">({cert.year})</span>}
                </li>
              ))}
            </ul>
            <Link
              to="/credentials"
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-caps text-primary-600 hover:text-primary-500"
            >
              {t("credentials.viewAll")} <HandArrow />
            </Link>
          </div>
        </section>
      )}

      {TESTIMONIALS_PUBLISHED && testimonials.length > 0 && (
        <section className="border-t py-20 rule-t">
          <div className="page-shell">
            <SectionHeader
              num="04"
              eyebrow={t("about.testimonials.eyebrow")}
              title={t("about.testimonials.heading")}
            />
            <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
              {testimonials.map((item, i) => (
                <motion.blockquote
                  key={item.id}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={EARLY_VIEWPORT}
                  className="border-l-2 pl-5 pt-1 rule-edge-l [--rule-line-color:var(--primary-600)]"
                >
                  <p className="font-hand text-quote leading-snug text-text-meta">
                    “{item.quote}”
                  </p>
                  <cite className="mt-4 block not-italic">
                    <span className="block text-sm font-black text-text">{item.name}</span>
                    <span className="mt-1 block text-2xs font-bold uppercase text-dim">
                      {item.role}
                      {item.company && <> · {item.company}</>}
                    </span>
                  </cite>
                  {item.source && (
                    <a
                      href={item.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-2xs font-bold uppercase tracking-caps text-primary-600 hover:text-primary-500"
                    >
                      {t("about.testimonials.source")}
                      <NewTabHint />
                    </a>
                  )}
                </motion.blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {voluntaryItems.length > 0 && (
        <section className="border-t py-20 rule-t">
          <div className="page-shell">
            <motion.p
              className="mb-8 text-label font-mono uppercase text-primary-600"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={EARLY_VIEWPORT}
            >
              {t("about.beyondTheBrief")}
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {voluntaryItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={EARLY_VIEWPORT}
                  className={`group border-t bg-bg px-5 py-5 rule-t transition-colors duration-300 hover:bg-blush-weak dark:hover:bg-[var(--color-blush-100)] ${
                    i % 2 === 1 ? "md:border-l md:rule-l" : ""
                  }`}
                >
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <h3 className="text-sm font-black text-text transition-colors duration-300 dark:group-hover:text-[var(--color-ink-900)]">{item.title}</h3>
                    <span className="ml-4 shrink-0 text-2xs font-semibold uppercase text-secondary-600 transition-colors duration-300 dark:group-hover:text-[var(--color-rose-600)]">
                      {formatPeriod(item.year, t)}
                    </span>
                  </div>
                  <p className="mb-1.5 text-2xs font-bold uppercase text-dim transition-colors duration-300 dark:group-hover:text-[var(--color-ink-700)]">{item.org}</p>
                  {item.desc && <p className="text-xs leading-relaxed text-dim transition-colors duration-300 dark:group-hover:text-[var(--color-ink-700)]">{item.desc}</p>}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t py-20 rule-t">
        <div className="page-shell">
          <motion.div
            className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={EARLY_VIEWPORT}
          >
            <div>
              <p className="mb-s8 text-label font-mono uppercase text-primary-600">
                {t("about.whatsNext")}
              </p>
              <h2 className="type-section">
                <span
                  className="ink-highlight dark:[background-size:100%_1em] dark:[background-position:0_50%]"
                >
                  {profileData.roleSub}
                </span>
              </h2>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-s28 md:flex-nowrap">
              {/* The same pair as the home hero: one ink CTA, one underlined
                  text link. A second, louder button style here made the
                  site's primary action look different on every page. */}
              <InkCtaButton to="/projects">
                {t("about.viewProjects")} <HandArrow />
              </InkCtaButton>
              <Link
                to="/cv"
                className="relative self-center text-body font-medium text-text pb-s2
                           hover:text-primary-600 transition-colors duration-200 focus-ring group/cv"
              >
                {t("about.viewCV")}
                <span
                  aria-hidden="true"
                  style={{ height: "var(--rule-w)" }}
                  className="absolute left-0 right-0 bottom-0 bg-text rule-stroke
                             transition-colors duration-200 group-hover/cv:bg-primary-600"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
