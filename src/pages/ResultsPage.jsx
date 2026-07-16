import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { autofixDocument } from "../features/documents/documentsThunks";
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

  const { jobId, report, status, error } = useAppSelector((state) => state.documents);
  const rules = useAppSelector((state) => state.rules.currentRules);

  // Which issue-type categories are checked for autofix. Defaults to "all
  // fixable" once the report loads, so the old one-click "fix everything"
  // behavior still works out of the box - the checkboxes just let you narrow it down.
  const [selectedTypes, setSelectedTypes] = useState([]);

  useEffect(() => {
    if (!jobId) navigate("/");
  }, [jobId, navigate]);

  useEffect(() => {
    if (report) {
      const allFixable = [...new Set(report.issues.filter((i) => i.autofixable).map((i) => i.type))];
      setSelectedTypes(allFixable);
    }
  }, [report]);

  if (!report) {
    return <Spinner label="Loading analysis..." />;
  }

  const isFixing = status === "fixing";
  const isFixed = status === "fixed";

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
        {error && <p style={{ color: "var(--color-danger)" }}>{error}</p>}
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <Button loading={isFixing} disabled={selectedTypes.length === 0} onClick={handleAutofix}>
            Fix selected ({selectedTypes.length})
          </Button>
          {isFixed && (
            <Button variant="secondary" onClick={() => window.open(documentsApi.downloadUrl(jobId), "_blank")}>
              Download corrected .docx
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
