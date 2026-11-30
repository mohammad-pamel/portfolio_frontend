"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { adminApi, errorMessage } from "@/lib/adminApi";
import { btnPrimarySm } from "@/lib/styles";
import { formatDateTime } from "@/lib/utils";
import { Badge, inputClass, Loading, Notice, PageHeader, Panel } from "./ui";

interface EmailRow {
  id: string;
  direction: "INBOUND" | "OUTBOUND";
  toEmail: string;
  subject: string;
  status: "PENDING" | "SENT" | "FAILED";
  createdAt: string;
}

export default function EmailCenter() {
  const [rows, setRows] = useState<EmailRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [toEmail, setToEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const load = useCallback(async () => {
    try {
      setRows(await adminApi.get<EmailRow[]>("/emails"));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");
    setSent(false);
    try {
      await adminApi.post("/emails/send", {
        toEmail: toEmail.trim(),
        subject: subject.trim(),
        body: body.trim(),
      });
      setSent(true);
      setToEmail("");
      setSubject("");
      setBody("");
      await load();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <PageHeader title="Emails" description="Send an email from your portfolio address and see the email history." />

      <div className="space-y-6">
        <Panel title="Compose">
          <form onSubmit={handleSend} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="mail-to" className="mb-1.5 block text-sm font-medium">
                  To
                </label>
                <input
                  id="mail-to"
                  type="email"
                  required
                  value={toEmail}
                  onChange={(event) => setToEmail(event.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="mail-subject" className="mb-1.5 block text-sm font-medium">
                  Subject
                </label>
                <input
                  id="mail-subject"
                  required
                  minLength={3}
                  maxLength={200}
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label htmlFor="mail-body" className="mb-1.5 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="mail-body"
                required
                minLength={2}
                maxLength={5000}
                rows={7}
                value={body}
                onChange={(event) => setBody(event.target.value)}
                className={`${inputClass} resize-y`}
              />
            </div>
            {error && <Notice>{error}</Notice>}
            {sent && <Notice tone="success">Email sent.</Notice>}
            <button type="submit" disabled={sending} className={`${btnPrimarySm} disabled:opacity-60`}>
              {sending ? "Sending…" : "Send email"}
            </button>
          </form>
        </Panel>

        <Panel title="History">
          {loading ? (
            <Loading />
          ) : rows.length === 0 ? (
            <p className="text-sm text-muted">No emails yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-line text-muted">
                  <tr>
                    <th className="py-2 pr-4 font-medium">To</th>
                    <th className="py-2 pr-4 font-medium">Subject</th>
                    <th className="py-2 pr-4 font-medium">Status</th>
                    <th className="py-2 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rows.map((row) => (
                    <tr key={row.id}>
                      <td className="py-2.5 pr-4">{row.toEmail}</td>
                      <td className="py-2.5 pr-4">{row.subject}</td>
                      <td className="py-2.5 pr-4">
                        <Badge tone={row.status === "FAILED" ? "danger" : row.status === "SENT" ? "accent" : "neutral"}>
                          {row.status.toLowerCase()}
                        </Badge>
                      </td>
                      <td className="py-2.5 text-muted">{formatDateTime(row.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      </div>
    </>
  );
}
