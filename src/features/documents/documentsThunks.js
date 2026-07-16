import { createAsyncThunk } from "@reduxjs/toolkit";
import { documentsApi } from "../../api/documentsApi";

// Each thunk wraps exactly one API call. Components dispatch these and read
// loading/error/data state back out of the slice - they never call the api/
// layer directly. Keeping thunks in their own file (vs. inline in the slice)
// keeps documentsSlice.js purely about state shape.

export const uploadDocument = createAsyncThunk(
  "documents/upload",
  async (file, { rejectWithValue }) => {
    try {
      return await documentsApi.upload(file);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const analyzeDocument = createAsyncThunk(
  "documents/analyze",
  async ({ jobId, rules }, { rejectWithValue }) => {
    try {
      return await documentsApi.analyze(jobId, rules);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchReport = createAsyncThunk(
  "documents/fetchReport",
  async (jobId, { rejectWithValue }) => {
    try {
      return await documentsApi.getReport(jobId);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const autofixDocument = createAsyncThunk(
  "documents/autofix",
  async ({ jobId, rules, fixTypes = null }, { rejectWithValue }) => {
    try {
      return await documentsApi.autofix(jobId, rules, fixTypes);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);
