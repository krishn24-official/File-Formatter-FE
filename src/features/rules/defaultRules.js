// Mirrors backend/app/schemas/rules.py::FormattingRules defaults exactly,
// so a freshly loaded form already matches what the API expects.
export const defaultRules = {
  body_font: "Times New Roman",
  body_size_pt: 12,
  line_spacing: 1.5,
  margins: {
    top_inch: 1,
    bottom_inch: 1,
    left_inch: 1,
    right_inch: 1,
  },
  headings: [
    { style_name: "Heading 1", font: "Times New Roman", size_pt: 16, bold: true, alignment: "center" },
    { style_name: "Heading 2", font: "Times New Roman", size_pt: 14, bold: true, alignment: "left" },
  ],
  require_page_numbers: true,
  require_toc: true,
  citation_style: "APA",
};

export const FONT_OPTIONS = ["Times New Roman", "Arial", "Calibri", "Cambria", "Georgia"];
export const CITATION_OPTIONS = ["APA", "MLA", "IEEE", "NONE"];
export const ALIGNMENT_OPTIONS = ["left", "center", "right", "justify"];
