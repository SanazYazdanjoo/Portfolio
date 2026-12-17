// Date ranges are stored once, with an English "Present" ("12/2024 – Present").
// The meta and llms generators read that word, so it is translated on render.
export function formatPeriod(period, t) {
  return typeof period === "string"
    ? period.replace(/\bPresent\b/i, t("common.present"))
    : period;
}
