"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import type { RadarItem, RadarSource } from "@/lib/radar";
import { withBasePath } from "@/lib/site";

const SOURCE_TABS: { key: "all" | RadarSource; label: string }[] = [
  { key: "all", label: "All" },
  { key: "direct-rss", label: "Press" },
  { key: "reddit", label: "Reddit" },
  { key: "google-news", label: "News" },
  { key: "google-trends", label: "Trends" },
];

const SILO_FILTERS = [
  { key: "all", label: "All Silos" },
  { key: "capsules", label: "Capsules" },
  { key: "brands", label: "Brands" },
  { key: "styling", label: "Styling" },
  { key: "fabrics", label: "Fabrics" },
];

function formatShortDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(d);
}

function buildCopyPrompt(item: RadarItem) {
  return [
    `# SolisMode Rewrite Brief`,
    `- **Source Headline:** ${item.title}`,
    `- **Source:** ${item.sourceLabel} (${item.engagement.metric})`,
    `- **Reference URL:** ${item.url}`,
    `- **Target Silo:** /${item.suggestedSilo}`,
    `- **Rewrite Angle:** ${item.rewriteAngle}`,
    `- **Target Keywords:** ${item.keywords.join(", ")}`,
    `- **Requirements:** Original US/UK/CA/AU editorial piece, 140-160 char description, brandName/fitRating/fabricType frontmatter, >=3 FAQs, fresh 2:3 Pinterest Pin idea, zero copied prose.`,
  ].join("\n");
}

export function RadarFeed({ items }: { items: RadarItem[] }) {
  const [sourceFilter, setSourceFilter] = useState<"all" | RadarSource>("all");
  const [siloFilter, setSiloFilter] = useState("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (sourceFilter !== "all" && item.source !== sourceFilter) return false;
      if (siloFilter !== "all" && item.suggestedSilo !== siloFilter) return false;
      return true;
    });
  }, [items, sourceFilter, siloFilter]);

  async function handleCopy(item: RadarItem) {
    try {
      await navigator.clipboard.writeText(buildCopyPrompt(item));
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  }

  return (
    <div className="space-y-8">
      {/* Hairline Editorial Filter Strip — 0px radii, zero filled buttons */}
      <div className="flex flex-col gap-5 border-y border-ink-black py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-6" role="tablist" aria-label="Filter by source">
          {SOURCE_TABS.map((tab) => {
            const active = sourceFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSourceFilter(tab.key)}
                className={`label-tracked cursor-pointer text-[14px] text-ink-black transition ${
                  active ? "underline decoration-1 underline-offset-8" : "opacity-60 hover:opacity-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-5" aria-label="Filter by silo">
          {SILO_FILTERS.map((s) => {
            const active = siloFilter === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setSiloFilter(s.key)}
                className={`cursor-pointer font-sans text-[13px] uppercase tracking-[0.04em] text-ink-black transition ${
                  active ? "underline decoration-1 underline-offset-4" : "opacity-60 hover:opacity-100"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-[13px] uppercase tracking-[0.04em] text-ink-black">
        <span>{filtered.length} of {items.length} leads</span>
        <span>Ranked by engagement</span>
      </div>

      {filtered.length === 0 ? (
        <div className="border-y border-ink-black py-12 text-center">
          <p className="font-serif text-[24px] text-ink-black">
            No leads match the selected editorial filter.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-ink-black border-y border-ink-black">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className="grid gap-6 py-8 md:grid-cols-[120px_1fr_200px]"
            >
              <div className="space-y-1.5 font-sans text-[13px] uppercase tracking-[0.04em] text-ink-black">
                <p className="font-semibold">
                  {String(idx + 1).padStart(2, "0")} / {item.hotScore}
                </p>
                <p className="opacity-70">{item.sourceLabel}</p>
                <p className="opacity-70">{formatShortDate(item.publishedAt)}</p>
                <p className="pt-1 text-[11px] underline underline-offset-4">
                  {item.relevance === "niche-match" ? "Direct Match" : "Macro Trend"}
                </p>
              </div>

              <div className="space-y-4">
                {item.imageUrl && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="block max-w-md overflow-hidden bg-warm-linen"
                  >
                    <img
                      src={withBasePath(item.imageUrl)}
                      alt={item.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition duration-300 hover:opacity-90"
                    />
                  </a>
                )}

                <h2 className="font-serif text-[26px] leading-[1.2] text-ink-black">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="hover:underline decoration-1 underline-offset-4"
                  >
                    {item.title}
                  </a>
                </h2>

                <p className="bg-warm-linen px-4 py-3 font-serif text-[17px] leading-[1.4] text-ink-black">
                  {item.rewriteAngle}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[12px] uppercase tracking-[0.04em] text-ink-black">
                  <span>{item.engagement.metric}</span>
                  <span>—</span>
                  <Link href={`/${item.suggestedSilo}`} className="underline underline-offset-4">
                    /{item.suggestedSilo}
                  </Link>
                  <span>—</span>
                  <span className="opacity-70">{item.keywords.join(" · ")}</span>
                </div>
              </div>

              <div className="flex flex-row items-start justify-between gap-4 md:flex-col md:items-end md:justify-start">
                <a
                  href={item.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1 font-sans text-[13px] uppercase tracking-[0.04em] text-ink-black underline underline-offset-4"
                >
                  Source
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-ink-black bg-canvas-white px-4 py-2 font-sans text-[12px] uppercase tracking-[0.04em] text-ink-black transition hover:bg-warm-linen"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Brief
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
