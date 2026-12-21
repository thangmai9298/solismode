export const SITE_NAME = "SolisMode";
export const SITE_TAGLINE =
  "Capsule Wardrobes, Brand Fit Reviews & Natural Fabrics";
export const SITE_DESCRIPTION =
  "Editorial wardrobe journal specializing in timeless capsule planning, honest brand sizing reviews, tonal styling guides, and Belgian flax linen, cashmere, and merino fabric care.";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://solismode.com"
).replace(/\/+$/, "");

export const SITE_LOCALE = "en_US";
export const SITE_EMAIL = "editorial@solismode.com";

export const AFFILIATE_DISCLOSURE_SHORT =
  "SolisMode is reader-supported. Some shop links inside our capsule edits and fit reviews are affiliate links—we may earn a modest commission at no added cost to you.";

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
    label: "Capsule Wardrobes",
    shortLabel: "Capsules",
    eyebrow: "Seasonal Edits",
    title: "Curated Capsule Wardrobes",
    description:
      "Streamlined 12-to-15-piece seasonal edits grounded in natural fibers, cohesive warm palettes, and effortless US/UK/CA/AU travel versatility.",
  },
  brands: {
    slug: "brands",
    path: "/brands",
    label: "Brand Fit Reviews",
    shortLabel: "Brands",
    eyebrow: "Sizing Dossiers",
    title: "Honest Brand Fit & Quality Reviews",
    description:
      "Unfiltered sizing notes, fabric composition checks, and garment-weight evaluations across modern wardrobe labels.",
  },
  styling: {
    slug: "styling",
    path: "/styling",
    label: "Styling & Proportions",
    shortLabel: "Styling",
    eyebrow: "Pinterest Lookbooks",
    title: "Tonal Styling & Proportion Guides",
    description:
      "Vertical 2:3 outfit pairings, petite-and-tall hemline ratios, and warm neutral color harmonies designed to save and reference.",
  },
  fabrics: {
    slug: "fabrics",
    path: "/fabrics",
    label: "Natural Fabrics",
    shortLabel: "Fabrics",
    eyebrow: "Textile Archive",
    title: "Natural Fiber & Care Guides",
    description:
      "GSM weave weights, cashmere and merino micron counts, pilling science, and garment-care rituals that make natural textiles last decades.",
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
