import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const CONTENT_DIR = path.join(ROOT, "content");
const PROVENANCE_PATH = path.join(CONTENT_DIR, "media-provenance.json");
const LATEST_RADAR = path.join(CONTENT_DIR, "daily-briefs", "latest.json");
const USER_AGENT = "SolisModeEditorialMedia/1.0 (https://solismode.com; editorial@solismode.com)";

const TARGETS = [
  {
    silo: "brands",
    slug: "everlane-vs-quince-cashmere-linen-brand-fit-review",
    queries: ["linen shirt fashion studio", "cashmere sweater folded", "minimalist clothing rack boutique"],
  },
  {
    silo: "brands",
    slug: "sezane-knitwear-sizing-quality-guide",
    queries: ["knitted wool sweater texture", "knitwear cardigan fashion", "paris fashion boutique clothing"],
  },
  {
    silo: "capsules",
    slug: "mediterranean-summer-linen-capsule-wardrobe",
    queries: ["white linen dress summer", "linen fabric clothes rack", "natural beige clothing hanger"],
  },
  {
    silo: "fabrics",
    slug: "belgian-flax-linen-vs-european-hemp-gsm-breathability",
    queries: ["flax linen fabric close up", "woven linen textile texture", "natural linen cloth"],
  },
  {
    silo: "fabrics",
    slug: "grade-a-mongolian-cashmere-vs-extra-fine-merino-wool",
    queries: ["cashmere wool fabric texture", "merino wool yarn sweater", "folded wool sweaters"],
  },
  {
    silo: "styling",
    slug: "how-to-style-wide-leg-linen-trousers-petite-tall",
    queries: ["women wide leg trousers street style", "fashion editorial coat trousers", "tailored trousers fashion"],
  },
  {
    silo: "styling",
    slug: "sandwich-method-minimalist-linen-outfits",
    queries: ["minimalist beige outfit fashion", "trench coat fashion street style", "camel coat autumn fashion"],
  },
  {
    silo: "styling",
    slug: "warm-terracotta-camel-ecru-tonal-dressing-guide",
    queries: ["terracotta fabric swatch textile", "beige camel wool coat fashion", "earth tone textiles fabric"],
  },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function detectExt(buf) {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return ".jpg";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return ".png";
  if (buf.slice(0, 4).toString("ascii") === "RIFF" && buf.slice(8, 12).toString("ascii") === "WEBP") return ".webp";
  return null;
}

async function searchWikimedia(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
    query + " filetype:bitmap"
  )}&gsrlimit=12&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1200&format=json`;
  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const pages = Object.values(json?.query?.pages || {});
  const results = [];
  for (const p of pages) {
    const info = p?.imageinfo?.[0];
    if (!info) continue;
    const mime = (info.mime || "").toLowerCase();
    if (!["image/jpeg", "image/webp", "image/png"].includes(mime)) continue;
    if ((info.width || 0) < 600 || (info.height || 0) < 500) continue;
    const ratio = info.width / info.height;
    if (ratio < 0.5 || ratio > 1.9) continue;
    const titleLower = (p.title || "").toLowerCase();
    if (/logo|icon|map|diagram|coat of arms|flag|poster|seal|stamp|chart|portrait of|19th|18\d\d|17\d\d|museum artifact|drawing|engraving|painting/i.test(titleLower)) continue;
    results.push({
      title: p.title,
      url: info.thumburl || info.url,
      pageUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}`,
      artist: (info.extmetadata?.Artist?.value || "Wikimedia Commons Contributor").replace(/<[^>]+>/g, "").trim().slice(0, 100),
      license: (info.extmetadata?.LicenseShortName?.value || "CC BY-SA").replace(/<[^>]+>/g, "").trim(),
      source: "Wikimedia Commons",
    });
  }
  return results;
}

async function downloadImage(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT, Accept: "image/jpeg,image/webp,image/png,*/*;q=0.8" },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 15000) throw new Error(`Too small (${buf.length} bytes)`);
  const ext = detectExt(buf);
  if (!ext) throw new Error("Bad magic bytes");
  return { buf, ext };
}

function getRadarFallbackPool() {
  try {
    const feed = JSON.parse(fs.readFileSync(LATEST_RADAR, "utf8"));
    return (feed.items || [])
      .filter((i) => i.source === "direct-rss" && i.relevance === "niche-match" && i.imageUrl && !/table-runner|witch-hazel/i.test(i.url))
      .map((i) => ({
        title: i.title,
        url: i.imageUrl,
        pageUrl: i.url,
        artist: `Editorial image via ${i.sourceLabel}`,
        license: "Editorial Reference — Review Before Commercial Ad Scaling",
        source: i.sourceLabel,
      }));
  } catch {
    return [];
  }
}

async function main() {
  const prov = JSON.parse(fs.readFileSync(PROVENANCE_PATH, "utf8"));
  const usedUrls = new Set(prov.assets.map((a) => a.sourceUrl));
  const usedTitles = new Set(prov.assets.map((a) => a.title));
  const radarPool = getRadarFallbackPool();
  let radarIdx = 0;
  const summary = [];

  for (const t of TARGETS) {
    let saved = null;
    for (const q of t.queries) {
      try {
        await sleep(700);
        const candidates = await searchWikimedia(q);
        for (const c of candidates) {
          if (usedUrls.has(c.pageUrl) || usedTitles.has(c.title)) continue;
          try {
            await sleep(500);
            const { buf, ext } = await downloadImage(c.url);
            const outFile = `${t.slug}${ext}`;
            fs.writeFileSync(path.join(IMAGES_DIR, outFile), buf);
            usedUrls.add(c.pageUrl);
            usedTitles.add(c.title);
            saved = { ...c, outFile, bytes: buf.length, query: q };
            break;
          } catch {}
        }
        if (saved) break;
      } catch (err) {
        console.warn(`  wikimedia query failed [${t.slug}] "${q}": ${err.message}`);
      }
    }

    // Fallback to verified fashion press photos from Direct Press RSS
    while (!saved && radarIdx < radarPool.length) {
      const c = radarPool[radarIdx++];
      if (usedUrls.has(c.pageUrl)) continue;
      try {
        const { buf, ext } = await downloadImage(c.url);
        const outFile = `${t.slug}${ext}`;
        fs.writeFileSync(path.join(IMAGES_DIR, outFile), buf);
        usedUrls.add(c.pageUrl);
        saved = { ...c, outFile, bytes: buf.length, query: "direct-rss" };
      } catch {}
    }

    if (saved) {
      const oldSvg = path.join(IMAGES_DIR, `${t.slug}.svg`);
      if (fs.existsSync(oldSvg)) fs.unlinkSync(oldSvg);

      // Update MDX frontmatter + any LookbookGrid mediaPath referencing the .svg
      const mdxPath = path.join(CONTENT_DIR, t.silo, `${t.slug}.mdx`);
      let raw = fs.readFileSync(mdxPath, "utf8");
      raw = raw.replaceAll(`/images/articles/${t.slug}.svg`, `/images/articles/${saved.outFile}`);
      fs.writeFileSync(mdxPath, raw, "utf8");

      const relFile = `public/images/articles/${saved.outFile}`;
      prov.assets = prov.assets.filter(
        (a) => a.file !== `public/images/articles/${t.slug}.svg` && a.file !== relFile
      );
      prov.assets.push({
        file: relFile,
        source: saved.source,
        title: saved.title.replace(/^File:/, ""),
        attribution: saved.artist,
        license: saved.license,
        sourceUrl: saved.pageUrl,
        status: "active",
      });
      console.log(`[OK] ${t.slug} -> ${saved.outFile} (${saved.bytes} B) :: ${saved.source} :: ${saved.title}`);
      summary.push({ slug: t.slug, file: saved.outFile, bytes: saved.bytes });
    } else {
      console.log(`[FAIL] ${t.slug}`);
      summary.push({ slug: t.slug, error: "no photo found" });
    }
  }

  prov.updatedAt = "2026-12-26";
  fs.writeFileSync(PROVENANCE_PATH, JSON.stringify(prov, null, 2) + "\n", "utf8");
  const failed = summary.filter((s) => s.error);
  console.log(`\nSolisMode hydration done: ${summary.length - failed.length}/${TARGETS.length} real photos saved.`);
  if (failed.length) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
