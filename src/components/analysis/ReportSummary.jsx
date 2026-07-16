import "./ReportSummary.css";

export default function ReportSummary({ report }) {
  const errorCount = report.issues.filter((i) => i.severity === "error").length;
  const warningCount = report.issues.filter((i) => i.severity === "warning").length;

  return (
    <div className="report-summary">
      <Stat label="Total issues" value={report.total_issues} />
      <Stat label="Errors" value={errorCount} tone="error" />
      <Stat label="Warnings" value={warningCount} tone="warning" />
      <Stat label="Auto-fixable" value={report.fixable_issues} tone="accent" />
    </div>
  );
}

function Stat({ label, value, tone = "default" }) {
  return (
    <div className={`report-stat report-stat--${tone}`}>
      <span className="report-stat__value">{value}</span>
      <span className="report-stat__label">{label}</span>
    </div>
  );
}
