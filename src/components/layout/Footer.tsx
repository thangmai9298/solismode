import Link from "next/link";
import {
  AFFILIATE_DISCLOSURE_SHORT,
  SITE_DESCRIPTION,
  SITE_NAME,
  SILO_LIST,
} from "@/lib/site";

/* Garden Green (#259558) is reserved EXCLUSIVELY for this full-bleed footer banner */
export function Footer() {
  return (
    <footer className="w-full bg-garden-green text-canvas-white">
      <div className="px-6 py-12 sm:px-10">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="font-sans text-[20px] font-semibold uppercase tracking-[0.04em] text-canvas-white">
              {SITE_NAME}
            </p>
            <p className="mt-4 max-w-md font-serif text-[17px] leading-[1.35] text-canvas-white">
              {SITE_DESCRIPTION}
            </p>
            <p className="mt-5 max-w-lg border-t border-canvas-white/40 pt-4 font-sans text-[14px] leading-[1.35] tracking-[0.02em] text-canvas-white">
              FTC Disclosure: {AFFILIATE_DISCLOSURE_SHORT}
            </p>
          </div>

          <div>
            <h2 className="font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-canvas-white">
              Index
            </h2>
            <ul className="mt-4 space-y-2.5 font-sans text-[16px] tracking-[0.04em]">
              {SILO_LIST.map((silo) => (
                <li key={silo.slug}>
                  <Link href={silo.path} className="text-canvas-white hover:underline hover:underline-offset-4">
                    {silo.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-canvas-white">
              Colophon
            </h2>
            <ul className="mt-4 space-y-2.5 font-sans text-[16px] tracking-[0.04em]">
              <li>
                <Link href="/radar" className="text-canvas-white hover:underline hover:underline-offset-4">
                  Daily Radar
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-canvas-white hover:underline hover:underline-offset-4">
                  About
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure" className="text-canvas-white hover:underline hover:underline-offset-4">
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-canvas-white hover:underline hover:underline-offset-4">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-canvas-white/40 pt-6 font-sans text-[16px] tracking-[0.04em] text-canvas-white">
          <p>© {new Date().getFullYear()} {SITE_NAME}</p>
          <p>US · UK · CA · AU Editorial Gallery</p>
        </div>
      </div>
    </footer>
  );
}
