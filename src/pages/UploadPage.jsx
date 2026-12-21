import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { analyzeDocument, uploadDocument } from "../features/documents/documentsThunks";
import { validateRules } from "../features/rules/validateRules";
import Card from "../components/common/Card";
import FileUpload from "../components/common/FileUpload";
import Button from "../components/common/Button";
import RulesForm from "../components/rules/RulesForm";
import RuleTemplateBar from "../components/rules/RuleTemplateBar";

export default function UploadPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { status, error, originalFilename, jobId } = useAppSelector((state) => state.documents);
  const rules = useAppSelector((state) => state.rules.currentRules);

  const isUploading = status === "uploading";
  const isAnalyzing = status === "analyzing";
  const ruleErrors = validateRules(rules);

  const handleFileSelected = async (file) => {
    await dispatch(uploadDocument(file));
  };

  const handleAnalyze = async () => {
    const result = await dispatch(analyzeDocument({ jobId, rules }));
    if (analyzeDocument.fulfilled.match(result)) {
      navigate(`/results/${jobId}`);
    }
  };

  return (
    <div className="upload-page">
      <Card title="1. Upload your report" subtitle="Word (.docx) files only">
        <FileUpload onFileSelected={handleFileSelected} disabled={isUploading} />
        {isUploading && <p style={{ marginTop: "0.75rem" }}>Uploading...</p>}
        {originalFilename && !isUploading && (
          <p style={{ marginTop: "0.75rem", fontSize: "0.9rem" }}>
            Uploaded: <strong>{originalFilename}</strong>
          </p>
        )}
        {error && <p style={{ color: "var(--color-danger)", marginTop: "0.75rem" }}>{error}</p>}
      </Card>

      <div style={{ height: "1.5rem" }} />

      <Card title="2. Set your formatting rules" subtitle="No template? These defaults match a typical BTech/MTech final report">
        <RuleTemplateBar />
        <RulesForm />
      </Card>

      <div style={{ height: "1.5rem" }} />

      {ruleErrors.length > 0 && (
        <ul className="upload-page__rule-errors" role="alert">
          {ruleErrors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}

      <Button size="lg" fullWidth disabled={!jobId || ruleErrors.length > 0} loading={isAnalyzing} onClick={handleAnalyze}>
        Analyze document
      </Button>
    </div>
  );
}
