import Link from "next/link";
import {
  AFFILIATE_DISCLOSURE_SHORT,
  SITE_DESCRIPTION,
  SITE_NAME,
  SILO_LIST,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border-linen bg-sand">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="font-serif text-3xl font-semibold uppercase tracking-[0.18em] text-ink">
              {SITE_NAME}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
              {SITE_DESCRIPTION}
            </p>
            <p className="mt-4 max-w-lg border-l-2 border-gold bg-ivory/80 px-4 py-3 text-xs leading-relaxed text-ink-muted">
              <strong className="text-ink">FTC Disclosure:</strong>{" "}
              {AFFILIATE_DISCLOSURE_SHORT}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-rust">
              Editorial Silos
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SILO_LIST.map((silo) => (
                <li key={silo.slug}>
                  <Link
                    href={silo.path}
                    className="text-ink-muted transition hover:text-rust hover:underline"
                  >
                    {silo.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-rust">
              Masthead &amp; Trust
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-ink-muted transition hover:text-rust hover:underline"
                >
                  About the Editorial
                </Link>
              </li>
              <li>
                <Link
                  href="/affiliate-disclosure"
                  className="text-ink-muted transition hover:text-rust hover:underline"
                >
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-ink-muted transition hover:text-rust hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline-rule my-8" />

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
          <p>© {new Date().getFullYear()} {SITE_NAME}. Natural textiles, edited thoughtfully.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
            US · UK · CA · AU Wardrobe Edit
          </p>
        </div>
      </div>
    </footer>
  );
}
