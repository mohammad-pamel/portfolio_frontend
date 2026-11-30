import type { Metadata } from "next";
import Link from "next/link";
import LoginForm from "@/components/admin/login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm">
        <span aria-hidden className="mb-4 block h-1 w-10 bg-accent" />
        <h1 className="font-display text-3xl font-semibold tracking-tight">Admin sign in</h1>
        <p className="mt-2 text-sm text-muted">Sign in to manage your portfolio content.</p>
        <div className="mt-8 rounded-lg border border-line bg-surface p-6">
          <LoginForm />
        </div>
        <Link href="/" className="mt-6 inline-block text-sm text-muted hover:text-ink">
          Back to site
        </Link>
      </div>
    </div>
  );
}
