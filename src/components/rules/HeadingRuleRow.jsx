import Button from "../common/Button";
import FormField from "../common/FormField";
import { ALIGNMENT_OPTIONS, FONT_OPTIONS } from "../../features/rules/defaultRules";
import "./HeadingRuleRow.css";

/**
 * One row of controls for a single heading style. Reused for Heading 1,
 * Heading 2, etc. - adding a new heading level means adding one object to
 * rules.headings, not writing new UI.
 */
export default function HeadingRuleRow({ rule, onChange, onRemove }) {
  return (
    <div className="heading-row">
      <span className="heading-row__name">{rule.style_name}</span>
      <FormField as="select" label="Font" value={rule.font} options={FONT_OPTIONS} onChange={(v) => onChange("font", v)} />
      <FormField
        label="Size (pt)"
        type="number"
        value={rule.size_pt}
        step="0.5"
        min="1"
        onChange={(v) => onChange("size_pt", v)}
      />
      <FormField
        as="select"
        label="Alignment"
        value={rule.alignment}
        options={ALIGNMENT_OPTIONS}
        onChange={(v) => onChange("alignment", v)}
      />
      <FormField as="checkbox" label="Bold" value={rule.bold} onChange={(v) => onChange("bold", v)} />
      <Button size="sm" variant="ghost" onClick={onRemove}>
        Remove
      </Button>
    </div>
  );
}
