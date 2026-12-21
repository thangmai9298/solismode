import Link from "next/link";
import { SILO_LIST } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-rust">
        404
      </p>
      <h1 className="mt-3 font-serif text-5xl font-semibold text-ink">
        This edit isn&apos;t in the lookbook
      </h1>
      <p className="mt-3 text-sm text-ink-muted">
        Explore one of our four wardrobe and textile silos below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        <Link
          href="/"
          className="rounded-full bg-rust px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ivory"
        >
          Home
        </Link>
        {SILO_LIST.map((silo) => (
          <Link
            key={silo.slug}
            href={silo.path}
            className="rounded-full border border-border-warm bg-surface px-4 py-2 text-xs font-medium text-ink hover:border-rust"
          >
            {silo.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
