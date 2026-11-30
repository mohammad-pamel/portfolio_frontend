"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { FiArchive, FiTrash2 } from "react-icons/fi";
import { adminApi, errorMessage } from "@/lib/adminApi";
import { btnDangerSm, btnPrimarySm, btnSecondarySm } from "@/lib/styles";
import { cn, formatDateTime } from "@/lib/utils";
import { Badge, inputClass, Loading, Notice, PageHeader } from "./ui";

type Status = "NEW" | "READ" | "REPLIED" | "ARCHIVED";

interface MessageRow {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: Status;
  isArchived: boolean;
  createdAt: string;
}

interface EmailRow {
  id: string;
  direction: "INBOUND" | "OUTBOUND";
  toEmail: string;
  subject: string;
  body: string;
  status: "PENDING" | "SENT" | "FAILED";
  errorMessage: string | null;
  createdAt: string;
}

interface MessageDetail extends MessageRow {
  emails: EmailRow[];
}

type Filter = "inbox" | "unread" | "replied" | "archived";

const filters: { key: Filter; label: string }[] = [
  { key: "inbox", label: "Inbox" },
  { key: "unread", label: "Unread" },
  { key: "replied", label: "Replied" },
  { key: "archived", label: "Archived" },
];

const isArchived = (row: MessageRow) => row.isArchived || row.status === "ARCHIVED";

function matches(row: MessageRow, filter: Filter) {
  if (filter === "archived") return isArchived(row);
  if (isArchived(row)) return false;
  if (filter === "unread") return row.status === "NEW";
  if (filter === "replied") return row.status === "REPLIED";
  return true;
}

export default function MessagesInbox() {
  const [rows, setRows] = useState<MessageRow[]>([]);
  const [filter, setFilter] = useState<Filter>("inbox");
  const [detail, setDetail] = useState<MessageDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const loadList = useCallback(async () => {
    try {
      setRows(await adminApi.get<MessageRow[]>("/contact-messages"));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadList();
  }, [loadList]);

  async function open(id: string) {
    setError("");
    setSent(false);
    try {
      const data = await adminApi.get<MessageDetail>(`/contact-messages/${id}`);
      setDetail(data);
      setSubject(`Re: ${data.subject}`);
      setBody("");

      if (data.status === "NEW") {
        await adminApi.patch(`/contact-messages/${id}`, { status: "READ" });
        setDetail({ ...data, status: "READ" });
        setRows((list) => list.map((row) => (row.id === id ? { ...row, status: "READ" } : row)));
      }
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function update(payload: Partial<Pick<MessageRow, "status" | "isArchived">>) {
    if (!detail) return;
    try {
      await adminApi.patch(`/contact-messages/${detail.id}`, payload);
      await loadList();
      await open(detail.id);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function remove() {
    if (!detail || !window.confirm("Delete this message permanently?")) return;
    try {
      await adminApi.del(`/contact-messages/${detail.id}`);
      setDetail(null);
      await loadList();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function reply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!detail) return;
    setSending(true);
    setError("");
    setSent(false);
    try {
      await adminApi.post(`/emails/contact-messages/${detail.id}/reply`, {
        subject: subject.trim(),
        body: body.trim(),
      });
      setSent(true);
      await loadList();
      await open(detail.id);
      setSent(true);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSending(false);
    }
  }

  const visible = rows.filter((row) => matches(row, filter));
  const unread = rows.filter((row) => matches(row, "unread")).length;

  return (
    <>
      <PageHeader title="Messages" description="Messages sent through the contact form." />

      <div className="mb-5 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={filter === item.key}
            onClick={() => setFilter(item.key)}
            className={cn(
              "rounded-md border px-3.5 py-1.5 text-sm",
              filter === item.key
                ? "border-accent bg-accent/10 font-medium text-accent"
                : "border-line bg-surface hover:border-ink/40",
            )}
          >
            {item.label}
            {item.key === "unread" && unread > 0 && ` (${unread})`}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-4">
          <Notice>{error}</Notice>
        </div>
      )}

      {loading ? (
        <Loading />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <ul className="max-h-[70vh] divide-y divide-line overflow-y-auto rounded-lg border border-line bg-surface">
            {visible.length === 0 && <li className="p-5 text-sm text-muted">No messages here.</li>}
            {visible.map((row) => (
              <li key={row.id}>
                <button
                  type="button"
                  onClick={() => void open(row.id)}
                  className={cn(
                    "block w-full px-4 py-3 text-left hover:bg-paper",
                    detail?.id === row.id && "bg-paper",
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className={cn("truncate text-sm", row.status === "NEW" ? "font-semibold" : "font-medium")}>
                      {row.name}
                    </span>
                    {row.status === "NEW" && <Badge tone="accent">New</Badge>}
                    {row.status === "REPLIED" && <Badge>Replied</Badge>}
                  </span>
                  <span className="mt-0.5 block truncate text-sm">{row.subject}</span>
                  <span className="mt-0.5 block text-xs text-muted">{formatDateTime(row.createdAt)}</span>
                </button>
              </li>
            ))}
          </ul>

          <div>
            {!detail ? (
              <p className="rounded-lg border border-dashed border-line bg-surface p-8 text-center text-sm text-muted">
                Select a message to read it.
              </p>
            ) : (
              <article className="space-y-6 rounded-lg border border-line bg-surface p-5 md:p-6">
                <header className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-display text-xl font-semibold tracking-tight">{detail.subject}</h2>
                    <p className="mt-1 text-sm text-muted">
                      From {detail.name} (
                      <a href={`mailto:${detail.email}`} className="text-accent hover:underline">
                        {detail.email}
                      </a>
                      ) — {formatDateTime(detail.createdAt)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {isArchived(detail) ? (
                      <button
                        type="button"
                        className={btnSecondarySm}
                        onClick={() => void update({ isArchived: false, status: "READ" })}
                      >
                        Unarchive
                      </button>
                    ) : (
                      <button
                        type="button"
                        className={btnSecondarySm}
                        onClick={() => void update({ isArchived: true, status: "ARCHIVED" })}
                      >
                        <FiArchive size={14} aria-hidden />
                        Archive
                      </button>
                    )}
                    <button type="button" aria-label="Delete message" className={btnDangerSm} onClick={() => void remove()}>
                      <FiTrash2 size={14} aria-hidden />
                    </button>
                  </div>
                </header>

                <p className="whitespace-pre-wrap rounded-md bg-paper p-4 text-sm leading-7">{detail.message}</p>

                {detail.emails.length > 0 && (
                  <div>
                    <h3 className="mb-3 font-display text-lg font-semibold tracking-tight">Conversation</h3>
                    <ul className="space-y-3">
                      {detail.emails.map((email) => (
                        <li key={email.id} className="rounded-md border border-line p-4 text-sm">
                          <p className="flex flex-wrap items-center gap-2 text-muted">
                            {email.direction === "OUTBOUND" ? "You" : "Visitor"} to {email.toEmail} — {formatDateTime(email.createdAt)}
                            <Badge tone={email.status === "FAILED" ? "danger" : email.status === "SENT" ? "accent" : "neutral"}>
                              {email.status.toLowerCase()}
                            </Badge>
                          </p>
                          <p className="mt-2 font-medium">{email.subject}</p>
                          <p className="mt-1 whitespace-pre-wrap leading-6 text-ink/80">{email.body}</p>
                          {email.errorMessage && <p className="mt-2 text-red-700">{email.errorMessage}</p>}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <form onSubmit={reply} className="space-y-4 border-t border-line pt-5">
                  <h3 className="font-display text-lg font-semibold tracking-tight">Reply by email</h3>
                  <div>
                    <label htmlFor="reply-subject" className="mb-1.5 block text-sm font-medium">
                      Subject
                    </label>
                    <input
                      id="reply-subject"
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      required
                      minLength={3}
                      maxLength={200}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="reply-body" className="mb-1.5 block text-sm font-medium">
                      Message
                    </label>
                    <textarea
                      id="reply-body"
                      value={body}
                      onChange={(event) => setBody(event.target.value)}
                      required
                      minLength={2}
                      maxLength={5000}
                      rows={6}
                      className={`${inputClass} resize-y`}
                    />
                  </div>
                  {sent && <Notice tone="success">Reply sent to {detail.email}.</Notice>}
                  <button type="submit" disabled={sending} className={`${btnPrimarySm} disabled:opacity-60`}>
                    {sending ? "Sending…" : "Send reply"}
                  </button>
                </form>
              </article>
            )}
          </div>
        </div>
      )}
    </>
  );
}
