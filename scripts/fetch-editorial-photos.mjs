import fs from "node:fs";
import path from "node:path";

/**
 * Queries legal high-resolution fashion/linen photography from Unsplash or Pexels APIs.
 * Default --dry-run validates content/media-provenance.json offline.
 *
 * Live usage (requires UNSPLASH_ACCESS_KEY or PEXELS_API_KEY):
 *   node scripts/fetch-editorial-photos.mjs --query "linen capsule beige" --limit 5
 */
const ROOT = process.cwd();
const PROVENANCE_PATH = path.join(ROOT, "content", "media-provenance.json");
const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run") || args.length === 0;

if (isDryRun) {
  const ledger = JSON.parse(fs.readFileSync(PROVENANCE_PATH, "utf8"));
  for (const asset of ledger.assets || []) {
    const full = path.join(ROOT, asset.file);
    if (!fs.existsSync(full)) {
      console.error(`Missing asset in provenance ledger: ${asset.file}`);
      process.exit(1);
    }
  }
  console.log(
    `SolisMode media provenance dry-run PASSED: ${(ledger.assets || []).length} tracked assets verified, ${(ledger.recommendedApis || []).length} licensed photo APIs configured.`
  );
  process.exit(0);
}

const queryIdx = args.indexOf("--query");
const query = queryIdx !== -1 && args[queryIdx + 1] ? args[queryIdx + 1] : "minimalist linen fashion";
const limitIdx = args.indexOf("--limit");
const limit = limitIdx !== -1 && args[limitIdx + 1] ? Number(args[limitIdx + 1]) : 5;

if (process.env.UNSPLASH_ACCESS_KEY) {
  const res = await fetch(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&orientation=portrait&per_page=${limit}`,
    { headers: { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` } }
  );
  const data = await res.json();
  console.log(
    JSON.stringify(
      (data.results || []).map((p) => ({
        source: "Unsplash",
        license: "Unsplash License",
        photographer: p.user?.name,
        sourceUrl: p.links?.html,
        imageUrl: p.urls?.regular,
      })),
      null,
      2
    )
  );
} else if (process.env.PEXELS_API_KEY) {
  const res = await fetch(
    `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=portrait&per_page=${limit}`,
    { headers: { Authorization: process.env.PEXELS_API_KEY } }
  );
  const data = await res.json();
  console.log(
    JSON.stringify(
      (data.photos || []).map((p) => ({
        source: "Pexels",
        license: "Pexels License",
        photographer: p.photographer,
        sourceUrl: p.url,
        imageUrl: p.src?.large2x,
      })),
      null,
      2
    )
  );
} else {
  console.log(
    "Set UNSPLASH_ACCESS_KEY or PEXELS_API_KEY for live editorial photo search. No API key detected."
  );
}
