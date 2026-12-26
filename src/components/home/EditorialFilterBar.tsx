"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import type { ArticleSummary } from "@/lib/content";
import type { SiloDefinition, SiloSlug } from "@/lib/site";
import { ArticleCard } from "@/components/article/ArticleCard";

interface EditorialFilterBarProps {
  articles: ArticleSummary[];
  silos: SiloDefinition[];
}

export function EditorialFilterBar({ articles, silos }: EditorialFilterBarProps) {
  const [query, setQuery] = useState("");
  const [activeSilo, setActiveSilo] = useState<"all" | SiloSlug>("all");

  const isFiltered = activeSilo !== "all" || query.trim().length > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      if (activeSilo !== "all" && article.silo !== activeSilo) return false;
      if (!q) return true;
      const hay = [
        article.frontmatter.title,
        article.frontmatter.description,
        article.frontmatter.brandName,
        article.frontmatter.fabricType,
        ...article.frontmatter.tags,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [articles, activeSilo, query]);

  const cultureArticles = useMemo(
    () => articles.filter((a) => a.silo === "capsules" || a.silo === "brands"),
    [articles]
  );
  const trendArticles = useMemo(
    () => articles.filter((a) => a.silo === "styling" || a.silo === "fabrics"),
    [articles]
  );

  return (
    <>
      {/* 3. Category Filter Index & Minimalist Search — Pale Sage (#d8ddc6) full-bleed */}
      <section className="w-full bg-pale-sage px-6 py-10 sm:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-7 gap-y-3 font-sans text-[16px] leading-[1.2] tracking-[0.04em] text-ink-black">
            <button
              type="button"
              onClick={() => setActiveSilo("all")}
              aria-pressed={activeSilo === "all"}
              className={`cursor-pointer border-b pb-0.5 transition ${
                activeSilo === "all"
                  ? "border-ink-black font-semibold"
                  : "border-transparent hover:border-ink-black"
              }`}
            >
              All ({articles.length})
            </button>
            {silos.map((silo) => {
              const count = articles.filter((a) => a.silo === silo.slug).length;
              const active = activeSilo === silo.slug;
              return (
                <button
                  key={silo.slug}
                  type="button"
                  onClick={() => setActiveSilo(silo.slug)}
                  aria-pressed={active}
                  className={`cursor-pointer border-b pb-0.5 transition ${
                    active
                      ? "border-ink-black font-semibold"
                      : "border-transparent hover:border-ink-black"
                  }`}
                >
                  {silo.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex w-full max-w-sm items-center gap-2 border-b border-ink-black pb-1.5">
            <Search className="h-4 w-4 shrink-0 text-ink-black" strokeWidth={1.4} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter essays, fabrics, styles…"
              aria-label="Filter SolisMode essays"
              className="w-full bg-transparent font-sans text-[15px] tracking-[0.02em] text-ink-black placeholder:text-ink-black/60 focus:outline-none"
            />
            {isFiltered && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveSilo("all");
                }}
                aria-label="Clear filters"
                className="cursor-pointer text-ink-black hover:opacity-70"
              >
                <X className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {isFiltered ? (
        <section className="w-full bg-warm-linen px-6 py-14 sm:px-10">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-ink-black pb-3">
            <p className="label-tracked text-ink-black">
              Filtered Archive ({filtered.length} {filtered.length === 1 ? "Essay" : "Essays"})
            </p>
            <div className="flex items-center gap-6 font-sans text-[14px] uppercase tracking-[0.04em] text-ink-black">
              {activeSilo !== "all" && (
                <Link href={`/${activeSilo}`} className="underline underline-offset-4">
                  Open Silo Page
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveSilo("all");
                }}
                className="cursor-pointer underline underline-offset-4"
              >
                Reset Filter
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="py-10 font-serif text-[22px] text-ink-black">
              No essays matched your current filter. Reset to browse the full editorial archive.
            </p>
          ) : (
            <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
              {filtered.map((article) => (
                <ArticleCard key={`${article.silo}-${article.slug}`} article={article} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* 4. 2-Column Editorial Portfolio Grid — Warm Linen (#eee5da) band */}
          <section className="w-full bg-warm-linen px-6 py-14 sm:px-10">
            <p className="label-tracked mb-8 text-ink-black">
              Style Movements &amp; Fashion Culture
            </p>
            <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
              {cultureArticles.map((article) => (
                <ArticleCard key={`${article.silo}-${article.slug}`} article={article} />
              ))}
            </div>
          </section>

          {/* 5. 2-Column Editorial Portfolio Grid — Driftwood (#d8d0c5) band */}
          <section className="w-full bg-driftwood px-6 py-14 sm:px-10">
            <p className="label-tracked mb-8 text-ink-black">
              Color Trends &amp; Textile Knowledge
            </p>
            <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
              {trendArticles.map((article) => (
                <ArticleCard key={`${article.silo}-${article.slug}`} article={article} />
              ))}
            </div>
          </section>
        </>
      )}
    </>
  );
}
