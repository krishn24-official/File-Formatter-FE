const isPositive = (value) => typeof value === "number" && Number.isFinite(value) && value > 0;
const isNonNegative = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0;

/**
 * Client-side checks that mirror what the API would reject, so the user sees a
 * clear message next to the form instead of a failed request.
 * Returns a list of human-readable problems; empty means the rules are valid.
 */
export function validateRules(rules) {
  const errors = [];

  if (!isPositive(rules.body_size_pt)) errors.push("Body text size must be a number greater than 0.");
  if (!isPositive(rules.line_spacing)) errors.push("Line spacing must be a number greater than 0.");

  for (const side of ["top", "bottom", "left", "right"]) {
    if (!isNonNegative(rules.margins[`${side}_inch`])) {
      errors.push(`The ${side} margin must be a number of 0 or more.`);
    }
  }

  for (const heading of rules.headings) {
    if (!isPositive(heading.size_pt)) errors.push(`${heading.style_name} size must be a number greater than 0.`);
  }

  return errors;
}
