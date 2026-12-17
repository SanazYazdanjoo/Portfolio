import { useTranslation } from "../../context/LanguageContext";
import { MaybeText } from "./MaybeText";
import { Disclosure } from "./Calm";

export function ContributionRow({ contribution }) {
  const { t } = useTranslation();
  const groups = [
    { key: "owned", items: contribution.owned, labelKey: "project.contribution.owned", muted: false },
    { key: "shared", items: contribution.shared, labelKey: "project.contribution.shared", muted: false },
    { key: "notMine", items: contribution.notMine, labelKey: "project.contribution.notMine", muted: true },
  ].filter((g) => g.items && g.items.length > 0);

  if (groups.length === 0) return null;

  // The lead item shows above the disclosure, so the breakdown starts after it.
  const restGroups = groups
    .map((g, i) => (i === 0 ? { ...g, items: g.items.slice(1) } : g))
    .filter((g) => g.items.length > 0);

  return (
    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[140px_1fr] sm:gap-4 py-4 border-b rule-b"
         style={{ breakInside: "avoid" }}>
      <dt className="text-2xs font-black uppercase text-primary-600 pt-0.5">
        {t("project.meta.contribution")}
      </dt>
      <dd className="space-y-3 max-w-measure transition-[max-width] duration-300 ease-smooth">
        {/* The first thing owned, then the full owned / shared / not-mine
            breakdown on request. */}
          <>
            <p className="text-sm leading-relaxed text-text font-medium">
              <MaybeText value={groups[0].items[0]} path={`myContribution.${groups[0].key}[0]`} as="span" />
            </p>
            {restGroups.length > 0 && (
              <Disclosure label={t("project.calm.fullContribution")}>
                <ContributionGroups groups={restGroups} t={t} />
              </Disclosure>
            )}
          </>
      </dd>
    </div>
  );
}

function ContributionGroups({ groups, t }) {
  return (
      <div className="space-y-3">
        {groups.map((g) => (
          <div key={g.key}>
            <p className={`text-2xs font-black uppercase mb-1 ${g.muted ? "text-dim" : "text-text-meta"}`}>
              {t(g.labelKey)}
            </p>
            <ul className={`text-sm leading-relaxed space-y-0.5 ${g.muted ? "text-dim" : "text-text font-medium"}`}>
              {g.items.map((item, i) => (
                <li key={i}>
                  <MaybeText value={item} path={`myContribution.${g.key}[${i}]`} as="span" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
  );
}
