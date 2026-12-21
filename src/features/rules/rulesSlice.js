import { createSlice } from "@reduxjs/toolkit";
import { defaultRules } from "./defaultRules";
import { loadPersistedRules, nextHeadingRule, normalizeRules } from "./rulesStorage";
import { fetchRuleTemplates, saveRuleTemplate } from "./rulesThunks";

const initialState = {
  // Restored from localStorage so a page refresh keeps the user's rules - and the
  // results page re-fixes with the same rules the document was analyzed with.
  currentRules: loadPersistedRules() ?? defaultRules,
  templates: [],
  templatesStatus: "idle", // idle | loading | loaded | error
  saveStatus: "idle", // idle | saving | saved | error
  error: null,
};

const rulesSlice = createSlice({
  name: "rules",
  initialState,
  reducers: {
    // Shallow field update, e.g. updateField({ path: "body_font", value: "Arial" })
    updateField(state, action) {
      const { path, value } = action.payload;
      setDeep(state.currentRules, path, value);
    },
    updateHeadingRule(state, action) {
      const { index, field, value } = action.payload;
      state.currentRules.headings[index][field] = value;
    },
    addHeadingRule(state) {
      const rule = nextHeadingRule(state.currentRules);
      if (rule) state.currentRules.headings.push(rule);
    },
    removeHeadingRule(state, action) {
      state.currentRules.headings.splice(action.payload, 1);
    },
    resetRules(state) {
      state.currentRules = defaultRules;
    },
    loadRules(state, action) {
      state.currentRules = normalizeRules(action.payload);
    },
    resetSaveStatus(state) {
      state.saveStatus = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRuleTemplates.pending, (state) => {
        state.templatesStatus = "loading";
      })
      .addCase(fetchRuleTemplates.fulfilled, (state, action) => {
        state.templatesStatus = "loaded";
        state.templates = action.payload;
      })
      .addCase(fetchRuleTemplates.rejected, (state, action) => {
        state.templatesStatus = "error";
        state.error = action.payload;
      })

      .addCase(saveRuleTemplate.pending, (state) => {
        state.saveStatus = "saving";
        state.error = null;
      })
      .addCase(saveRuleTemplate.fulfilled, (state, action) => {
        state.saveStatus = "saved";
        state.templates.push(action.payload);
      })
      .addCase(saveRuleTemplate.rejected, (state, action) => {
        state.saveStatus = "error";
        state.error = action.payload;
      });
  },
});

// Small helper so components can dispatch `updateField({ path: "margins.top_inch", value: 1.5 })`
// without every nested field needing its own reducer.
function setDeep(obj, path, value) {
  const keys = path.split(".");
  let target = obj;
  for (let i = 0; i < keys.length - 1; i += 1) {
    target = target[keys[i]];
  }
  target[keys[keys.length - 1]] = value;
}

export const {
  updateField,
  updateHeadingRule,
  addHeadingRule,
  removeHeadingRule,
  resetRules,
  loadRules,
  resetSaveStatus,
} = rulesSlice.actions;
export default rulesSlice.reducer;
