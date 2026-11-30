"use client";

import { useState, type ChangeEvent } from "react";
import { FiTrash2, FiUpload } from "react-icons/fi";
import { adminApi, errorMessage } from "@/lib/adminApi";
import type { Field } from "./form-fields";
import { Notice } from "./ui";

interface ImageFieldProps {
  field: Field;
  value: string;
  onChange: (value: string) => void;
}

const MAX_BYTES = 5 * 1024 * 1024;

/** Uploads to Cloudinary through the backend and stores the returned URL in the form. */
export default function ImageField({ field, value, onChange }: ImageFieldProps) {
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
      const form = new FormData();
      form.append("folder", field.uploadFolder ?? "");
      form.append("image", file);
      const result = await adminApi.post<{ url: string }>("/uploads/image", form);
      onChange(result.url);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium">{field.label}</p>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex h-24 w-32 items-center justify-center overflow-hidden rounded-md border border-line bg-paper">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="max-h-full max-w-full object-contain" />
          ) : (
            <span className="text-xs text-muted">No image</span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-line bg-surface px-3.5 py-2 text-sm font-medium hover:border-ink/40">
            <FiUpload size={14} aria-hidden />
            {busy ? "Uploading…" : value ? "Replace" : "Upload image"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              disabled={busy}
              onChange={handleChange}
              className="sr-only"
            />
          </label>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-surface px-3.5 py-2 text-sm text-red-700 hover:bg-red-50"
            >
              <FiTrash2 size={14} aria-hidden />
              Remove
            </button>
          )}
        </div>
      </div>

      {field.hint && <p className="mt-1.5 text-xs text-muted">{field.hint}</p>}
      {error && (
        <div className="mt-3">
          <Notice>{error}</Notice>
        </div>
      )}
    </div>
  );
}
