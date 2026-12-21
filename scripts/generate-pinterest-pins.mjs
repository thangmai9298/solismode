import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const DATA_PATH = path.join(ROOT, "content", "pinterest-pins.json");
const OUT_DIR = path.join(ROOT, "public", "pins");

fs.mkdirSync(OUT_DIR, { recursive: true });

const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const pins = data.pins || [];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildPinSvg(pin) {
  const [c1 = "#FAF7F2", c2 = "#DFCCB3", c3 = "#9A3412", c4 = "#18181B"] =
    pin.palette || [];
  const headline = escapeXml(pin.overlayHeadline);
  const subhead = escapeXml(pin.overlaySubhead);
  const eyebrow = escapeXml(pin.publishWindow.split("(")[0].trim().toUpperCase());

  if (pin.template === "lookbook-split") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1500" width="1000" height="1500">
      <rect width="1000" height="1500" fill="${c1}"/>
      <rect x="0" y="0" width="520" height="1060" fill="${c2}"/>
      <rect x="520" y="0" width="480" height="1060" fill="${c3}"/>
      <path d="M220 960 L220 510 A280 280 0 0 1 780 510 L780 960 Z" fill="${c1}" opacity="0.92"/>
      <circle cx="500" cy="430" r="84" fill="${c2}" opacity="0.88"/>
      <rect x="70" y="70" width="860" height="1360" fill="none" stroke="${c4}" stroke-opacity="0.18" stroke-width="2"/>
      <rect x="70" y="1060" width="860" height="370" fill="${c1}"/>
      <text x="500" y="1148" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="24" letter-spacing="6" fill="${c3}">${eyebrow} · EDIT</text>
      <text x="500" y="1244" text-anchor="middle" font-family="Georgia, serif" font-size="70" font-weight="bold" fill="${c4}">${headline}</text>
      <text x="500" y="1312" text-anchor="middle" font-family="Georgia, serif" font-size="44" font-style="italic" fill="${c3}">${subhead}</text>
      <g transform="translate(410, 1352)">
        ${pin.palette
          .map(
            (hex, i) =>
              `<circle cx="${i * 60}" cy="0" r="16" fill="${hex}" stroke="${c4}" stroke-opacity="0.2" stroke-width="2"/>`
          )
          .join("")}
      </g>
      <text x="500" y="1406" text-anchor="middle" font-family="Georgia, serif" font-size="24" letter-spacing="9" fill="${c4}" opacity="0.72">SOLISMODE.COM</text>
    </svg>`;
  }

  if (pin.template === "textile-card") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1500" width="1000" height="1500">
      <defs>
        <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="1000" height="1500" fill="url(#tg)"/>
      <rect x="64" y="64" width="872" height="1372" fill="none" stroke="${c4}" stroke-opacity="0.2" stroke-width="2"/>
      <rect x="116" y="130" width="768" height="14" fill="${c3}"/>
      <text x="500" y="218" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="24" letter-spacing="6" fill="${c3}">TEXTILE ARCHIVE</text>
      <circle cx="380" cy="540" r="210" fill="${c3}" opacity="0.88"/>
      <circle cx="615" cy="690" r="190" fill="${c4}" opacity="0.16"/>
      <rect x="140" y="920" width="720" height="390" rx="18" fill="${c1}" fill-opacity="0.95" stroke="${c2}" stroke-width="3"/>
      <text x="500" y="1032" text-anchor="middle" font-family="Georgia, serif" font-size="64" font-weight="bold" fill="${c4}">${headline}</text>
      <line x1="360" y1="1078" x2="640" y2="1078" stroke="${c3}" stroke-width="3"/>
      <text x="500" y="1146" text-anchor="middle" font-family="Georgia, serif" font-size="42" font-style="italic" fill="${c3}">${subhead}</text>
      <g transform="translate(410, 1226)">
        ${pin.palette
          .map(
            (hex, i) =>
              `<circle cx="${i * 60}" cy="0" r="18" fill="${hex}" stroke="${c4}" stroke-opacity="0.2" stroke-width="2"/>`
          )
          .join("")}
      </g>
      <text x="500" y="1394" text-anchor="middle" font-family="Georgia, serif" font-size="26" letter-spacing="10" fill="${c4}" opacity="0.78">SOLISMODE.COM</text>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1500" width="1000" height="1500">
    <defs>
      <linearGradient id="ag" x1="0" y1="0" x2="0.2" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="1000" height="1500" fill="url(#ag)"/>
    <rect x="48" y="48" width="904" height="1404" fill="none" stroke="${c4}" stroke-opacity="0.18" stroke-width="2"/>
    <text x="500" y="134" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="24" letter-spacing="6" fill="${c3}">${eyebrow} · CAPSULE</text>
    <path d="M190 950 L190 480 A310 310 0 0 1 810 480 L810 950 Z" fill="${c4}" opacity="0.1"/>
    <path d="M260 950 L260 540 A240 240 0 0 1 740 540 L740 950 Z" fill="${c3}" opacity="0.9"/>
    <path d="M350 950 L350 640 A150 150 0 0 1 650 640 L650 950 Z" fill="${c1}" opacity="0.94"/>
    <circle cx="500" cy="410" r="68" fill="${c2}" opacity="0.95"/>
    <line x1="140" y1="950" x2="860" y2="950" stroke="${c4}" stroke-opacity="0.35" stroke-width="2"/>
    <text x="500" y="1090" text-anchor="middle" font-family="Georgia, serif" font-size="70" font-weight="bold" fill="${c4}">${headline}</text>
    <text x="500" y="1168" text-anchor="middle" font-family="Georgia, serif" font-size="48" font-style="italic" fill="${c3}">${subhead}</text>
    <rect x="250" y="1220" width="500" height="62" rx="31" fill="${c1}" stroke="${c3}" stroke-width="2"/>
    <text x="500" y="1260" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="22" letter-spacing="2" fill="${c4}">2:3 PINTEREST EDITION</text>
    <text x="500" y="1394" text-anchor="middle" font-family="Georgia, serif" font-size="26" letter-spacing="10" fill="${c4}" opacity="0.78">SOLISMODE.COM</text>
  </svg>`;
}

for (const pin of pins) {
  const svgBuffer = Buffer.from(buildPinSvg(pin), "utf8");
  const outPath = path.join(OUT_DIR, pin.filename);
  await sharp(svgBuffer, { density: 72 })
    .resize(1000, 1500)
    .png({ compressionLevel: 9 })
    .toFile(outPath);
}

console.log(`Generated ${pins.length} raster 1000x1500 (2:3) Pinterest PNG pins in ${OUT_DIR}`);
