import { useState } from "react";
import IssueCard from "./IssueCard";
import "./IssueList.css";

const FILTERS = ["all", "error", "warning", "info"];

export default function IssueList({ issues }) {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? issues : issues.filter((i) => i.severity === filter);

  if (issues.length === 0) {
    return <p className="issue-list__empty">No formatting issues found. Your report looks compliant.</p>;
  }

  return (
    <div className="issue-list">
      <div className="issue-list__filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`issue-list__filter-btn ${filter === f ? "issue-list__filter-btn--active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f === "all" ? `All (${issues.length})` : `${f[0].toUpperCase()}${f.slice(1)} (${issues.filter((i) => i.severity === f).length})`}
          </button>
        ))}
      </div>
      <div className="issue-list__items">
        {filtered.map((issue, idx) => (
          <IssueCard key={idx} issue={issue} />
        ))}
      </div>
    </div>
  );
}
