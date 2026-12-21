import { Ruler } from "lucide-react";
import type { FitRating } from "@/lib/content";
import { getFitLabel } from "@/lib/site";

interface FitScaleBarProps {
  brandName: string;
  fitRating: FitRating;
  fabricType?: string;
  note?: string;
}

const POSITION_MAP: Record<FitRating, string> = {
  small: "16%",
  true: "50%",
  large: "84%",
};

export function FitScaleBar({
  brandName,
  fitRating,
  fabricType,
  note,
}: FitScaleBarProps) {
  const markerLeft = POSITION_MAP[fitRating];

  return (
    <aside
      className="editorial-card not-prose my-7 rounded-xl p-5 sm:p-6"
      aria-label={`Fit rating for ${brandName}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Ruler className="h-4 w-4 text-rust" aria-hidden="true" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-rust">
            Fit &amp; Drape Gauge
          </span>
        </div>
        <span className="rounded-full border border-gold/50 bg-sand px-3 py-0.5 text-xs font-semibold text-ink">
          {getFitLabel(fitRating)}
        </span>
      </div>

      <p className="mt-2 font-serif text-xl font-semibold text-ink">
        {brandName}
        {fabricType && (
          <span className="font-sans text-xs font-normal text-ink-muted">
            {" "}
            · {fabricType}
          </span>
        )}
      </p>

      {/* 3-stop sizing track */}
      <div className="relative mt-5 pb-1">
        <div className="h-1.5 w-full rounded-full bg-sand">
          <div
            className="absolute -top-1.5 h-4.5 w-4.5 -translate-x-1/2 rounded-full border-2 border-surface bg-rust shadow-sm"
            style={{ left: markerLeft }}
            aria-hidden="true"
          />
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ink-muted">
          <span className={fitRating === "small" ? "font-bold text-rust" : ""}>
            Runs Small
          </span>
          <span className={fitRating === "true" ? "font-bold text-rust" : ""}>
            True to Size
          </span>
          <span className={fitRating === "large" ? "font-bold text-rust" : ""}>
            Relaxed / Large
          </span>
        </div>
      </div>

      {note && (
        <p className="mt-4 border-t border-border-linen pt-3 text-sm leading-relaxed text-ink-muted">
          {note}
        </p>
      )}
    </aside>
  );
}
