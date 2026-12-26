export const SITE_NAME = "SolisMode";
export const SITE_TAGLINE =
  "Fashion Knowledge, Color Trends & Timeless Style Movements";
export const SITE_DESCRIPTION =
  "Independent fashion and style blog exploring seasonal color trends, dressing philosophies, silhouette proportions, and natural textile heritage.";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://solismode.com"
).replace(/\/+$/, "");
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

export function withBasePath(src: string): string {
  if (!src || !BASE_PATH || !src.startsWith("/")) return src;
  if (src.startsWith(`${BASE_PATH}/`)) return src;
  return `${BASE_PATH}${src}`;
}

export const SITE_LOCALE = "en_US";
export const SITE_EMAIL = "editorial@solismode.com";

export const AFFILIATE_DISCLOSURE_SHORT =
  "SolisMode is an independent fashion knowledge blog. We do not sell clothing directly; some outbound links to fashion houses or external retailers are referral links that may earn a modest commission at no added cost to you.";

export const AFFILIATE_REL = "sponsored nofollow noopener";

export type SiloSlug = "capsules" | "brands" | "styling" | "fabrics";

export interface SiloDefinition {
  slug: SiloSlug;
  path: `/${SiloSlug}`;
  label: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  description: string;
}

export const SILOS: Record<SiloSlug, SiloDefinition> = {
  capsules: {
    slug: "capsules",
    path: "/capsules",
    label: "Style Archetypes",
    shortLabel: "Archetypes",
    eyebrow: "Wardrobe Philosophies",
    title: "Style Archetypes & Capsule Concepts",
    description:
      "Essays breaking down minimalist dressing philosophies, seasonal color harmonies, and enduring wardrobe archetypes across climates.",
  },
  brands: {
    slug: "brands",
    path: "/brands",
    label: "Fashion Culture",
    shortLabel: "Culture",
    eyebrow: "Houses & Heritage",
    title: "Fashion Houses, Aesthetics & Style Notes",
    description:
      "Editorial profiles of contemporary houses, silhouette heritage, sizing cultures, and the design DNA shaping modern dressing.",
  },
  styling: {
    slug: "styling",
    path: "/styling",
    label: "Color & Trends",
    shortLabel: "Color & Trends",
    eyebrow: "Trends & Proportions",
    title: "Seasonal Color Trends & Silhouette Theory",
    description:
      "Trending color palettes, proportion rules, tonal layering essays, and vertical 2:3 lookbook studies inspired by runway and street style.",
  },
  fabrics: {
    slug: "fabrics",
    path: "/fabrics",
    label: "Textile Knowledge",
    shortLabel: "Textiles",
    eyebrow: "Fibers & Craft",
    title: "Natural Textile & Fabric Knowledge",
    description:
      "Textile education covering flax linen weaves, cashmere and merino micron grades, natural drape, fiber history, and longevity care.",
  },
};

export const SILO_LIST: SiloDefinition[] = [
  SILOS.capsules,
  SILOS.brands,
  SILOS.styling,
  SILOS.fabrics,
];

export function isExternalUrl(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

export function buildPinterestPinUrl(params: {
  pageUrl: string;
  mediaUrl: string;
  description: string;
}): string {
  const url = new URL("https://www.pinterest.com/pin/create/button/");
  url.searchParams.set("url", params.pageUrl);
  url.searchParams.set("media", params.mediaUrl);
  url.searchParams.set("description", params.description);
  return url.toString();
}

export function getFitLabel(fit: "small" | "true" | "large"): string {
  if (fit === "small") return "Runs Small";
  if (fit === "large") return "Relaxed / Runs Large";
  return "True to Size";
}

export function formatDisplayDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}
