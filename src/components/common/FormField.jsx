import "./FormField.css";

/**
 * Wraps a label + control so every rules-form row looks identical without
 * repeating <label>/<input> boilerplate. `as` picks the control type.
 */
export default function FormField({
  label,
  as = "input", // input | select | checkbox
  type = "text",
  value,
  onChange,
  options = [], // for select
  step,
  min,
  max,
  hint,
}) {
  return (
    <label className={`form-field ${as === "checkbox" ? "form-field--checkbox" : ""}`}>
      {as === "checkbox" ? (
        <>
          <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
          <span className="form-field__label">{label}</span>
        </>
      ) : (
        <>
          <span className="form-field__label">{label}</span>
          {as === "select" ? (
            <select value={value} onChange={(e) => onChange(e.target.value)}>
              {options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={type}
              value={value ?? ""}
              step={step}
              min={min}
              max={max}
              onChange={(e) =>
                onChange(type === "number" ? toNumberOrEmpty(e.target.value) : e.target.value)
              }
            />
          )}
        </>
      )}
      {hint && <span className="form-field__hint">{hint}</span>}
    </label>
  );
}

// Keep an emptied number field as "" (so the user can retype) rather than NaN,
// which React can't render and which JSON-serialises to null. validateRules()
// blocks submission while any field is empty.
function toNumberOrEmpty(raw) {
  return raw === "" ? "" : Number(raw);
}
