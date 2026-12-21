import { ArrowUpRight } from "lucide-react";
import { AFFILIATE_REL } from "@/lib/site";
import { PinterestSaveButton } from "./PinterestSaveButton";

export interface LookbookItem {
  title: string;
  subtitle: string;
  palette: string[];
  pagePath?: string;
  mediaPath?: string;
  shopUrl?: string;
  shopLabel?: string;
}

interface LookbookGridProps {
  title?: string;
  items: LookbookItem[];
}

export function LookbookGrid({
  title = "Editorial Lookbook (2:3)",
  items,
}: LookbookGridProps) {
  return (
    <section className="not-prose my-9" aria-label={title}>
      <div className="mb-4 flex items-end justify-between border-b border-border-linen pb-2">
        <h3 className="font-serif text-2xl font-semibold text-ink">{title}</h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
          Pinterest 2:3 Format
        </span>
      </div>

      <div
        className={`grid gap-5 ${
          items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {items.map((item) => {
          const [c1 = "#FAF7F2", c2 = "#C28B37", c3 = "#9A3412", c4 = "#18181B"] =
            item.palette;
          return (
            <figure
              key={item.title}
              className="editorial-card group overflow-hidden rounded-lg"
            >
              <div
                className="relative flex aspect-[2/3] flex-col justify-between p-5"
                style={{
                  background: `linear-gradient(165deg, ${c1} 0%, ${c2} 54%, ${c3} 100%)`,
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="bg-surface/85 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-ink">
                    2:3 Edit
                  </span>
                  {item.pagePath && item.mediaPath && (
                    <PinterestSaveButton
                      pagePath={item.pagePath}
                      mediaPath={item.mediaPath}
                      description={`${item.title} — ${item.subtitle}`}
                      compact
                    />
                  )}
                </div>

                {/* Minimalist layered silhouette block */}
                <div
                  className="mx-auto my-auto h-1/2 w-3/5 rounded-t-full opacity-25 transition duration-500 group-hover:scale-105"
                  style={{ backgroundColor: c4 }}
                  aria-hidden="true"
                />

                <div className="space-y-2 bg-surface/92 p-3.5 backdrop-blur-xs">
                  <div className="flex items-center gap-1.5">
                    {item.palette.map((hex, i) => (
                      <span
                        key={`${hex}-${i}`}
                        className="h-3 w-3 rounded-full border border-ink/15"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                  <p className="font-serif text-lg font-semibold leading-tight text-ink">
                    {item.title}
                  </p>
                  <p className="text-xs leading-snug text-ink-muted">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              {item.shopUrl && (
                <figcaption className="flex items-center justify-between border-t border-border-linen bg-surface px-4 py-2.5 text-xs">
                  <span className="font-mono text-[10px] text-ink-muted">
                    Affiliate link
                  </span>
                  <a
                    href={item.shopUrl}
                    target="_blank"
                    rel={AFFILIATE_REL}
                    className="inline-flex items-center gap-1 font-semibold text-rust hover:text-rust-dark"
                  >
                    {item.shopLabel || "Shop pieces"}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>
    </section>
  );
}
