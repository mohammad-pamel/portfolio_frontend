"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { FiExternalLink, FiTrash2 } from "react-icons/fi";
import { adminApi, errorMessage } from "@/lib/adminApi";
import { btnDangerSm, btnPrimarySm, btnSecondarySm } from "@/lib/styles";
import { formatDateTime } from "@/lib/utils";
import { Badge, inputClass, Loading, Notice, PageHeader, Panel } from "./ui";

interface ResumeRow {
  id: string;
  title: string;
  fileUrl: string;
  fileName: string;
  fileSize: number | null;
  status: "ACTIVE" | "INACTIVE";
  uploadedAt: string;
}

function formatSize(bytes: number | null) {
  if (!bytes) return "";
  return bytes > 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.round(bytes / 1024)} KB`;
}

export default function ResumeManager() {
  const [rows, setRows] = useState<ResumeRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    try {
      setRows(await adminApi.get<ResumeRow[]>("/resumes"));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) {
      setError("Please choose a PDF file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("The PDF must be 10 MB or smaller.");
      return;
    }

    setUploading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("title", title.trim());
      form.append("resume", file);
      await adminApi.post("/resumes", form);
      setTitle("");
      setFile(null);
      (event.target as HTMLFormElement).reset();
      await load();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setUploading(false);
    }
  }

  async function run(action: () => Promise<unknown>) {
    setError("");
    try {
      await action();
      await load();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <>
      <PageHeader
        title="Resume"
        description="Upload PDFs and choose which one visitors download from the hero."
      />

      <div className="space-y-6">
        <Panel title="Upload a new resume">
          <form onSubmit={handleUpload} className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="resume-title" className="mb-1.5 block text-sm font-medium">
                Title
              </label>
              <input
                id="resume-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
                minLength={2}
                placeholder="Frontend Developer Resume 2026"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="resume-file" className="mb-1.5 block text-sm font-medium">
                PDF file (max 10 MB)
              </label>
              <input
                id="resume-file"
                type="file"
                accept="application/pdf"
                required
                onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                className="block w-full text-sm file:mr-3 file:rounded-md file:border file:border-line file:bg-surface file:px-3 file:py-2 file:text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" disabled={uploading} className={`${btnPrimarySm} disabled:opacity-60`}>
                {uploading ? "Uploading…" : "Upload resume"}
              </button>
            </div>
          </form>
        </Panel>

        {error && <Notice>{error}</Notice>}

        {loading ? (
          <Loading />
        ) : rows.length === 0 ? (
          <p className="text-sm text-muted">No resumes uploaded yet.</p>
        ) : (
          <ul className="space-y-3">
            {rows.map((row) => (
              <li
                key={row.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-surface p-4"
              >
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 font-medium">
                    {row.title}
                    {row.status === "ACTIVE" ? <Badge tone="accent">Active</Badge> : <Badge>Inactive</Badge>}
                  </p>
                  <p className="mt-1 truncate text-sm text-muted">
                    {row.fileName}
                    {row.fileSize ? ` — ${formatSize(row.fileSize)}` : ""} — {formatDateTime(row.uploadedAt)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`/admin-api/resumes/${row.id}/file`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={btnSecondarySm}
                  >
                    <FiExternalLink size={14} aria-hidden />
                    Open
                  </a>
                  <a href={`/admin-api/resumes/${row.id}/file?download=1`} className={btnSecondarySm}>
                    Download
                  </a>
                  {row.status !== "ACTIVE" && (
                    <button
                      type="button"
                      className={btnSecondarySm}
                      onClick={() => void run(() => adminApi.patch(`/resumes/${row.id}/activate`))}
                    >
                      Make active
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label="Delete resume"
                    className={btnDangerSm}
                    onClick={() => {
                      if (window.confirm("Delete this resume?")) {
                        void run(() => adminApi.del(`/resumes/${row.id}`));
                      }
                    }}
                  >
                    <FiTrash2 size={14} aria-hidden />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
