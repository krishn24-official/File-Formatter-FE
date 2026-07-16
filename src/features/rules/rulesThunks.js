import { createAsyncThunk } from "@reduxjs/toolkit";
import { rulesApi } from "../../api/rulesApi";

export const fetchRuleTemplates = createAsyncThunk(
  "rules/fetchTemplates",
  async (_, { rejectWithValue }) => {
    try {
      return await rulesApi.listTemplates();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const saveRuleTemplate = createAsyncThunk(
  "rules/saveTemplate",
  async ({ name, description, rules }, { rejectWithValue }) => {
    try {
      return await rulesApi.createTemplate({ name, description, rules });
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);
