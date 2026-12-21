import { configureStore } from "@reduxjs/toolkit";
import documentsReducer from "../features/documents/documentsSlice";
import rulesReducer from "../features/rules/rulesSlice";
import { persistRules } from "../features/rules/rulesStorage";

// configureStore already wires up redux-thunk by default as part of its
// standard middleware - no extra setup needed for our async thunks.
export const store = configureStore({
  reducer: {
    documents: documentsReducer,
    rules: rulesReducer,
  },
});

let lastSavedRules = store.getState().rules.currentRules;
store.subscribe(() => {
  const { currentRules } = store.getState().rules;
  if (currentRules !== lastSavedRules) {
    lastSavedRules = currentRules;
    persistRules(currentRules);
  }
});
