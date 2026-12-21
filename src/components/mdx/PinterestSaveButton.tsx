import { Bookmark } from "lucide-react";
import { SITE_URL, buildPinterestPinUrl } from "@/lib/site";

interface PinterestSaveButtonProps {
  pagePath: string;
  mediaPath: string;
  description: string;
  label?: string;
  compact?: boolean;
}

export function PinterestSaveButton({
  pagePath,
  mediaPath,
  description,
  label = "Save to Pinterest (2:3)",
  compact = false,
}: PinterestSaveButtonProps) {
  const pageUrl = pagePath.startsWith("http")
    ? pagePath
    : `${SITE_URL}${pagePath.startsWith("/") ? pagePath : `/${pagePath}`}`;
  const mediaUrl = mediaPath.startsWith("http")
    ? mediaPath
    : `${SITE_URL}${mediaPath.startsWith("/") ? mediaPath : `/${mediaPath}`}`;

  const pinUrl = buildPinterestPinUrl({ pageUrl, mediaUrl, description });

  return (
    <a
      href={pinUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={
        compact
          ? "inline-flex items-center gap-1 rounded-full bg-rust/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ivory shadow-sm backdrop-blur-xs transition hover:bg-rust-dark"
          : "inline-flex items-center gap-1.5 rounded-full bg-rust px-4 py-2 text-xs font-semibold tracking-wide text-ivory transition hover:bg-rust-dark"
      }
    >
      <Bookmark className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden="true" />
      <span>{compact ? "Pin" : label}</span>
    </a>
  );
}
