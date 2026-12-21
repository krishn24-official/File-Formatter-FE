import { defaultRules } from "./defaultRules";

const STORAGE_KEY = "rfc.currentRules.v1";
const MAX_HEADING_LEVEL = 9; // Word ships built-in styles Heading 1 - Heading 9

/**
 * Merge a possibly old or partial rules object (from localStorage or a saved
 * template) over the defaults, so newly added rule fields always have a value.
 */
export function normalizeRules(rules) {
  if (!rules || typeof rules !== "object") return defaultRules;
  return {
    ...defaultRules,
    ...rules,
    margins: { ...defaultRules.margins, ...(rules.margins || {}) },
    headings: Array.isArray(rules.headings) ? rules.headings : defaultRules.headings,
  };
}

export function loadPersistedRules() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeRules(JSON.parse(raw)) : null;
  } catch {
    return null; // storage unavailable (private mode) or corrupt JSON - fall back to defaults
  }
}

export function persistRules(rules) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rules));
  } catch {
    // Quota exceeded / storage disabled: persistence is a convenience, not required.
  }
}

/** The next unused "Heading N" rule, or null when Heading 1-9 are all configured. */
export function nextHeadingRule(rules) {
  const used = new Set(rules.headings.map((h) => h.style_name));
  for (let level = 1; level <= MAX_HEADING_LEVEL; level += 1) {
    const styleName = `Heading ${level}`;
    if (!used.has(styleName)) {
      return { style_name: styleName, font: rules.body_font, size_pt: 12, bold: true, alignment: "left" };
    }
  }
  return null;
}
