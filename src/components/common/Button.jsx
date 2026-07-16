import "./Button.css";

/**
 * Generic button used everywhere in the app instead of raw <button> tags,
 * so spacing/variants/disabled-state styling stays consistent in one place.
 */
export default function Button({
  children,
  variant = "primary", // primary | secondary | danger | ghost
  size = "md", // sm | md | lg
  disabled = false,
  loading = false,
  type = "button",
  onClick,
  fullWidth = false,
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--${size} ${fullWidth ? "btn--full" : ""}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? <span className="btn__spinner" aria-hidden="true" /> : null}
      <span>{loading ? "Working..." : children}</span>
    </button>
  );
}
