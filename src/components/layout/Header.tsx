import Link from "next/link";
import { SITE_NAME, SILO_LIST } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-linen bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="flex flex-col leading-none"
          aria-label={`${SITE_NAME} home`}
        >
          <span className="font-serif text-2xl font-semibold uppercase tracking-[0.22em] text-ink sm:text-[1.7rem]">
            {SITE_NAME}
          </span>
          <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.26em] text-rust">
            Capsule &amp; Textile Journal
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {SILO_LIST.map((silo) => (
            <Link
              key={silo.slug}
              href={silo.path}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted transition hover:text-rust"
            >
              {silo.shortLabel}
            </Link>
          ))}
          <Link
            href="/about"
            className="border-l border-border-warm pl-6 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:text-rust"
          >
            About
          </Link>
        </nav>

        <Link
          href="/capsules"
          className="rounded-full border border-ink px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink md:hidden"
        >
          Capsules
        </Link>
      </div>

      <nav
        aria-label="Mobile silo navigation"
        className="flex items-center gap-4 overflow-x-auto border-t border-border-linen/80 px-5 py-2 md:hidden"
      >
        {SILO_LIST.map((silo) => (
          <Link
            key={silo.slug}
            href={silo.path}
            className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted"
          >
            {silo.shortLabel}
          </Link>
        ))}
        <Link
          href="/about"
          className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-ink"
        >
          About
        </Link>
      </nav>
    </header>
  );
}
