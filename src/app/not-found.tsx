import Link from "next/link";
import { btnPrimary } from "@/lib/styles";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-32 md:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className={`${btnPrimary} mt-8`}>
        Back to home
      </Link>
    </section>
  );
}
