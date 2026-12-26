"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SITE_NAME, SILO_LIST } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-40 w-full bg-canvas-white">
      <div className="flex items-center justify-between px-6 py-5 sm:px-10">
        <Link
          href="/"
          className="font-sans text-[20px] font-semibold uppercase leading-[1.2] tracking-[0.04em] text-ink-black"
          aria-label={`${SITE_NAME} home`}
        >
          {SITE_NAME}
        </Link>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="text-ink-black"
        >
          {open ? (
            <X className="h-6 w-6" strokeWidth={1} aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" strokeWidth={1} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Minimal full-width Warm Linen printed index menu */}
      {open && (
        <nav
          aria-label="Editorial index"
          className="w-full border-y border-ink-black bg-warm-linen px-6 py-10 sm:px-10"
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SILO_LIST.map((silo) => (
              <Link
                key={silo.slug}
                href={silo.path}
                onClick={() => setOpen(false)}
                className="group block border-b border-ink-black pb-3"
              >
                <span className="block font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-ink-black group-hover:underline">
                  {silo.label}
                </span>
                <span className="mt-1 block font-serif text-[17px] text-ink-black">
                  {silo.eyebrow}
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-8 font-sans text-[16px] tracking-[0.04em] text-ink-black">
            <Link href="/radar" onClick={() => setOpen(false)} className="hover:underline">
              Daily Radar
            </Link>
            <Link href="/about" onClick={() => setOpen(false)} className="hover:underline">
              About
            </Link>
            <Link href="/affiliate-disclosure" onClick={() => setOpen(false)} className="hover:underline">
              Affiliate Disclosure
            </Link>
            <Link href="/privacy-policy" onClick={() => setOpen(false)} className="hover:underline">
              Privacy Policy
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
