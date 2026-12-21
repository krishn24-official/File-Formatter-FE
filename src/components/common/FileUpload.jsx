import { useCallback, useRef, useState } from "react";
import "./FileUpload.css";

export default function FileUpload({ onFileSelected, accept = ".docx", disabled = false }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = useCallback(
    (fileList) => {
      const file = fileList?.[0];
      if (file) onFileSelected(file);
    },
    [onFileSelected]
  );

  return (
    <div
      className={`file-upload ${isDragging ? "file-upload--dragging" : ""} ${disabled ? "file-upload--disabled" : ""}`}
      onClick={() => !disabled && inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        if (!disabled) handleFiles(e.dataTransfer.files);
      }}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        disabled={disabled}
        onChange={(e) => {
          handleFiles(e.target.files);
          // Reset so picking the same file again (e.g. after editing it in Word) still fires onChange.
          e.target.value = "";
        }}
      />
      <p className="file-upload__title">Drop your .docx report here, or click to browse</p>
      <p className="file-upload__hint">Only .docx is supported in this version</p>
    </div>
  );
}
