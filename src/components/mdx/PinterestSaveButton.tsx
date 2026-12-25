import { SITE_URL, buildPinterestPinUrl } from "@/lib/site";

interface PinterestSaveButtonProps {
  pagePath: string;
  mediaPath: string;
  description: string;
  label?: string;
  compact?: boolean;
}

/* Text-link control — zero filled/pill buttons per Atelier Deux-Cé gallery rules */
export function PinterestSaveButton({
  pagePath,
  mediaPath,
  description,
  label = "SAVE TO PINTEREST (2:3)",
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
          ? "font-sans text-[14px] font-semibold uppercase tracking-[0.04em] text-ink-black underline underline-offset-4 hover:opacity-70"
          : "inline-block border-b border-ink-black pb-0.5 font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-ink-black hover:opacity-70"
      }
    >
      {compact ? "PIN 2:3" : label}
    </a>
  );
}
