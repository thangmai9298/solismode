import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "public", "images", "articles");
fs.mkdirSync(OUT_DIR, { recursive: true });

/* Sunlit Atelier Deux-Cé earth-tone plates (flat, zero gradients, 0px print-flat) */
const LOOKBOOKS = [
  { slug: "mediterranean-summer-linen-capsule-wardrobe", eyebrow: "CAPSULE EDIT", title: "Mediterranean Linen", meta: "160–190 GSM Belgian Flax", bg: "#D8DDC6", panel: "#EEE5DA", bar: "#AFB371", ink: "#000000" },
  { slug: "minimalist-autumn-winter-quiet-luxury-work-capsule", eyebrow: "WORK CAPSULE", title: "Quiet Luxury Tailoring", meta: "320–450 GSM Virgin Wool", bg: "#9C978A", panel: "#EEE5DA", bar: "#D8D0C5", ink: "#000000" },
  { slug: "sezane-knitwear-sizing-quality-guide", eyebrow: "BRAND DOSSIER", title: "Sezane Knitwear Fit", meta: "Runs Small · Kid Mohair", bg: "#EEE5DA", panel: "#D8D0C5", bar: "#AFB371", ink: "#000000" },
  { slug: "everlane-vs-quince-cashmere-linen-brand-fit-review", eyebrow: "BRAND COMPARISON", title: "Everlane vs Quince", meta: "Grade-A 2-Ply Cashmere", bg: "#D8D0C5", panel: "#FFFFFF", bar: "#9C978A", ink: "#000000" },
  { slug: "how-to-style-wide-leg-linen-trousers-petite-tall", eyebrow: "PROPORTIONS", title: "Wide-Leg Linen", meta: "Petite & Tall Inseams", bg: "#AFB371", panel: "#EEE5DA", bar: "#D8DDC6", ink: "#000000" },
  { slug: "warm-terracotta-camel-ecru-tonal-dressing-guide", eyebrow: "COLOR HARMONY", title: "Tonal Neutrals", meta: "Camel, Linen & Sage", bg: "#AAAAa4", panel: "#EEE5DA", bar: "#D8DDC6", ink: "#000000" },
  { slug: "belgian-flax-linen-vs-european-hemp-gsm-breathability", eyebrow: "TEXTILE ARCHIVE", title: "Linen vs Hemp", meta: "150–240 GSM Guide", bg: "#D8DDC6", panel: "#FFFFFF", bar: "#9C978A", ink: "#000000" },
  { slug: "grade-a-mongolian-cashmere-vs-extra-fine-merino-wool", eyebrow: "TEXTILE ARCHIVE", title: "Cashmere vs Merino", meta: "14–15.5 um vs 18.5 um", bg: "#EEE5DA", panel: "#AFB371", bar: "#D8D0C5", ink: "#000000" },
  { slug: "sandwich-method-minimalist-linen-outfits", eyebrow: "STYLING RULE", title: "Sandwich Method", meta: "Top-to-Toe Balance", bg: "#D8DDC6", panel: "#EEE5DA", bar: "#9C978A", ink: "#000000" },
];

for (const lb of LOOKBOOKS) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200" width="800" height="1200" role="img" aria-label="${lb.title}">
  <rect width="800" height="1200" fill="${lb.bg}"/>
  <rect x="80" y="130" width="640" height="720" fill="${lb.panel}"/>
  <rect x="180" y="250" width="440" height="480" fill="${lb.bar}"/>
  <rect x="280" y="370" width="240" height="240" fill="#FFFFFF"/>
  <line x1="80" y1="900" x2="720" y2="900" stroke="#000000" stroke-width="2"/>
  <text x="80" y="96" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="4" fill="${lb.ink}">${lb.eyebrow}</text>
  <text x="720" y="96" text-anchor="end" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" letter-spacing="3" fill="${lb.ink}">2:3</text>
  <text x="80" y="972" font-family="Georgia, serif" font-size="56" fill="#000000">${lb.title}</text>
  <text x="80" y="1028" font-family="Helvetica Neue, Arial, sans-serif" font-size="26" letter-spacing="2" fill="#000000">${lb.meta}</text>
  <text x="80" y="1126" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="5" fill="#000000">SOLISMODE</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${lb.slug}.svg`), svg, "utf8");
}

console.log(`Generated ${LOOKBOOKS.length} sunlit flat 2:3 lookbooks in ${OUT_DIR}`);
