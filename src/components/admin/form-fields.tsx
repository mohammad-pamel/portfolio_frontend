"use client";

import { slugify } from "@/lib/utils";
import ImageField from "./image-field";
import { inputClass } from "./ui";

export type Values = Record<string, string | boolean>;

export interface Option {
  value: string;
  label: string;
}

export interface Field {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "date" | "checkbox" | "select" | "json" | "image";
  required?: boolean;
  hint?: string;
  placeholder?: string;
  rows?: number;
  wide?: boolean;
  options?: Option[];
  optionsFrom?: { endpoint: string; label: string };
  slugFrom?: string; // auto-fill slug from another field when creating
  createOnly?: boolean; // not editable after creation
  nullable?: boolean; // blank is sent as null
  nullIf?: string; // sent as null when this checkbox is ticked
  defaultValue?: string | boolean;
  uploadFolder?: string; // Cloudinary folder for "image" fields
}

export function initialValues(fields: Field[], row?: Record<string, unknown>) {
  const values: Values = {};
  for (const field of fields) {
    if (!row) {
      values[field.name] =
        field.defaultValue ?? (field.type === "checkbox" ? false : "");
      continue;
    }
    const raw = row[field.name];
    if (field.type === "checkbox") values[field.name] = Boolean(raw);
    else if (raw === null || raw === undefined) values[field.name] = "";
    else if (field.type === "date") values[field.name] = String(raw).slice(0, 10);
    else if (field.type === "json") values[field.name] = JSON.stringify(raw, null, 2);
    else values[field.name] = String(raw);
  }
  return values;
}

type Built = { payload: Record<string, unknown> } | { error: string };

/** Turns form values into the JSON body the backend validators expect. */
export function buildPayload(
  fields: Field[],
  values: Values,
  mode: "create" | "edit",
): Built {
  const payload: Record<string, unknown> = {};

  for (const field of fields) {
    if (field.createOnly && mode === "edit") continue;
    const raw = values[field.name];

    if (field.type === "checkbox") {
      payload[field.name] = Boolean(raw);
      continue;
    }

    if (field.nullIf && values[field.nullIf] === true) {
      payload[field.name] = null;
      continue;
    }

    let text = String(raw ?? "").trim();
    if (!text && field.slugFrom && mode === "create") {
      text = slugify(String(values[field.slugFrom] ?? ""));
    }

    if (!text) {
      if (field.required) return { error: `${field.label} is required.` };
      if (field.nullable) payload[field.name] = null;
      else if (
        mode === "edit" &&
        (field.type === "text" || field.type === "textarea" || field.type === "image")
      ) {
        payload[field.name] = "";
      }
      continue;
    }

    if (field.type === "number") {
      const number = Number(text);
      if (Number.isNaN(number)) return { error: `${field.label} must be a number.` };
      payload[field.name] = number;
    } else if (field.type === "json") {
      try {
        payload[field.name] = JSON.parse(text);
      } catch {
        return { error: `${field.label} must be valid JSON.` };
      }
    } else {
      payload[field.name] = text;
    }
  }

  return { payload };
}

interface FieldInputProps {
  field: Field;
  value: string | boolean;
  options?: Option[];
  onChange: (value: string | boolean) => void;
}

export function FieldInput({ field, value, options, onChange }: FieldInputProps) {
  const id = `field-${field.name}`;
  const label = (
    <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
      {field.label}
      {field.required && <span className="text-red-600"> *</span>}
    </label>
  );
  const hint = field.hint && <p className="mt-1.5 text-xs text-muted">{field.hint}</p>;

  if (field.type === "image") {
    return <ImageField field={field} value={String(value)} onChange={onChange} />;
  }

  if (field.type === "checkbox") {
    return (
      <div className="flex items-center gap-3 pt-6">
        <input
          id={id}
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
          className="size-4 accent-[var(--color-accent)]"
        />
        <label htmlFor={id} className="text-sm font-medium">
          {field.label}
        </label>
      </div>
    );
  }

  if (field.type === "textarea" || field.type === "json") {
    return (
      <div>
        {label}
        <textarea
          id={id}
          value={String(value)}
          rows={field.rows ?? (field.type === "json" ? 6 : 4)}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
          className={`${inputClass} resize-y ${field.type === "json" ? "font-mono" : ""}`}
        />
        {hint}
      </div>
    );
  }

  if (field.type === "select") {
    const list = field.options ?? options ?? [];
    return (
      <div>
        {label}
        <select
          id={id}
          value={String(value)}
          onChange={(event) => onChange(event.target.value)}
          className={inputClass}
        >
          <option value="">{field.required ? "Select…" : "None"}</option>
          {list.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {hint}
      </div>
    );
  }

  return (
    <div>
      {label}
      <input
        id={id}
        type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
        value={String(value)}
        placeholder={field.placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass}
      />
      {hint}
    </div>
  );
}

/** Wide fields (textareas) span both columns of the form grid. */
export function isWide(field: Field) {
  return field.wide ?? (field.type === "textarea" || field.type === "json");
}
