// Section prose renders as one <p> split into a lead sentence and the rest
// (template/Calm.jsx), so its text is no longer a single text node. This
// matcher finds the paragraph by its whole text, for getByText & co.
const norm = (s) => String(s).replace(/\s+/g, " ").trim();

export const proseText = (text) => (_, el) =>
  el?.tagName === "P" && norm(el.textContent) === norm(text);
