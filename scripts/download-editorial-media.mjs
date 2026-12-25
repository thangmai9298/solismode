import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

/**
 * Polite sequential editorial media builder for SolisMode.
 * Uses the generated Parisian quiet-luxury studio photo for autumn/winter capsule,
 * then sequentially fetches modern Wikimedia Commons JPEGs (450ms spacing) with
 * Cleveland Museum of Art CC0 textile/fashion fallback, cropping all to 800x1200 (2:3).
 */
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const PROVENANCE_PATH = path.join(ROOT, "content", "media-provenance.json");
fs.mkdirSync(OUT_DIR, { recursive: true });

const GENERATED_AW =
  "/Users/macos/.gemini/antigravity/brain/456de59a-18e4-456e-bb86-26b72b9e0911/minimalist_autumn_winter_quiet_luxury_work_capsule_1798218052105.jpg";

const USER_AGENT = "SolisModeEditorial/1.0 (https://solismode.com; editorial@solismode.com)";
const REJECT_RE = /(18\d\d|19[0-8]\d|DPLA|cookery|scan|page|stamp|coin|flag|map|logo|diagram|EFTA|coat of arms|manuscript|newspaper|certificate|letter)/i;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const assets = [];
const usedUrls = new Set();

// 1. Process the generated quiet-luxury Parisian photo
const awDest = path.join(OUT_DIR, "minimalist-autumn-winter-quiet-luxury-work-capsule.jpg");
if (!fs.existsSync(GENERATED_AW)) {
  console.error(`Missing generated studio photo at ${GENERATED_AW}`);
  process.exit(1);
}
await sharp(GENERATED_AW)
  .resize(800, 1200, { fit: "cover", position: "attention" })
  .jpeg({ quality: 86, progressive: true })
  .toFile(awDest);
console.log("[OK] minimalist-autumn-winter-quiet-luxury-work-capsule.jpg (generated editorial studio plate)");
assets.push({
  file: "public/images/articles/minimalist-autumn-winter-quiet-luxury-work-capsule.jpg",
  source: "SolisMode Original Editorial Studio",
  title: "Camel Double-Faced Wool Coat & Ivory Cashmere",
  attribution: "SolisMode Editorial Studio",
  license: "Original Studio Asset (All Rights Reserved)",
  sourceUrl: "https://solismode.com/capsules/minimalist-autumn-winter-quiet-luxury-work-capsule",
  status: "active",
});

const TARGETS = [
  { slug: "mediterranean-summer-linen-capsule-wardrobe", queries: ["Linen dress", "Mediterranean coast", "Summer fashion"], cmaFallback: "costume dress silk" },
  { slug: "sezane-knitwear-sizing-quality-guide", queries: ["Knitted sweater", "Cardigan wool", "Knitwear"], cmaFallback: "textile wool woven" },
  { slug: "everlane-vs-quince-cashmere-linen-brand-fit-review", queries: ["Cashmere wool", "Sweaters folded", "Wool sweater"], cmaFallback: "cashmere shawl textile" },
  { slug: "how-to-style-wide-leg-linen-trousers-petite-tall", queries: ["Paris fashion", "Street fashion", "Linen trousers"], cmaFallback: "fashion plate paris" },
  { slug: "warm-terracotta-camel-ecru-tonal-dressing-guide", queries: ["Clothing boutique", "Clothing rack", "Fashion store"], cmaFallback: "terracotta drapery study" },
  { slug: "belgian-flax-linen-vs-european-hemp-gsm-breathability", queries: ["Linen fabric", "Flax linen", "Hemp fabric"], cmaFallback: "linen textile fragment" },
  { slug: "grade-a-mongolian-cashmere-vs-extra-fine-merino-wool", queries: ["Merino wool", "Wool yarn", "Knitted wool"], cmaFallback: "woven wool textile" },
  { slug: "sandwich-method-minimalist-linen-outfits", queries: ["Leather shoes", "Loafers", "Minimalist fashion"], cmaFallback: "costume shoes leather" },
];

async function searchWikimedia(query) {
  await delay(450);
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=20&gsrsearch=${encodeURIComponent(query)}&prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=1000&format=json`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) return [];
  const text = await res.text();
  if (!text.startsWith("{")) return [];
  const json = JSON.parse(text);
  return Object.values(json.query?.pages || {})
    .map((p) => {
      const info = p.imageinfo?.[0];
      if (!info) return null;
      const cleanTitle = String(p.title || "").replace(/^File:/, "");
      if (info.mime !== "image/jpeg" || (info.width || 0) < 600) return null;
      if (REJECT_RE.test(cleanTitle)) return null;
      const lic = info.extmetadata?.LicenseShortName?.value || "CC / Wikimedia";
      const artist = info.extmetadata?.Artist?.value?.replace(/<[^>]+>/g, "").trim() || "Wikimedia Contributor";
      return {
        source: "Wikimedia Commons",
        title: cleanTitle.slice(0, 100),
        attribution: `${artist.slice(0, 70)} · ${lic}`,
        license: lic,
        sourceUrl: info.descriptionurl || info.url,
        imageUrl: info.thumburl || info.url,
      };
    })
    .filter(Boolean);
}

async function searchCleveland(query) {
  await delay(300);
  const url = `https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(query)}&cc0=1&has_image=1&limit=12`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) return [];
  const json = await res.json();
  return (json.data || [])
    .filter((item) => item.images?.web?.url)
    .map((item) => ({
      source: "Cleveland Museum of Art",
      title: String(item.title || "Untitled").slice(0, 100),
      attribution: `${String(item.creators?.[0]?.description || "Unknown").slice(0, 60)} · Cleveland Museum of Art`,
      license: "CC0 1.0 Public Domain",
      sourceUrl: item.url || `https://www.clevelandart.org/art/${item.id}`,
      imageUrl: item.images.web.url,
    }));
}

async function downloadAndCrop2x3(url, destJpg) {
  await delay(250);
  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(9000),
  });
  if (!res.ok) return 0;
  const ct = (res.headers.get("content-type") || "").toLowerCase();
  if (!ct.includes("image/")) return 0;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 18000) return 0;
  try {
    await sharp(buf)
      .resize(800, 1200, { fit: "cover", position: "attention" })
      .jpeg({ quality: 86, progressive: true })
      .toFile(destJpg);
    const stats = fs.statSync(destJpg);
    return stats.size > 14000 ? stats.size : 0;
  } catch {
    return 0;
  }
}

for (const target of TARGETS) {
  const destPath = path.join(OUT_DIR, `${target.slug}.jpg`);
  let chosen = null;

  for (const q of target.queries) {
    if (chosen) break;
    let candidates = [];
    try {
      candidates = await searchWikimedia(q);
    } catch {
      candidates = [];
    }
    for (const cand of candidates) {
      if (usedUrls.has(cand.sourceUrl) || usedUrls.has(cand.imageUrl)) continue;
      try {
        const bytes = await downloadAndCrop2x3(cand.imageUrl, destPath);
        if (bytes > 0) {
          usedUrls.add(cand.sourceUrl);
          usedUrls.add(cand.imageUrl);
          chosen = { ...cand, bytes };
          break;
        }
      } catch {
        continue;
      }
    }
  }

  // Fallback to Cleveland Museum of Art CC0 textile/fashion archive if Wikimedia lacked a clean photo
  if (!chosen && target.cmaFallback) {
    const cmaCandidates = await searchCleveland(target.cmaFallback).catch(() => []);
    for (const cand of cmaCandidates) {
      if (usedUrls.has(cand.sourceUrl)) continue;
      const bytes = await downloadAndCrop2x3(cand.imageUrl, destPath).catch(() => 0);
      if (bytes > 0) {
        usedUrls.add(cand.sourceUrl);
        chosen = { ...cand, bytes };
        break;
      }
    }
  }

  if (!chosen) {
    console.error(`FAILED to download editorial image for ${target.slug}`);
    process.exit(1);
  }

  console.log(`[OK] ${target.slug}.jpg (${Math.round(chosen.bytes / 1024)} KB) — ${chosen.source}: ${chosen.title}`);
  assets.push({
    file: `public/images/articles/${target.slug}.jpg`,
    source: chosen.source,
    title: chosen.title,
    attribution: chosen.attribution.slice(0, 140),
    license: chosen.license,
    sourceUrl: chosen.sourceUrl,
    status: "active",
  });
}

const ledger = {
  site: "SolisMode",
  updatedAt: "2026-12-25",
  policy: "All production editorial plates and 2:3 Pinterest pin base photos use original generated studio assets, Wikimedia Commons, or Cleveland Museum of Art CC0.",
  assets,
  recommendedApis: [
    { name: "Wikimedia Commons API", apiUrl: "https://commons.wikimedia.org/w/api.php", license: "CC-BY / CC-BY-SA / Public Domain" },
    { name: "Cleveland Museum of Art CC0 API", apiUrl: "https://openaccess-api.clevelandart.org/api/artworks/", license: "CC0 1.0 Public Domain" },
    { name: "Unsplash API", envVar: "UNSPLASH_ACCESS_KEY", license: "Unsplash License (optional)" },
    { name: "Pexels API", envVar: "PEXELS_API_KEY", license: "Pexels License (optional)" },
  ],
};

fs.writeFileSync(PROVENANCE_PATH, JSON.stringify(ledger, null, 2) + "\n", "utf8");
console.log(`\nSaved ${assets.length} cropped 800x1200 (2:3) editorial images and updated ${PROVENANCE_PATH}`);
