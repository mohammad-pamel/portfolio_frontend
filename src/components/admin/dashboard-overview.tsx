"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { adminApi } from "@/lib/adminApi";
import { formatDateTime } from "@/lib/utils";
import { useAdmin } from "./admin-shell";
import { Badge, Loading, Notice, PageHeader, Panel } from "./ui";

interface MessageRow {
  id: string;
  name: string;
  subject: string;
  status: string;
  isArchived: boolean;
  createdAt: string;
}

const tiles = [
  { label: "Projects", href: "/admin/projects", endpoint: "/projects" },
  { label: "Skills", href: "/admin/skills", endpoint: "/skills" },
  { label: "Experience", href: "/admin/experience", endpoint: "/experiences" },
  { label: "Education", href: "/admin/education", endpoint: "/educations" },
  { label: "Certificates", href: "/admin/certificates", endpoint: "/certifications" },
  { label: "Services", href: "/admin/services", endpoint: "/services" },
];

export default function DashboardOverview() {
  const admin = useAdmin();
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState<(number | null)[]>([]);
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [hasProfile, setHasProfile] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const results = await Promise.allSettled([
        ...tiles.map((tile) => adminApi.get<unknown[]>(tile.endpoint)),
        adminApi.get<MessageRow[]>("/contact-messages"),
        adminApi.get("/profile/admin"),
      ]);
      if (cancelled) return;

      setCounts(
        tiles.map((_, index) => {
          const result = results[index];
          return result.status === "fulfilled" && Array.isArray(result.value)
            ? result.value.length
            : null;
        }),
      );

      const messageResult = results[tiles.length];
      if (messageResult.status === "fulfilled" && Array.isArray(messageResult.value)) {
        setMessages(messageResult.value as MessageRow[]);
      }
      setHasProfile(results[tiles.length + 1].status === "fulfilled");
      setLoading(false);
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const unread = messages.filter((row) => row.status === "NEW" && !row.isArchived).length;

  return (
    <>
      <PageHeader
        title={`Welcome${admin ? `, ${admin.name}` : ""}`}
        description="Everything you change here updates the public site within a few minutes."
      />

      {loading ? (
        <Loading />
      ) : (
        <div className="space-y-6">
          {!hasProfile && (
            <Notice>
              Your profile is not set up yet.{" "}
              <Link href="/admin/profile" className="font-medium underline">
                Create it now
              </Link>
              .
            </Notice>
          )}

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tiles.map((tile, index) => (
              <li key={tile.href}>
                <Link
                  href={tile.href}
                  className="block rounded-lg border border-line bg-surface p-5 transition-colors hover:border-ink/30"
                >
                  <p className="text-sm text-muted">{tile.label}</p>
                  <p className="mt-1 font-display text-3xl font-semibold">{counts[index] ?? "–"}</p>
                </Link>
              </li>
            ))}
          </ul>

          <Panel title="Recent messages">
            <p className="mb-4 text-sm text-muted">
              {unread > 0 ? `${unread} unread` : "No unread messages"}
            </p>
            {messages.length === 0 ? (
              <p className="text-sm text-muted">No messages yet.</p>
            ) : (
              <ul className="divide-y divide-line">
                {messages.slice(0, 5).map((row) => (
                  <li key={row.id}>
                    <Link href="/admin/messages" className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm hover:text-accent">
                      <span className="min-w-0">
                        <span className="font-medium">{row.name}</span>
                        <span className="text-muted"> — {row.subject}</span>
                      </span>
                      <span className="flex items-center gap-3 text-xs text-muted">
                        {row.status === "NEW" && <Badge tone="accent">New</Badge>}
                        {formatDateTime(row.createdAt)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      )}
    </>
  );
}
