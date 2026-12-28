
import { useState } from "react";
import { uploadFiles } from "../services/api";

import Sidebar from "../components/SideBar";
import Header from "../components/Header";

import {
  UploadCloud,
  FileText,
  FileSpreadsheet,
  File,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_EXTENSIONS = [".csv", ".xlsx", ".pdf"];

export default function UploadPage({
  activePage,
  setActivePage,
  onAnalyticsReceived,
}) {
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [results, setResults] = useState([]);

  const addFiles = (selectedFiles) => {
    setError("");
    setMessage("");

    const validFiles = [];
    const errors = [];

    Array.from(selectedFiles).forEach((file) => {
      const extension = "." + file.name.split(".").pop().toLowerCase();

      if (!ALLOWED_EXTENSIONS.includes(extension)) {
        errors.push(`${file.name}: Unsupported file format.`);
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        errors.push(`${file.name}: File exceeds 10 MB.`);
        return;
      }

      if (file.size === 0) {
        errors.push(`${file.name}: File is empty.`);
        return;
      }

      validFiles.push(file);
    });

    setFiles((previousFiles) => {
      const newFiles = validFiles.filter(
        (newFile) =>
          !previousFiles.some(
            (existingFile) =>
              existingFile.name === newFile.name &&
              existingFile.size === newFile.size &&
              existingFile.lastModified === newFile.lastModified
          )
      );

      if (newFiles.length === 0 && validFiles.length > 0) {
        setMessage("These files have already been selected.");
      }

      return [...previousFiles, ...newFiles];
    });

    if (errors.length > 0) {
      setError(errors.join(" "));
    }
  };

  const removeFile = (indexToRemove) => {
    setFiles((previousFiles) =>
      previousFiles.filter((_, index) => index !== indexToRemove)
    );

    setMessage("");
    setError("");
  };

  const formatFileSize = (size) => {
    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(1)} KB`;
    }

    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  };

  const getFileIcon = (fileName) => {
    const extension = fileName.split(".").pop().toLowerCase();

    if (extension === "csv" || extension === "xlsx") {
      return FileSpreadsheet;
    }

    if (extension === "pdf") {
      return FileText;
    }

    return File;
  };

  
  const handleUploadClick = async () => {
    if (files.length === 0 || uploading) return;

    setUploading(true);
    setError("");
    setMessage("");
    setResults([]);

    try {
      // Upload all selected files in one batch request
      const data = await uploadFiles(files);

      // Store individual file processing results
      setResults(data.files || []);

      // Send combined analytics to the main application
      if (
        data.analytics &&
        Object.keys(data.analytics).length > 0 &&
        onAnalyticsReceived
      ) {
        onAnalyticsReceived(data.analytics);
      }

      setMessage(
        data.message || "All files uploaded and processed successfully!"
      );

      // Clear selected files after successful upload
      setFiles([]);

    } catch (err) {
      console.error("Batch upload error:", err);

      setError(
        err.response?.data?.detail ||
        "Upload failed. Please check your backend server."
      );
    } finally {
      setUploading(false);
    }
  };



  return (
    <div className="min-h-screen bg-[#F8FAF5]">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* Main Content */}
      <div className="ml-64 min-h-screen">

        <Header />

        <main className="space-y-8 p-8">

          {/* Page Heading */}
          <section>
            <h1 className="text-2xl font-bold text-[#670626]">
              Data Upload
            </h1>

            <p className="mt-1 text-sm text-[#73796C]">
              Upload your business documents to discover useful insights.
            </p>
          </section>

          {/* Upload Area */}
          <section className="rounded-2xl border-2 border-dashed border-[#BAD797] bg-white p-10 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#BAD797]/40 text-[#670626]">
              <UploadCloud size={34} />
            </div>

            <h2 className="mt-5 text-lg font-bold text-[#670626]">
              Upload Your Business Data
            </h2>

            <p className="mt-2 text-sm text-[#73796C]">
              Select or drag and drop your files here.
            </p>

            <p className="mt-2 text-xs text-[#73796C]">
              Supported formats: CSV, XLSX, PDF · Maximum 10 MB per file
            </p>

            <label className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#670626] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4F041D]">
              <UploadCloud size={18} />
              Choose Files

              <input
                type="file"
                accept=".csv,.xlsx,.pdf"
                multiple
                className="hidden"
                onChange={(event) => {
                  addFiles(event.target.files);
                  event.target.value = "";
                }}
              />
            </label>

            <p className="mt-3 text-xs text-[#73796C]">
              You can select multiple files.
            </p>

          </section>

          {/* Supported Formats */}
          <section>
            <h3 className="mb-4 font-bold text-[#670626]">
              Supported File Formats
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

              {[
                {
                  name: "CSV Files",
                  detail: "Comma-separated business data",
                  extension: ".csv",
                  icon: FileSpreadsheet,
                },
                {
                  name: "Excel Files",
                  detail: "Microsoft Excel spreadsheets",
                  extension: ".xlsx",
                  icon: FileSpreadsheet,
                },
                {
                  name: "PDF Documents",
                  detail: "Business reports and documents",
                  extension: ".pdf",
                  icon: FileText,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.extension}
                    className="rounded-xl border border-[#E2E9D9] bg-white p-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-[#BAD797]/40 p-3 text-[#670626]">
                        <Icon size={23} />
                      </div>

                      <div>
                        <h4 className="font-semibold text-[#670626]">
                          {item.name}
                        </h4>

                        <p className="text-xs text-[#73796C]">
                          {item.extension}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-[#73796C]">
                      {item.detail}
                    </p>
                  </div>
                );
              })}

            </div>
          </section>

          {/* Selected Files */}
          <section className="rounded-2xl border border-[#E2E9D9] bg-white p-6 shadow-sm">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-[#670626]">
                  Selected Files
                </h3>

                <p className="mt-1 text-sm text-[#73796C]">
                  {files.length} file(s) selected
                </p>
              </div>

              <span className="rounded-lg bg-[#BAD797]/40 px-3 py-1 text-xs font-semibold text-[#670626]">
                {files.length} / 10 MB per file
              </span>
            </div>

            {files.length === 0 ? (
              <div className="rounded-xl bg-[#F8FAF5] p-8 text-center">
                <File size={30} className="mx-auto text-[#829C62]" />

                <p className="mt-3 text-sm text-[#73796C]">
                  No files selected yet.
                </p>
              </div>
            ) : (
              <div className="space-y-3">

                {files.map((file, index) => {
                  const Icon = getFileIcon(file.name);

                  return (
                    <div
                      key={`${file.name}-${file.lastModified}-${index}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E9D9] p-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">

                        <div className="rounded-lg bg-[#BAD797]/40 p-3 text-[#670626]">
                          <Icon size={22} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#670626]">
                            {file.name}
                          </p>

                          <p className="text-xs text-[#73796C]">
                            {formatFileSize(file.size)}
                          </p>
                        </div>

                      </div>

                      <div className="flex items-center gap-3">
                        <CheckCircle2
                          size={19}
                          className="shrink-0 text-[#829C62]"
                        />

                        <button
                          onClick={() => removeFile(index)}
                          className="rounded-lg p-2 text-[#73796C] hover:bg-red-50 hover:text-red-600"
                          aria-label={`Remove ${file.name}`}
                        >
                          <X size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })}

              </div>
            )}

            {/* Validation Errors */}
            {error && (
              <div className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                <AlertCircle size={19} className="shrink-0" />
                {error}
              </div>
            )}

            {/* Status Message */}
            {message && (
              <div className="mt-4 rounded-lg bg-[#BAD797]/30 p-3 text-sm text-[#526B3F]">
                {message}
              </div>
            )}

            {/* Upload Button */}
            <button
              onClick={handleUploadClick}
              disabled={files.length === 0 || uploading}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#670626] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4F041D] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <UploadCloud size={18} />
              {uploading ? "Uploading..." : "Upload and Process Files"}
            </button>

          </section>

            {/* Backend Processing Results */}
            {results.length > 0 && (
              <section className="space-y-4">
                <h3 className="font-bold text-[#670626]">
                  Processing Results
                </h3>

                {results.map((result, index) => (
                  <div
                    key={`${result.filename}-${index}`}
                    className="rounded-xl border border-[#E2E9D9] bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="text-[#829C62]" />

                      <h4 className="font-bold text-[#670626]">
                        {result.filename}
                      </h4>
                    </div>

                    <p className="mt-3 text-sm text-[#73796C]">
                      File type: {result.file_type}
                    </p>

                    {result.rows !== undefined && (
                      <>
                        <p className="text-sm text-[#73796C]">
                          Rows: {result.rows}
                        </p>

                        <p className="text-sm text-[#73796C]">
                          Columns: {result.columns}
                        </p>
                      </>
                    )}

                    {result.pages !== undefined && (
                      <p className="text-sm text-[#73796C]">
                        PDF Pages: {result.pages}
                      </p>
                    )}

                    <p className="mt-2 text-sm font-medium text-[#526B3F]">
                      {result.message}
                    </p>

                    {result.column_names && (
                      <div className="mt-4">
                        <h5 className="mb-2 text-sm font-semibold text-[#670626]">
                          Detected Columns
                        </h5>

                        <div className="flex flex-wrap gap-2">
                          {result.column_names.map((column) => (
                            <span
                              key={column}
                              className="rounded-md bg-[#BAD797]/30 px-3 py-1 text-xs text-[#526B3F]"
                            >
                              {column}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {result.preview && (
                      <details className="mt-4">
                        <summary className="cursor-pointer text-sm font-semibold text-[#670626]">
                          View Data Preview
                        </summary>

                        <pre className="mt-3 max-h-80 overflow-auto rounded-lg bg-[#F8FAF5] p-4 text-xs text-[#526B3F]">
                          {JSON.stringify(result.preview, null, 2)}
                        </pre>
                      </details>
                    )}

                    {result.extracted_text && (
                      <details className="mt-4">
                        <summary className="cursor-pointer text-sm font-semibold text-[#670626]">
                          View Extracted PDF Text
                        </summary>

                        <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap rounded-lg bg-[#F8FAF5] p-4 text-xs text-[#526B3F]">
                          {result.extracted_text}
                        </pre>
                      </details>
                    )}
                  </div>
                ))}
              </section>
            )}

          {/* Privacy Note */}
          <section className="rounded-xl border border-[#E2E9D9] bg-[#BAD797]/20 p-5">
            <h4 className="font-semibold text-[#670626]">
              Data Privacy
            </h4>

            <p className="mt-2 text-sm leading-6 text-[#73796C]">
              Files are uploaded to the InsightNN backend for processing.
              Only upload business files that you are authorized to use.
            </p>
          </section>

          <p className="text-center text-xs text-[#73796C]">
            InsightNN · Data Management
          </p>

        </main>
      </div>
    </div>
  );
}
