import { useMemo } from "react";
import { issueTypeLabel } from "../../features/analysis/issueTypeLabels";
import "./FixSelectionPanel.css";

/**
 * Groups the report's auto-fixable issues by type (e.g. "Font", "Margins")
 * and lets the user check/uncheck which categories to actually apply,
 * instead of an all-or-nothing autofix. `selectedTypes` and `onChange` are
 * controlled from the parent (ResultsPage) so the selection can be passed
 * straight into the autofix thunk.
 */
export default function FixSelectionPanel({ issues, selectedTypes, onChange }) {
  const groups = useMemo(() => {
    const byType = {};
    for (const issue of issues) {
      if (!issue.autofixable) continue;
      byType[issue.type] = (byType[issue.type] || 0) + 1;
    }
    return Object.entries(byType).sort((a, b) => b[1] - a[1]);
  }, [issues]);

  if (groups.length === 0) {
    return <p className="fix-panel__empty">No auto-fixable issues in this report.</p>;
  }

  const allTypes = groups.map(([type]) => type);
  const allSelected = allTypes.every((t) => selectedTypes.includes(t));

  const toggleType = (type) => {
    if (selectedTypes.includes(type)) {
      onChange(selectedTypes.filter((t) => t !== type));
    } else {
      onChange([...selectedTypes, type]);
    }
  };

  const toggleAll = () => {
    onChange(allSelected ? [] : allTypes);
  };

  return (
    <div className="fix-panel">
      <label className="fix-panel__row fix-panel__row--all">
        <input type="checkbox" checked={allSelected} onChange={toggleAll} />
        <span className="fix-panel__label">Select all</span>
        <span className="fix-panel__count">{issues.filter((i) => i.autofixable).length} fixable issues</span>
      </label>

      <div className="fix-panel__divider" />

      {groups.map(([type, count]) => (
        <label key={type} className="fix-panel__row">
          <input type="checkbox" checked={selectedTypes.includes(type)} onChange={() => toggleType(type)} />
          <span className="fix-panel__label">{issueTypeLabel(type)}</span>
          <span className="fix-panel__count">{count}</span>
        </label>
      ))}
    </div>
  );
}
