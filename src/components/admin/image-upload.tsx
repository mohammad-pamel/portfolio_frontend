"use client";

import { useState, type ChangeEvent } from "react";
import { FiUpload } from "react-icons/fi";
import { errorMessage } from "@/lib/adminApi";
import { Notice } from "./ui";

interface ImageUploadProps {
  label: string;
  currentUrl?: string | null;
  hint?: string;
  onUpload: (file: File) => Promise<void>;
}

const MAX_BYTES = 5 * 1024 * 1024;

export default function ImageUpload({ label, currentUrl, hint, onUpload }: ImageUploadProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPEG, PNG, WEBP or GIF).");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("Image must be 5 MB or smaller.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      await onUpload(file);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium">{label}</p>
      <div className="overflow-hidden rounded-md border border-line bg-paper">
        {currentUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={currentUrl} alt={label} className="h-44 w-full object-cover" />
        ) : (
          <div className="flex h-44 items-center justify-center text-sm text-muted">
            No image yet
          </div>
        )}
      </div>
      <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-md border border-line bg-surface px-3.5 py-2 text-sm font-medium hover:border-ink/40">
        <FiUpload size={14} aria-hidden />
        {busy ? "Uploading…" : currentUrl ? "Replace image" : "Upload image"}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleChange}
          disabled={busy}
          className="sr-only"
        />
      </label>
      {hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && (
        <div className="mt-3">
          <Notice>{error}</Notice>
        </div>
      )}
    </div>
  );
}
