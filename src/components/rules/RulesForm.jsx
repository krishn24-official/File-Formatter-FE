import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { addHeadingRule, removeHeadingRule, updateField, updateHeadingRule } from "../../features/rules/rulesSlice";
import { nextHeadingRule } from "../../features/rules/rulesStorage";
import Button from "../common/Button";
import { CITATION_OPTIONS, FONT_OPTIONS } from "../../features/rules/defaultRules";
import Card from "../common/Card";
import FormField from "../common/FormField";
import HeadingRuleRow from "./HeadingRuleRow";
import "./RulesForm.css";

export default function RulesForm() {
  const dispatch = useAppDispatch();
  const rules = useAppSelector((state) => state.rules.currentRules);

  const setField = (path, value) => dispatch(updateField({ path, value }));

  return (
    <div className="rules-form">
      <Card title="Body text" subtitle="Applied to every non-heading paragraph">
        <div className="rules-form__grid">
          <FormField as="select" label="Font" value={rules.body_font} options={FONT_OPTIONS} onChange={(v) => setField("body_font", v)} />
          <FormField label="Size (pt)" type="number" step="0.5" min="1" value={rules.body_size_pt} onChange={(v) => setField("body_size_pt", v)} />
          <FormField label="Line spacing" type="number" step="0.1" min="1" value={rules.line_spacing} onChange={(v) => setField("line_spacing", v)} />
        </div>
      </Card>

      <Card title="Margins" subtitle="In inches, applied to every section">
        <div className="rules-form__grid">
          <FormField label="Top" type="number" step="0.1" min="0" value={rules.margins.top_inch} onChange={(v) => setField("margins.top_inch", v)} />
          <FormField label="Bottom" type="number" step="0.1" min="0" value={rules.margins.bottom_inch} onChange={(v) => setField("margins.bottom_inch", v)} />
          <FormField label="Left" type="number" step="0.1" min="0" value={rules.margins.left_inch} onChange={(v) => setField("margins.left_inch", v)} />
          <FormField label="Right" type="number" step="0.1" min="0" value={rules.margins.right_inch} onChange={(v) => setField("margins.right_inch", v)} />
        </div>
      </Card>

      <Card title="Headings" subtitle="Style, size, alignment, and weight per heading level">
        {rules.headings.map((rule, index) => (
          <HeadingRuleRow
            key={rule.style_name}
            rule={rule}
            onChange={(field, value) => dispatch(updateHeadingRule({ index, field, value }))}
            onRemove={() => dispatch(removeHeadingRule(index))}
          />
        ))}
        {rules.headings.length === 0 && (
          <p className="rules-form__empty">No heading rules - headings will not be checked.</p>
        )}
        {nextHeadingRule(rules) && (
          <div className="rules-form__add">
            <Button size="sm" variant="secondary" onClick={() => dispatch(addHeadingRule())}>
              + Add {nextHeadingRule(rules).style_name}
            </Button>
          </div>
        )}
      </Card>

      <Card title="Document-wide requirements">
        <div className="rules-form__grid rules-form__grid--checks">
          <FormField as="checkbox" label="Require page numbers" value={rules.require_page_numbers} onChange={(v) => setField("require_page_numbers", v)} />
          <FormField as="checkbox" label="Require table of contents" value={rules.require_toc} onChange={(v) => setField("require_toc", v)} />
          <FormField as="select" label="Citation style" value={rules.citation_style} options={CITATION_OPTIONS} onChange={(v) => setField("citation_style", v)} />
        </div>
      </Card>
    </div>
  );
}
