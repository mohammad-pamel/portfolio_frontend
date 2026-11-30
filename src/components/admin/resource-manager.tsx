"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import { adminApi, errorMessage } from "@/lib/adminApi";
import { btnDangerSm, btnPrimarySm, btnSecondarySm } from "@/lib/styles";
import {
  buildPayload,
  FieldInput,
  initialValues,
  isWide,
  type Field,
  type Option,
  type Values,
} from "./form-fields";
import { Loading, Notice, PageHeader } from "./ui";

export interface Column<T> {
  header: string;
  cell: (row: T) => ReactNode;
}

export interface ResourceConfig<T> {
  title: string;
  description?: string;
  singular: string;
  endpoint: string;
  fields: Field[];
  columns: Column<T>[];
}

export default function ResourceManager<T extends { id: string }>({
  config,
}: {
  config: ResourceConfig<T>;
}) {
  const { endpoint, fields } = config;

  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [optionMap, setOptionMap] = useState<Record<string, Option[]>>({});
  const [editing, setEditing] = useState<T | "new" | null>(null);
  const [values, setValues] = useState<Values>({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  const load = useCallback(async () => {
    try {
      setRows(await adminApi.get<T[]>(endpoint));
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    void load();
  }, [load]);

  // Select fields that read their options from another endpoint.
  useEffect(() => {
    const remote = fields.filter((field) => field.optionsFrom);
    if (remote.length === 0) return;

    void Promise.all(
      remote.map(async (field) => {
        const source = field.optionsFrom!;
        const list = await adminApi.get<Record<string, unknown>[]>(source.endpoint);
        const options = list.map((item) => ({
          value: String(item.id),
          label: String(item[source.label]),
        }));
        return [field.name, options] as const;
      }),
    )
      .then((entries) => setOptionMap(Object.fromEntries(entries)))
      .catch(() => undefined);
  }, [fields]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (editing && !dialog.open) dialog.showModal();
    if (!editing && dialog.open) dialog.close();
  }, [editing]);

  function openEditor(target: T | "new") {
    setValues(
      initialValues(
        fields,
        target === "new" ? undefined : (target as unknown as Record<string, unknown>),
      ),
    );
    setFormError("");
    setEditing(target);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const mode = editing === "new" ? "create" : "edit";
    const built = buildPayload(fields, values, mode);

    if ("error" in built) {
      setFormError(built.error);
      return;
    }

    setSaving(true);
    setFormError("");
    try {
      if (editing === "new") await adminApi.post(endpoint, built.payload);
      else if (editing) await adminApi.patch(`${endpoint}/${editing.id}`, built.payload);
      setEditing(null);
      await load();
    } catch (err) {
      setFormError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(row: T) {
    if (!window.confirm(`Delete this ${config.singular}? This cannot be undone.`)) return;
    try {
      await adminApi.del(`${endpoint}/${row.id}`);
      await load();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <>
      <PageHeader
        title={config.title}
        description={config.description}
        action={
          <button type="button" onClick={() => openEditor("new")} className={btnPrimarySm}>
            <FiPlus size={15} aria-hidden />
            Add {config.singular}
          </button>
        }
      />

      {error && (
        <div className="mb-4">
          <Notice>{error}</Notice>
        </div>
      )}

      {loading ? (
        <Loading />
      ) : rows.length === 0 ? (
        <p className="rounded-lg border border-dashed border-line bg-surface p-8 text-center text-sm text-muted">
          No {config.singular} yet. Use the button above to add the first one.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-line bg-paper text-muted">
              <tr>
                {config.columns.map((column) => (
                  <th key={column.header} className="px-4 py-3 font-medium">
                    {column.header}
                  </th>
                ))}
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((row) => (
                <tr key={row.id}>
                  {config.columns.map((column) => (
                    <td key={column.header} className="px-4 py-3 align-top">
                      {column.cell(row)}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditor(row)}
                        className={btnSecondarySm}
                        aria-label={`Edit ${config.singular}`}
                      >
                        <FiEdit2 size={14} aria-hidden />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(row)}
                        className={btnDangerSm}
                        aria-label={`Delete ${config.singular}`}
                      >
                        <FiTrash2 size={14} aria-hidden />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setEditing(null)}
        className="m-auto max-h-[90vh] w-[min(680px,calc(100%-2rem))] overflow-y-auto rounded-lg border border-line bg-surface p-0 text-ink backdrop:bg-ink/40"
      >
        {editing && (
          <form onSubmit={handleSubmit} className="p-6">
            <h2 className="mb-5 font-display text-xl font-semibold tracking-tight">
              {editing === "new" ? `Add ${config.singular}` : `Edit ${config.singular}`}
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => {
                if (field.createOnly && editing !== "new") return null;
                return (
                  <div key={field.name} className={isWide(field) ? "sm:col-span-2" : ""}>
                    <FieldInput
                      field={field}
                      value={values[field.name] ?? ""}
                      options={optionMap[field.name]}
                      onChange={(value) =>
                        setValues((current) => ({ ...current, [field.name]: value }))
                      }
                    />
                  </div>
                );
              })}
            </div>

            {formError && (
              <div className="mt-5">
                <Notice>{formError}</Notice>
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setEditing(null)} className={btnSecondarySm}>
                Cancel
              </button>
              <button type="submit" disabled={saving} className={`${btnPrimarySm} disabled:opacity-60`}>
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}
