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
    <section className="not-prose my-10" aria-label={title}>
      <div className="mb-6 flex items-baseline justify-between border-b border-ink-black pb-2">
        <h3 className="font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-ink-black">
          {title}
        </h3>
        <span className="font-sans text-[14px] tracking-[0.04em] text-ink-black">
          2:3 Gallery
        </span>
      </div>

      <div
        className={`grid gap-10 ${
          items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {items.map((item) => {
          const [c1 = "#eee5da", c2 = "#d8ddc6", c3 = "#afb371", c4 = "#000000"] =
            item.palette;
          return (
            <figure key={item.title} className="flex flex-col">
              <div
                className="relative flex aspect-[2/3] flex-col justify-between p-5"
                style={{ backgroundColor: c1 }}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-sans text-[14px] tracking-[0.04em] uppercase text-ink-black">
                    2:3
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

                {/* Solid color architectural swatch stack — zero gradients/shadows */}
                <div className="my-auto grid grid-rows-3 gap-0 border border-ink-black/20">
                  <div className="h-16" style={{ backgroundColor: c2 }} />
                  <div className="h-16" style={{ backgroundColor: c3 }} />
                  <div className="h-16" style={{ backgroundColor: c4 }} />
                </div>

                <div className="border-t border-ink-black pt-3">
                  <p className="font-sans text-[16px] font-semibold tracking-[0.04em] text-ink-black">
                    {item.title}
                  </p>
                  <p className="mt-1 font-serif text-[16px] leading-[1.25] text-ink-black">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              {item.shopUrl && (
                <figcaption className="mt-2 flex items-center justify-between font-sans text-[14px] tracking-[0.04em] text-ink-black">
                  <span>Affiliate</span>
                  <a
                    href={item.shopUrl}
                    target="_blank"
                    rel={AFFILIATE_REL}
                    className="font-semibold uppercase underline underline-offset-4 hover:opacity-70"
                  >
                    {item.shopLabel || "Shop pieces"}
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
