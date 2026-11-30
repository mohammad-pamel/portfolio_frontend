"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { FiArrowDown, FiArrowLeft, FiArrowUp, FiTrash2, FiUpload } from "react-icons/fi";
import { adminApi, errorMessage } from "@/lib/adminApi";
import { btnDangerSm, btnPrimarySm, btnSecondarySm } from "@/lib/styles";
import type { Project } from "@/types";
import { buildPayload, FieldInput, initialValues, isWide, type Field, type Values } from "./form-fields";
import ImageUpload from "./image-upload";
import { Loading, Notice, PageHeader, Panel } from "./ui";

const DETAILS_HINT =
  "Start with a short overview, then add headings: ## Why I built it, ## Who it’s for, ## My responsibilities, ## Key features. Use one line per bullet point under a heading.";

const fields: Field[] = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "slug", label: "Slug", type: "text", slugFrom: "title", hint: "Used in the project URL. Leave blank to generate from the title." },
  { name: "shortDescription", label: "Short description", type: "textarea", rows: 2, hint: "Shown on the project card (max 500 characters)." },
  { name: "description", label: "Details", type: "textarea", required: true, rows: 14, hint: DETAILS_HINT },
  { name: "liveUrl", label: "Live preview URL", type: "text" },
  { name: "frontendGithubUrl", label: "Frontend GitHub URL", type: "text" },
  { name: "backendGithubUrl", label: "Backend GitHub URL", type: "text" },
  { name: "clientUrl", label: "Client URL", type: "text" },
  {
    name: "status",
    label: "Status",
    type: "select",
    required: true,
    defaultValue: "DRAFT",
    options: [
      { value: "DRAFT", label: "Draft (hidden)" },
      { value: "PUBLISHED", label: "Published" },
      { value: "ARCHIVED", label: "Archived (hidden)" },
    ],
  },
  { name: "sortOrder", label: "Sort order", type: "number", defaultValue: "0", hint: "Lower numbers appear first." },
  { name: "startDate", label: "Start date", type: "date", nullable: true },
  { name: "endDate", label: "End date", type: "date", nullable: true },
  { name: "isFeatured", label: "Featured", type: "checkbox" },
];

interface Choice {
  id: string;
  name: string;
}

function ChipSelect({
  label,
  hint,
  items,
  selected,
  onToggle,
}: {
  label: string;
  hint?: string;
  items: Choice[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <div>
      <p className="mb-1.5 text-sm font-medium">{label}</p>
      {items.length === 0 ? (
        <p className="text-sm text-muted">{hint ?? "Nothing to choose from yet."}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {items.map((item) => {
            const on = selected.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => onToggle(item.id)}
                className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
                  on
                    ? "border-accent bg-accent/10 font-medium text-accent"
                    : "border-line bg-surface text-ink/80 hover:border-ink/40"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function ProjectForm({ projectId }: { projectId?: string }) {
  const router = useRouter();
  const isEdit = Boolean(projectId);

  const [project, setProject] = useState<Project | null>(null);
  const [values, setValues] = useState<Values>(() => initialValues(fields));
  const [categories, setCategories] = useState<Choice[]>([]);
  const [skills, setSkills] = useState<Choice[]>([]);
  const [categoryIds, setCategoryIds] = useState<string[]>([]);
  const [skillIds, setSkillIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [galleryBusy, setGalleryBusy] = useState(false);
  const [galleryError, setGalleryError] = useState("");

  const load = useCallback(async () => {
    try {
      const [cats, skillList, data] = await Promise.all([
        adminApi.get<Choice[]>("/project-categories"),
        adminApi.get<Choice[]>("/skills"),
        projectId ? adminApi.get<Project>(`/projects/${projectId}`) : Promise.resolve(null),
      ]);
      setCategories(cats);
      setSkills(skillList);
      if (data) {
        setProject(data);
        setValues(initialValues(fields, data as unknown as Record<string, unknown>));
        setCategoryIds(data.categories.map((item) => item.id));
        setSkillIds(data.skills.map((item) => item.id));
      }
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    void load();
  }, [load]);

  const toggle = (list: string[], id: string) =>
    list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const built = buildPayload(fields, values, isEdit ? "edit" : "create");
    if ("error" in built) {
      setError(built.error);
      return;
    }

    setSaving(true);
    setError("");
    setSaved(false);
    try {
      const payload = { ...built.payload, categoryIds, skillIds };
      if (projectId) {
        await adminApi.patch(`/projects/${projectId}`, payload);
        await load();
        setSaved(true);
      } else {
        const created = await adminApi.post<{ id: string }>("/projects", payload);
        // Open the edit page so thumbnail and gallery can be uploaded.
        router.replace(`/admin/projects/${created.id}`);
      }
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
      return;
    }
    setSaving(false);
  }

  async function uploadThumbnail(file: File) {
    const form = new FormData();
    form.append("thumbnail", file);
    await adminApi.patch(`/projects/${projectId}/thumbnail`, form);
    await load();
  }

  async function uploadGallery(files: FileList | null) {
    if (!files || files.length === 0) return;
    if (files.length > 10) {
      setGalleryError("You can upload up to 10 images at a time.");
      return;
    }
    const form = new FormData();
    for (const file of Array.from(files)) {
      if (file.size > 5 * 1024 * 1024) {
        setGalleryError(`${file.name} is larger than 5 MB.`);
        return;
      }
      form.append("images", file);
    }

    setGalleryBusy(true);
    setGalleryError("");
    try {
      await adminApi.post(`/projects/${projectId}/gallery`, form);
      await load();
    } catch (err) {
      setGalleryError(errorMessage(err));
    } finally {
      setGalleryBusy(false);
    }
  }

  async function galleryAction(action: () => Promise<unknown>) {
    setGalleryError("");
    try {
      await action();
      await load();
    } catch (err) {
      setGalleryError(errorMessage(err));
    }
  }

  function move(index: number, direction: -1 | 1) {
    if (!project) return;
    const ids = project.galleryImages.map((image) => image.id);
    const target = index + direction;
    if (target < 0 || target >= ids.length) return;
    [ids[index], ids[target]] = [ids[target], ids[index]];
    void galleryAction(() =>
      adminApi.patch(`/projects/${projectId}/gallery/reorder`, { imageIds: ids }),
    );
  }

  if (loading) return <Loading />;

  return (
    <>
      <Link
        href="/admin/projects"
        className="mb-4 inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
      >
        <FiArrowLeft size={15} aria-hidden />
        All projects
      </Link>

      <PageHeader
        title={isEdit ? "Edit project" : "New project"}
        description={isEdit ? undefined : "Save the details first, then add the thumbnail and screenshots."}
      />

      <div className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Panel title="Details">
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.name} className={isWide(field) ? "sm:col-span-2" : ""}>
                  <FieldInput
                    field={field}
                    value={values[field.name] ?? ""}
                    onChange={(value) => setValues((current) => ({ ...current, [field.name]: value }))}
                  />
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Categories and tech">
            <div className="space-y-6">
              <ChipSelect
                label="Categories"
                hint="Add categories under Project categories first."
                items={categories}
                selected={categoryIds}
                onToggle={(id) => setCategoryIds((list) => toggle(list, id))}
              />
              <ChipSelect
                label="Tech used"
                hint="Add skills under Skills first."
                items={skills}
                selected={skillIds}
                onToggle={(id) => setSkillIds((list) => toggle(list, id))}
              />
            </div>
          </Panel>

          <div className="space-y-4">
            {error && <Notice>{error}</Notice>}
            {saved && <Notice tone="success">Project saved.</Notice>}
            <button type="submit" disabled={saving} className={`${btnPrimarySm} disabled:opacity-60`}>
              {saving ? "Saving…" : isEdit ? "Save changes" : "Create project"}
            </button>
          </div>
        </form>

        {project && (
          <>
            <Panel title="Thumbnail">
              <div className="max-w-md">
                <ImageUpload
                  label="Card and cover image"
                  currentUrl={project.thumbnail}
                  hint="A 16:10 image works best (max 5 MB)."
                  onUpload={uploadThumbnail}
                />
              </div>
            </Panel>

            <Panel title="Screenshots">
              {project.galleryImages.length === 0 ? (
                <p className="mb-4 text-sm text-muted">No screenshots yet.</p>
              ) : (
                <ul className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {project.galleryImages.map((image, index) => (
                    <li key={image.id} className="overflow-hidden rounded-md border border-line">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image.url} alt={image.altText ?? ""} className="aspect-[16/10] w-full object-cover" />
                      <div className="flex items-center justify-between gap-2 p-2">
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            aria-label="Move earlier"
                            disabled={index === 0}
                            onClick={() => move(index, -1)}
                            className={`${btnSecondarySm} !px-2.5 disabled:opacity-40`}
                          >
                            <FiArrowUp size={14} aria-hidden />
                          </button>
                          <button
                            type="button"
                            aria-label="Move later"
                            disabled={index === project.galleryImages.length - 1}
                            onClick={() => move(index, 1)}
                            className={`${btnSecondarySm} !px-2.5 disabled:opacity-40`}
                          >
                            <FiArrowDown size={14} aria-hidden />
                          </button>
                        </div>
                        <button
                          type="button"
                          aria-label="Delete screenshot"
                          onClick={() => {
                            if (window.confirm("Delete this screenshot?")) {
                              void galleryAction(() =>
                                adminApi.del(`/projects/${projectId}/gallery/${image.id}`),
                              );
                            }
                          }}
                          className={`${btnDangerSm} !px-2.5`}
                        >
                          <FiTrash2 size={14} aria-hidden />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-line bg-surface px-3.5 py-2 text-sm font-medium hover:border-ink/40">
                <FiUpload size={14} aria-hidden />
                {galleryBusy ? "Uploading…" : "Add screenshots"}
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  disabled={galleryBusy}
                  className="sr-only"
                  onChange={(event) => {
                    const input = event.target;
                    const files = input.files;
                    void uploadGallery(files).finally(() => {
                      input.value = "";
                    });
                  }}
                />
              </label>
              <p className="mt-1.5 text-xs text-muted">Up to 10 images at a time, 5 MB each.</p>
              {galleryError && (
                <div className="mt-3">
                  <Notice>{galleryError}</Notice>
                </div>
              )}
            </Panel>
          </>
        )}
      </div>
    </>
  );
}
