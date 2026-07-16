import { createSlice } from "@reduxjs/toolkit";
import { analyzeDocument, autofixDocument, fetchReport, uploadDocument } from "./documentsThunks";

const initialState = {
  jobId: null,
  originalFilename: null,
  status: "idle", // idle | uploading | uploaded | analyzing | analyzed | fixing | fixed | error
  report: null, // { total_issues, fixable_issues, issues: [] }
  error: null,
};

const documentsSlice = createSlice({
  name: "documents",
  initialState,
  reducers: {
    resetDocumentState() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      // upload
      .addCase(uploadDocument.pending, (state) => {
        state.status = "uploading";
        state.error = null;
      })
      .addCase(uploadDocument.fulfilled, (state, action) => {
        state.status = "uploaded";
        state.jobId = action.payload.job_id;
        state.originalFilename = action.payload.original_filename;
      })
      .addCase(uploadDocument.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload;
      })

      // analyze
      .addCase(analyzeDocument.pending, (state) => {
        state.status = "analyzing";
        state.error = null;
      })
      .addCase(analyzeDocument.fulfilled, (state, action) => {
        state.status = "analyzed";
        state.report = action.payload;
      })
      .addCase(analyzeDocument.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload;
      })

      // fetch existing report
      .addCase(fetchReport.fulfilled, (state, action) => {
        state.report = action.payload;
      })

      // autofix
      .addCase(autofixDocument.pending, (state) => {
        state.status = "fixing";
        state.error = null;
      })
      .addCase(autofixDocument.fulfilled, (state) => {
        state.status = "fixed";
      })
      .addCase(autofixDocument.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload;
      });
  },
});

export const { resetDocumentState } = documentsSlice.actions;
export default documentsSlice.reducer;
