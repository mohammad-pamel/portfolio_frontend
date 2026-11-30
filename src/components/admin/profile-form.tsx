"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ApiError, adminApi, errorMessage } from "@/lib/adminApi";
import { btnPrimary } from "@/lib/styles";
import type { Profile } from "@/types";
import { buildPayload, FieldInput, initialValues, isWide, type Field, type Values } from "./form-fields";
import ImageUpload from "./image-upload";
import { Loading, Notice, PageHeader, Panel } from "./ui";

const fields: Field[] = [
  { name: "fullName", label: "Full name", type: "text", required: true },
  { name: "title", label: "Title", type: "text", required: true, placeholder: "Frontend Developer" },
  { name: "shortBio", label: "Short bio (hero)", type: "textarea", rows: 3, hint: "Up to 500 characters. Shown next to your photo." },
  {
    name: "about",
    label: "About",
    type: "textarea",
    rows: 12,
    hint: "Write an intro, then use headings: ## What I’m doing now, ## Future goals. Skill set is added automatically from featured skills.",
  },
  { name: "email", label: "Email", type: "text" },
  { name: "phone", label: "Phone", type: "text" },
  { name: "location", label: "Location", type: "text", placeholder: "Chattogram, Bangladesh" },
  { name: "yearsExperience", label: "Years of experience", type: "number" },
  { name: "isAvailable", label: "Available for new roles", type: "checkbox", defaultValue: true },
];

export default function ProfileForm() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [values, setValues] = useState<Values>(() => initialValues(fields));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await adminApi.get<Profile>("/profile/admin");
      setProfile(data);
      setValues(initialValues(fields, data as unknown as Record<string, unknown>));
    } catch (err) {
      // 404 simply means the profile has not been created yet.
      if (!(err instanceof ApiError && err.status === 404)) setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const built = buildPayload(fields, values, profile ? "edit" : "create");
    if ("error" in built) {
      setError(built.error);
      return;
    }

    setSaving(true);
    setError("");
    setSaved(false);
    try {
      if (profile) await adminApi.patch("/profile", built.payload);
      else await adminApi.post("/profile", built.payload);
      await load();
      setSaved(true);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function uploadImage(path: string, field: string, file: File) {
    const form = new FormData();
    form.append(field, file);
    await adminApi.patch(path, form);
    await load();
  }

  if (loading) return <Loading />;

  return (
    <>
      <PageHeader
        title="Profile"
        description="This powers the hero, About section, contact details and footer."
      />

      <div className="space-y-6">
        <Panel title="Photos">
          {profile ? (
            <div className="grid gap-6 sm:grid-cols-2">
              <ImageUpload
                label="Profile photo"
                currentUrl={profile.profileImage}
                hint="Shown in the hero. A portrait photo works best (max 5 MB)."
                onUpload={(file) => uploadImage("/profile/profile-image", "profileImage", file)}
              />
              <ImageUpload
                label="Cover image (optional)"
                currentUrl={profile.coverImage}
                onUpload={(file) => uploadImage("/profile/cover-image", "coverImage", file)}
              />
            </div>
          ) : (
            <p className="text-sm text-muted">Save your profile details first, then you can upload photos.</p>
          )}
        </Panel>

        <Panel title="Details">
          <form onSubmit={handleSubmit}>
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

            <div className="mt-6 space-y-4">
              {error && <Notice>{error}</Notice>}
              {saved && <Notice tone="success">Profile saved.</Notice>}
              <button type="submit" disabled={saving} className={`${btnPrimary} disabled:opacity-60`}>
                {saving ? "Saving…" : profile ? "Save changes" : "Create profile"}
              </button>
            </div>
          </form>
        </Panel>
      </div>
    </>
  );
}
