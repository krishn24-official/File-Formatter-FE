import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { autofixDocument, fetchReport } from "../features/documents/documentsThunks";
import { documentsApi } from "../api/documentsApi";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Spinner from "../components/common/Spinner";
import ReportSummary from "../components/analysis/ReportSummary";
import IssueList from "../components/analysis/IssueList";
import FixSelectionPanel from "../components/analysis/FixSelectionPanel";

export default function ResultsPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // The job id lives in the URL, so a refresh (or a shared link) can reload the report.
  const { jobId } = useParams();
  const { jobId: activeJobId, report, reportStatus, reportError, status, error } = useAppSelector(
    (state) => state.documents
  );
  const rules = useAppSelector((state) => state.rules.currentRules);

  const hasReport = report?.job_id === jobId;

  // Which issue-type categories are checked for autofix. Defaults to "all
  // fixable" once the report loads, so the old one-click "fix everything"
  // behavior still works out of the box - the checkboxes just let you narrow it down.
  const [selectedTypes, setSelectedTypes] = useState([]);

  useEffect(() => {
    if (!hasReport) dispatch(fetchReport(jobId));
  }, [hasReport, jobId, dispatch]);

  useEffect(() => {
    if (hasReport) {
      const allFixable = [...new Set(report.issues.filter((i) => i.autofixable).map((i) => i.type))];
      setSelectedTypes(allFixable);
    }
  }, [hasReport, report]);

  if (!hasReport) {
    if (reportStatus === "error") {
      return (
        <Card title="Report not available" subtitle={`Job ID: ${jobId}`}>
          <p style={{ color: "var(--color-danger)" }}>{reportError}</p>
          <Button onClick={() => navigate("/")}>Upload a document</Button>
        </Card>
      );
    }
    return <Spinner label="Loading analysis..." />;
  }

  const isCurrentJob = activeJobId === jobId;
  const isFixing = isCurrentJob && status === "fixing";
  const isFixed = isCurrentJob && status === "fixed";

  const handleAutofix = () => {
    dispatch(autofixDocument({ jobId, rules, fixTypes: selectedTypes }));
  };

  return (
    <div>
      <Card title="Analysis report" subtitle={`Job ID: ${jobId}`}>
        <ReportSummary report={report} />
        <IssueList issues={report.issues} />
      </Card>

      <div style={{ height: "1.5rem" }} />

      <Card title="Fix and download" subtitle="Choose which categories to apply, then generate a corrected copy">
        <FixSelectionPanel issues={report.issues} selectedTypes={selectedTypes} onChange={setSelectedTypes} />

        <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
          Structural issues like a missing Table of Contents can't be auto-fixed and need to be
          added manually in Word.
        </p>
        {isCurrentJob && error && <p style={{ color: "var(--color-danger)" }}>{error}</p>}
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <Button loading={isFixing} disabled={selectedTypes.length === 0} onClick={handleAutofix}>
            Fix selected ({selectedTypes.length})
          </Button>
          {isFixed && (
            <Button variant="secondary" onClick={() => window.open(documentsApi.downloadUrl(jobId), "_blank")}>
              Download corrected .docx
            </Button>
          )}
          <Button variant="ghost" onClick={() => navigate("/")}>
            Check another document
          </Button>
        </div>
      </Card>
    </div>
  );
}
