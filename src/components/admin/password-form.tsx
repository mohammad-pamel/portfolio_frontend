"use client";

import { useState, type FormEvent } from "react";
import { adminApi, errorMessage } from "@/lib/adminApi";
import { btnPrimarySm } from "@/lib/styles";
import { inputClass, Notice, PageHeader, Panel } from "./ui";

export default function PasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setDone(false);

    if (next !== confirm) {
      setError("The new passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      await adminApi.patch("/auth/change-password", {
        currentPassword: current,
        newPassword: next,
      });
      setDone(true);
      setCurrent("");
      setNext("");
      setConfirm("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Password" description="Change the password you use to sign in here." />
      <Panel>
        <form onSubmit={handleSubmit} className="max-w-md space-y-5">
          <div>
            <label htmlFor="current" className="mb-1.5 block text-sm font-medium">
              Current password
            </label>
            <input id="current" type="password" required autoComplete="current-password" value={current} onChange={(event) => setCurrent(event.target.value)} className={inputClass} />
          </div>
          <div>
            <label htmlFor="new" className="mb-1.5 block text-sm font-medium">
              New password
            </label>
            <input id="new" type="password" required autoComplete="new-password" value={next} onChange={(event) => setNext(event.target.value)} className={inputClass} />
            <p className="mt-1.5 text-xs text-muted">
              At least 8 characters with a lowercase letter, an uppercase letter, a number and a special character.
            </p>
          </div>
          <div>
            <label htmlFor="confirm" className="mb-1.5 block text-sm font-medium">
              Confirm new password
            </label>
            <input id="confirm" type="password" required autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} className={inputClass} />
          </div>
          {error && <Notice>{error}</Notice>}
          {done && <Notice tone="success">Password changed.</Notice>}
          <button type="submit" disabled={busy} className={`${btnPrimarySm} disabled:opacity-60`}>
            {busy ? "Saving…" : "Change password"}
          </button>
        </form>
      </Panel>
    </>
  );
}
