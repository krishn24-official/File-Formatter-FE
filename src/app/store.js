import { configureStore } from "@reduxjs/toolkit";
import documentsReducer from "../features/documents/documentsSlice";
import rulesReducer from "../features/rules/rulesSlice";

// configureStore already wires up redux-thunk by default as part of its
// standard middleware - no extra setup needed for our async thunks.
export const store = configureStore({
  reducer: {
    documents: documentsReducer,
    rules: rulesReducer,
  },
});
