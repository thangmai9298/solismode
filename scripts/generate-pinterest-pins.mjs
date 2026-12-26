import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const DATA_PATH = path.join(ROOT, "content", "pinterest-pins.json");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const OUT_DIR = path.join(ROOT, "public", "pins");

fs.mkdirSync(OUT_DIR, { recursive: true });

const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const pins = data.pins || [];

const EARTH_PALETTES = [
  ["#EEE5DA", "#D8DDC6", "#AFB371", "#000000"],
  ["#D8DDC6", "#FFFFFF", "#9C978A", "#000000"],
  ["#D8D0C5", "#EEE5DA", "#AFB371", "#000000"],
  ["#FFFFFF", "#EEE5DA", "#D8D0C5", "#000000"],
];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getSlugFromPath(articlePath) {
  return articlePath.split("/").filter(Boolean).pop();
}

async function renderRealPhotoPin(pin, photoPath) {
  const headline = escapeXml(pin.overlayHeadline);
  const subhead = escapeXml(pin.overlaySubhead);
  const eyebrow = escapeXml(pin.publishWindow.split("(")[0].trim().toUpperCase());
  const outPath = path.join(OUT_DIR, pin.filename);

  if (pin.template === "lookbook-split") {
    const cropped = await sharp(photoPath).resize(840, 1020, { fit: "cover", position: "attention" }).toBuffer();
    const overlaySvg = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500">
        <line x1="80" y1="1142" x2="920" y2="1142" stroke="#000000" stroke-width="2"/>
        <text x="80" y="1202" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="4" fill="#000000">${eyebrow} · LOOKBOOK</text>
        <text x="80" y="1282" font-family="Georgia, serif" font-size="64" fill="#000000">${headline}</text>
        <text x="80" y="1340" font-family="Helvetica Neue, Arial, sans-serif" font-size="30" letter-spacing="2" fill="#000000">${subhead}</text>
        <text x="80" y="1420" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="5" fill="#000000">SOLISMODE</text>
      </svg>`,
      "utf8"
    );
    await sharp({ create: { width: 1000, height: 1500, channels: 4, background: "#D8DDC6" } })
      .composite([{ input: cropped, left: 80, top: 80 }, { input: overlaySvg, left: 0, top: 0 }])
      .png({ compressionLevel: 9 })
      .toFile(outPath);
    return;
  }

  if (pin.template === "textile-card") {
    const cropped = await sharp(photoPath).resize(1000, 1080, { fit: "cover", position: "attention" }).toBuffer();
    const overlaySvg = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500">
        <text x="72" y="112" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="4" fill="#000000">SOLISMODE · TEXTILE &amp; FIT</text>
        <line x1="72" y1="138" x2="928" y2="138" stroke="#000000" stroke-width="2"/>
        <text x="72" y="246" font-family="Georgia, serif" font-size="68" fill="#000000">${headline}</text>
        <text x="72" y="316" font-family="Helvetica Neue, Arial, sans-serif" font-size="32" letter-spacing="2" fill="#000000">${subhead}</text>
        <text x="72" y="378" font-family="Helvetica Neue, Arial, sans-serif" font-size="20" letter-spacing="4" fill="#52525B">${eyebrow} · 2:3 PIN</text>
      </svg>`,
      "utf8"
    );
    await sharp({ create: { width: 1000, height: 1500, channels: 4, background: "#FFFFFF" } })
      .composite([{ input: cropped, left: 0, top: 420 }, { input: overlaySvg, left: 0, top: 0 }])
      .png({ compressionLevel: 9 })
      .toFile(outPath);
    return;
  }

  const cropped = await sharp(photoPath).resize(1000, 1080, { fit: "cover", position: "attention" }).toBuffer();
  const overlaySvg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500">
      <line x1="72" y1="1126" x2="928" y2="1126" stroke="#000000" stroke-width="2"/>
      <text x="72" y="1186" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="4" fill="#000000">${eyebrow} · EDIT</text>
      <text x="72" y="1272" font-family="Georgia, serif" font-size="68" fill="#000000">${headline}</text>
      <text x="72" y="1338" font-family="Helvetica Neue, Arial, sans-serif" font-size="32" letter-spacing="2" fill="#000000">${subhead}</text>
      <text x="72" y="1424" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="5" fill="#000000">SOLISMODE.COM</text>
    </svg>`,
    "utf8"
  );
  await sharp({ create: { width: 1000, height: 1500, channels: 4, background: "#EEE5DA" } })
    .composite([{ input: cropped, left: 0, top: 0 }, { input: overlaySvg, left: 0, top: 0 }])
    .png({ compressionLevel: 9 })
    .toFile(outPath);
}

async function renderSvgPlatePin(pin, idx) {
  const [c1, c2, c3, c4] = EARTH_PALETTES[idx % EARTH_PALETTES.length];
  const headline = escapeXml(pin.overlayHeadline);
  const subhead = escapeXml(pin.overlaySubhead);
  const eyebrow = escapeXml(pin.publishWindow.split("(")[0].trim().toUpperCase());
  const outPath = path.join(OUT_DIR, pin.filename);

  const svg =
    pin.template === "lookbook-split"
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1500" width="1000" height="1500">
          <rect width="1000" height="1500" fill="${c1}"/>
          <rect x="0" y="0" width="500" height="1040" fill="${c2}"/>
          <rect x="500" y="0" width="500" height="1040" fill="${c3}"/>
          <rect x="180" y="220" width="640" height="600" fill="${c1}"/>
          <line x1="80" y1="1100" x2="920" y2="1100" stroke="${c4}" stroke-width="2"/>
          <text x="80" y="1172" font-family="Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="600" letter-spacing="4" fill="${c4}">${eyebrow}</text>
          <text x="80" y="1264" font-family="Georgia, serif" font-size="68" fill="${c4}">${headline}</text>
          <text x="80" y="1328" font-family="Helvetica Neue, Arial, sans-serif" font-size="34" letter-spacing="2" fill="${c4}">${subhead}</text>
          <text x="80" y="1420" font-family="Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="600" letter-spacing="5" fill="${c4}">SOLISMODE</text>
        </svg>`
      : pin.template === "textile-card"
        ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1500" width="1000" height="1500">
            <rect width="1000" height="1500" fill="${c1}"/>
            <rect x="80" y="110" width="840" height="760" fill="${c2}"/>
            <rect x="200" y="230" width="600" height="520" fill="${c3}"/>
            <rect x="310" y="340" width="380" height="300" fill="#FFFFFF"/>
            <text x="80" y="960" font-family="Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="600" letter-spacing="4" fill="${c4}">TEXTILE ARCHIVE</text>
            <line x1="80" y1="994" x2="920" y2="994" stroke="${c4}" stroke-width="2"/>
            <text x="80" y="1116" font-family="Georgia, serif" font-size="68" fill="${c4}">${headline}</text>
            <text x="80" y="1186" font-family="Helvetica Neue, Arial, sans-serif" font-size="34" letter-spacing="2" fill="${c4}">${subhead}</text>
            <text x="80" y="1410" font-family="Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="600" letter-spacing="5" fill="${c4}">SOLISMODE · 2:3</text>
          </svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1500" width="1000" height="1500">
            <rect width="1000" height="1500" fill="${c1}"/>
            <text x="80" y="120" font-family="Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="600" letter-spacing="4" fill="${c4}">${eyebrow} · EDIT</text>
            <rect x="80" y="180" width="840" height="820" fill="${c3}"/>
            <rect x="180" y="290" width="640" height="600" fill="${c2}"/>
            <line x1="80" y1="1080" x2="920" y2="1080" stroke="${c4}" stroke-width="2"/>
            <text x="80" y="1178" font-family="Georgia, serif" font-size="68" fill="${c4}">${headline}</text>
            <text x="80" y="1248" font-family="Helvetica Neue, Arial, sans-serif" font-size="34" letter-spacing="2" fill="${c4}">${subhead}</text>
            <text x="80" y="1410" font-family="Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="600" letter-spacing="5" fill="${c4}">SOLISMODE</text>
          </svg>`;

  await sharp(Buffer.from(svg, "utf8"), { density: 72 })
    .resize(1000, 1500)
    .png({ compressionLevel: 9 })
    .toFile(outPath);
}

let realPhotoCount = 0;
function findRealArticlePhoto(slug) {
  for (const ext of [".jpg", ".jpeg", ".webp", ".png"]) {
    const candidate = path.join(IMAGES_DIR, `${slug}${ext}`);
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

for (let i = 0; i < pins.length; i += 1) {
  const pin = pins[i];
  const slug = getSlugFromPath(pin.articlePath);
  const photoPath = findRealArticlePhoto(slug);
  if (photoPath) {
    await renderRealPhotoPin(pin, photoPath);
    realPhotoCount += 1;
  } else {
    await renderSvgPlatePin(pin, i);
  }
}

console.log(`Generated ${pins.length} hybrid 1000x1500 (2:3) Pinterest PNG pins (${realPhotoCount} composited from real photos) in ${OUT_DIR}`);
