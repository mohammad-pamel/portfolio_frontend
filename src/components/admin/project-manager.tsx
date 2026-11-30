"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import { adminApi, errorMessage } from "@/lib/adminApi";
import { btnDangerSm, btnPrimarySm, btnSecondarySm } from "@/lib/styles";
import { Badge, Loading, Notice, PageHeader } from "./ui";

interface ProjectRow {
  id: string;
  title: string;
  slug: string;
  thumbnail: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  isFeatured: boolean;
}

export default function ProjectManager() {
  const [rows, setRows] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setRows(await adminApi.get<ProjectRow[]>("/projects"));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleDelete(row: ProjectRow) {
    if (!window.confirm(`Delete "${row.title}"? Its images are removed too.`)) return;
    try {
      await adminApi.del(`/projects/${row.id}`);
      await load();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <>
      <PageHeader
        title="Projects"
        description="Only projects with the Published status appear on the site."
        action={
          <Link href="/admin/projects/new" className={btnPrimarySm}>
            <FiPlus size={15} aria-hidden />
            Add project
          </Link>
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
          No projects yet. Add your first one.
        </p>
      ) : (
        <ul className="space-y-3">
          {rows.map((row) => (
            <li
              key={row.id}
              className="flex flex-wrap items-center gap-4 rounded-lg border border-line bg-surface p-4"
            >
              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-md border border-line bg-paper">
                {row.thumbnail && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={row.thumbnail} alt="" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 font-medium">
                  {row.title}
                  <Badge tone={row.status === "PUBLISHED" ? "accent" : "neutral"}>
                    {row.status.charAt(0) + row.status.slice(1).toLowerCase()}
                  </Badge>
                  {row.isFeatured && <Badge>Featured</Badge>}
                </p>
                <p className="mt-0.5 truncate text-sm text-muted">/projects/{row.slug}</p>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/projects/${row.id}`} className={btnSecondarySm}>
                  <FiEdit2 size={14} aria-hidden />
                  Edit
                </Link>
                <button
                  type="button"
                  aria-label="Delete project"
                  onClick={() => void handleDelete(row)}
                  className={btnDangerSm}
                >
                  <FiTrash2 size={14} aria-hidden />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
