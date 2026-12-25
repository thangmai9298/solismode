import type { FitRating } from "@/lib/content";
import { getFitLabel } from "@/lib/site";

interface FitScaleBarProps {
  brandName: string;
  fitRating: FitRating;
  fabricType?: string;
  note?: string;
}

const POSITION_MAP: Record<FitRating, string> = {
  small: "12%",
  true: "50%",
  large: "88%",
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
      className="not-prose my-7 border-y border-ink-black py-6"
      aria-label={`Fit rating for ${brandName}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 font-sans text-[16px] tracking-[0.04em] text-ink-black">
        <span className="font-semibold uppercase">Fit &amp; Drape Scale</span>
        <span className="font-semibold">{getFitLabel(fitRating)}</span>
      </div>

      <p className="mt-2 font-serif text-[20px] text-ink-black">
        {brandName}
        {fabricType && (
          <span className="font-sans text-[15px] tracking-[0.02em]">
            {" "}— {fabricType}
          </span>
        )}
      </p>

      <div className="relative mt-5 pb-1">
        <div className="h-[1px] w-full bg-ink-black">
          <div
            className="absolute -top-[5px] h-[11px] w-[11px] -translate-x-1/2 bg-ink-black"
            style={{ left: markerLeft }}
            aria-hidden="true"
          />
        </div>
        <div className="mt-3 flex items-center justify-between font-sans text-[14px] tracking-[0.04em] uppercase text-ink-black">
          <span className={fitRating === "small" ? "font-semibold underline underline-offset-4" : ""}>
            Runs Small
          </span>
          <span className={fitRating === "true" ? "font-semibold underline underline-offset-4" : ""}>
            True to Size
          </span>
          <span className={fitRating === "large" ? "font-semibold underline underline-offset-4" : ""}>
            Relaxed / Large
          </span>
        </div>
      </div>

      {note && (
        <p className="mt-4 max-w-[680px] font-serif text-[17px] leading-[1.35] tracking-[0.02em] text-ink-black">
          {note}
        </p>
      )}
    </aside>
  );
}
