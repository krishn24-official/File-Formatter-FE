# Report Format Checker - Frontend

React + Redux Toolkit (thunk) frontend for uploading a report, setting
formatting rules, and viewing/fixing issues.

## Architecture

```
src/
  api/                     # ALL HTTP calls - components never call axios directly
    axiosClient.js           # shared instance + error normalization
    documentsApi.js
    rulesApi.js

  app/
    store.js                 # configureStore (redux-thunk included by default)
    hooks.js                 # useAppDispatch / useAppSelector

  features/                 # Redux slices, one folder per domain
    documents/
      documentsSlice.js       # state shape + extraReducers for thunk lifecycle
      documentsThunks.js       # createAsyncThunk wrappers around documentsApi
    rules/
      rulesSlice.js           # local form state (no async needed)
      defaultRules.js          # shared constants (mirrors backend defaults)

  components/                # REUSABLE, presentational-first components
    common/                    # Button, Card, FormField, FileUpload, Spinner
    rules/                     # RulesForm (composes FormField), HeadingRuleRow
    analysis/                  # ReportSummary, IssueList, IssueCard
    layout/                    # Header, Container

  pages/                     # Route-level components that COMPOSE the above
    UploadPage.jsx
    ResultsPage.jsx

  App.jsx                    # routing only
  main.jsx                   # Provider + BrowserRouter + global styles
```

## Reuse strategy

- **`FormField`** is the single input primitive (text/number/select/checkbox)
  used by every field in `RulesForm` and `HeadingRuleRow` - one place to change
  input styling or validation behavior.
- **`HeadingRuleRow`** is reused once per heading level (Heading 1, Heading 2, ...).
  Adding a heading level is adding one object to `rules.headings`, not new UI.
- **`IssueCard`** is reused for every issue in `IssueList`, regardless of type/severity.
- **`Button` / `Card`** replace one-off styled `<div>`/`<button>` markup everywhere.

## Redux Thunk flow (example: analyze)

1. `UploadPage` dispatches `analyzeDocument({ jobId, rules })`
2. `documentsThunks.js` calls `documentsApi.analyze(jobId, rules)` (the only
   place that knows the HTTP endpoint shape)
3. `documentsSlice.js` `extraReducers` handle `pending/fulfilled/rejected` and
   update `status`/`report`/`error` - components just read that state back out
   via `useAppSelector`, no manual loading/error state per component.

## Setup

```bash
cd frontend
npm install
npm run dev       # http://localhost:5173, proxies /api to localhost:8000
```

Make sure the backend is running on port 8000 (see `backend/README.md`) -
`vite.config.js` proxies `/api/*` requests there.

## Known v1 limitations

- No auth - anyone with a job ID can view/fix that document.
- Rule templates (save/reuse a formatting preset) has a backend endpoint but
  no dedicated UI yet - `rulesApi.js` is ready to be wired into a "Load preset"
  dropdown in `RulesForm`.
