import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const DATA_PATH = path.join(ROOT, "content", "pinterest-pins.json");
const PINS_DIR = path.join(ROOT, "public", "pins");
const CONTENT_DIR = path.join(ROOT, "content");
const FORBIDDEN_CROSS_LINKS = ["ochrepaper", "truetally"];

const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const errors = [];

const boardIds = new Set((data.boards || []).map((b) => b.id));
if (boardIds.size < 8) {
  errors.push(`Expected >= 8 Pinterest boards, found ${boardIds.size}.`);
}

const pins = data.pins || [];
if (pins.length < 24) {
  errors.push(`Expected >= 24 fresh Pinterest pins, found ${pins.length}.`);
}

const titlesSeen = new Set();
const filesSeen = new Set();
const pinsByArticle = new Map();

for (const pin of pins) {
  const label = `pin:${pin.id}`;

  if (!boardIds.has(pin.boardId)) {
    errors.push(`${label}: unknown boardId "${pin.boardId}".`);
  }
  if (!pin.title || pin.title.length > 100) {
    errors.push(`${label}: title must be <= 100 chars (got ${pin.title?.length}).`);
  }
  if (!pin.description || pin.description.length < 100 || pin.description.length > 200) {
    errors.push(
      `${label}: description must be 100-200 chars (got ${pin.description?.length}).`
    );
  }
  if (pin.title.includes("#") || pin.description.includes("#")) {
    errors.push(`${label}: hashtags are deprioritized on Pinterest — remove #.`);
  }
  if (titlesSeen.has(pin.title)) {
    errors.push(`${label}: duplicate pin title (must be fresh pins).`);
  }
  titlesSeen.add(pin.title);

  if (filesSeen.has(pin.filename)) {
    errors.push(`${label}: duplicate filename "${pin.filename}".`);
  }
  filesSeen.add(pin.filename);

  const mdxPath = path.join(CONTENT_DIR, `${pin.articlePath.replace(/^\//, "")}.mdx`);
  if (!fs.existsSync(mdxPath)) {
    errors.push(`${label}: articlePath "${pin.articlePath}" has no MDX file.`);
  }
  pinsByArticle.set(pin.articlePath, (pinsByArticle.get(pin.articlePath) || 0) + 1);

  const pngPath = path.join(PINS_DIR, pin.filename);
  if (!fs.existsSync(pngPath)) {
    errors.push(`${label}: missing PNG at public/pins/${pin.filename}. Run npm run pins:build.`);
  } else {
    const meta = await sharp(pngPath).metadata();
    if (meta.width !== 1000 || meta.height !== 1500) {
      errors.push(`${label}: PNG must be exactly 1000x1500 (got ${meta.width}x${meta.height}).`);
    }
  }

  const rawLower = JSON.stringify(pin).toLowerCase();
  for (const forbidden of FORBIDDEN_CROSS_LINKS) {
    if (rawLower.includes(forbidden)) {
      errors.push(`${label}: forbidden cross-site reference "${forbidden}" found!`);
    }
  }
}

for (const [articlePath, count] of pinsByArticle.entries()) {
  if (count < 3) {
    errors.push(`Article "${articlePath}" has only ${count} pins (expected >= 3 fresh pins).`);
  }
}

if (errors.length > 0) {
  console.error("SolisMode Pinterest FOUND audit FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(
  `SolisMode Pinterest FOUND audit PASSED: ${boardIds.size} boards, ${pins.length} unique 1000x1500 PNG pins across ${pinsByArticle.size} articles.`
);
