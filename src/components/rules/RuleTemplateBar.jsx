import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchRuleTemplates, saveRuleTemplate } from "../../features/rules/rulesThunks";
import { loadRules, resetSaveStatus } from "../../features/rules/rulesSlice";
import Button from "../common/Button";
import "./RuleTemplateBar.css";

/**
 * Sits above RulesForm. Lets the user either load a previously saved rule
 * preset (e.g. "My University - BTech Report") or save whatever is currently
 * in the form as a new named preset for next time.
 */
export default function RuleTemplateBar() {
  const dispatch = useAppDispatch();
  const { templates, templatesStatus, saveStatus, currentRules, error } = useAppSelector((state) => state.rules);

  const [selectedId, setSelectedId] = useState("");
  const [newName, setNewName] = useState("");
  const [showSaveInput, setShowSaveInput] = useState(false);

  useEffect(() => {
    if (templatesStatus === "idle") dispatch(fetchRuleTemplates());
  }, [templatesStatus, dispatch]);

  useEffect(() => {
    if (saveStatus === "saved") {
      setShowSaveInput(false);
      setNewName("");
      const timeout = setTimeout(() => dispatch(resetSaveStatus()), 2000);
      return () => clearTimeout(timeout);
    }
  }, [saveStatus, dispatch]);

  const handleLoad = (id) => {
    setSelectedId(id);
    const template = templates.find((t) => t.id === id);
    if (template) dispatch(loadRules(template.rules));
  };

  const handleSave = () => {
    if (!newName.trim()) return;
    dispatch(saveRuleTemplate({ name: newName.trim(), description: null, rules: currentRules }));
  };

  return (
    <div className="template-bar">
      <div className="template-bar__load">
        <label className="template-bar__label">Load a saved preset</label>
        <select value={selectedId} onChange={(e) => handleLoad(e.target.value)} disabled={templates.length === 0}>
          <option value="">
            {templatesStatus === "loading" ? "Loading presets..." : templates.length === 0 ? "No saved presets yet" : "Choose a preset..."}
          </option>
          {templates.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      <div className="template-bar__save">
        {showSaveInput ? (
          <>
            <input
              type="text"
              placeholder="e.g. My University - BTech Report"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              autoFocus
            />
            <Button size="sm" onClick={handleSave} loading={saveStatus === "saving"}>
              Save
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setShowSaveInput(false)}>
              Cancel
            </Button>
          </>
        ) : (
          <Button size="sm" variant="secondary" onClick={() => setShowSaveInput(true)}>
            Save current rules as preset
          </Button>
        )}
        {saveStatus === "saved" && <span className="template-bar__saved-msg">Saved!</span>}
        {saveStatus === "error" && <span className="template-bar__error-msg">{error || "Could not save preset"}</span>}
      </div>
    </div>
  );
}
