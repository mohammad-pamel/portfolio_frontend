"use client";

import { btnPrimary } from "@/lib/styles";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-32 md:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-muted">
        The page could not be loaded. Please try again.
      </p>
      <button type="button" onClick={reset} className={`${btnPrimary} mt-8`}>
        Try again
      </button>
    </section>
  );
}
