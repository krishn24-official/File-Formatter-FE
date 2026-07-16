// Maps backend Issue.type values to short, human-readable labels for checkboxes/badges.
export const ISSUE_TYPE_LABELS = {
  FONT_MISMATCH: "Font",
  SIZE_MISMATCH: "Font size",
  BOLD_MISMATCH: "Bold weight",
  ALIGNMENT_MISMATCH: "Alignment",
  LINE_SPACING_MISMATCH: "Line spacing",
  MARGIN_MISMATCH: "Margins",
  MISSING_PAGE_NUMBERS: "Page numbers",
  MISSING_TOC: "Table of contents",
  CITATION_FORMAT: "Citation format",
  HEADING_STYLE_INCONSISTENT: "Heading style",
};

export function issueTypeLabel(type) {
  return ISSUE_TYPE_LABELS[type] || type;
}
