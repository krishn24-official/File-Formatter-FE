import "./IssueCard.css";

const SEVERITY_LABEL = { error: "Error", warning: "Warning", info: "Info" };

export default function IssueCard({ issue }) {
  return (
    <div className={`issue-card issue-card--${issue.severity}`}>
      <div className="issue-card__top">
        <span className={`issue-card__badge issue-card__badge--${issue.severity}`}>
          {SEVERITY_LABEL[issue.severity]}
        </span>
        <span className="issue-card__location">{issue.location}</span>
        {issue.autofixable && <span className="issue-card__fixable">Auto-fixable</span>}
      </div>
      <p className="issue-card__message">{issue.message}</p>
      <div className="issue-card__diff">
        <span>
          <strong>Expected:</strong> {issue.expected}
        </span>
        <span>
          <strong>Found:</strong> {issue.found}
        </span>
      </div>
    </div>
  );
}
