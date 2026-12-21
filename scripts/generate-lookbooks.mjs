import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "public", "images", "articles");
fs.mkdirSync(OUT_DIR, { recursive: true });

const LOOKBOOKS = [
  {
    slug: "mediterranean-summer-linen-capsule-wardrobe",
    eyebrow: "CAPSULE EDIT · 12 PIECES",
    title: "Mediterranean",
    titleLine2: "Summer Linen",
    meta: "160–190 GSM Belgian Flax",
    bg1: "#F4EDE2",
    bg2: "#E1CEB4",
    accent: "#9A3412",
    gold: "#C28B37",
    dark: "#2C2420",
  },
  {
    slug: "minimalist-autumn-winter-quiet-luxury-work-capsule",
    eyebrow: "CAPSULE EDIT · TAILORING",
    title: "Autumn / Winter",
    titleLine2: "Quiet Luxury",
    meta: "320–450 GSM Wool & Cashmere",
    bg1: "#EFEAE3",
    bg2: "#CFC3B4",
    accent: "#4A372B",
    gold: "#C28B37",
    dark: "#18181B",
  },
  {
    slug: "sezane-knitwear-sizing-quality-guide",
    eyebrow: "BRAND DOSSIER · SÉZANE",
    title: "Sézane Knitwear",
    titleLine2: "Fit & Sizing",
    meta: "Runs Small · Kid Mohair",
    bg1: "#FAF1E8",
    bg2: "#E6C7B2",
    accent: "#9A3412",
    gold: "#C28B37",
    dark: "#2F1D18",
  },
  {
    slug: "everlane-vs-quince-cashmere-linen-brand-fit-review",
    eyebrow: "BRAND COMPARISON",
    title: "Everlane vs",
    titleLine2: "Quince Fit",
    meta: "Grade-A 2-Ply Cashmere",
    bg1: "#F3EEE7",
    bg2: "#D8CEC1",
    accent: "#7C2D12",
    gold: "#B88435",
    dark: "#1F1D1C",
  },
  {
    slug: "how-to-style-wide-leg-linen-trousers-petite-tall",
    eyebrow: "STYLING · PROPORTIONS",
    title: "Wide-Leg Linen",
    titleLine2: "Petite & Tall",
    meta: "180 GSM French Linen",
    bg1: "#F6F0E6",
    bg2: "#DFCCB3",
    accent: "#9A3412",
    gold: "#C28B37",
    dark: "#262320",
  },
  {
    slug: "warm-terracotta-camel-ecru-tonal-dressing-guide",
    eyebrow: "COLOR HARMONY · 2:3",
    title: "Terracotta, Camel",
    titleLine2: "& Ecru Tones",
    meta: "Silk-Wool & Cashmere",
    bg1: "#FAF4EC",
    bg2: "#D8A482",
    accent: "#9A3412",
    gold: "#C28B37",
    dark: "#3B231A",
  },
  {
    slug: "belgian-flax-linen-vs-european-hemp-gsm-breathability",
    eyebrow: "TEXTILE ARCHIVE · GSM",
    title: "Belgian Linen",
    titleLine2: "vs Hemp",
    meta: "150–240 GSM Breathability",
    bg1: "#F2EFE8",
    bg2: "#CBC7B7",
    accent: "#6B5E42",
    gold: "#C28B37",
    dark: "#25241F",
  },
  {
    slug: "grade-a-mongolian-cashmere-vs-extra-fine-merino-wool",
    eyebrow: "TEXTILE ARCHIVE · MICRONS",
    title: "Cashmere vs",
    titleLine2: "Merino Wool",
    meta: "14–15.5 µm vs 15–18.5 µm",
    bg1: "#F6F1EA",
    bg2: "#D5C5B5",
    accent: "#7C2D12",
    gold: "#C28B37",
    dark: "#1C1A19",
  },
];

for (const lb of LOOKBOOKS) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200" width="800" height="1200" role="img" aria-label="${lb.title} ${lb.titleLine2}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="${lb.bg1}"/>
      <stop offset="100%" stop-color="${lb.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="1200" fill="url(#bg)"/>
  <rect x="38" y="38" width="724" height="1124" fill="none" stroke="${lb.dark}" stroke-opacity="0.16" stroke-width="1.5"/>

  <text x="400" y="106" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="20" letter-spacing="5" fill="${lb.accent}">${lb.eyebrow}</text>

  <!-- Minimalist couture silhouette arch composition -->
  <path d="M180 780 L180 430 A220 220 0 0 1 620 430 L620 780 Z" fill="${lb.dark}" opacity="0.12"/>
  <path d="M235 780 L235 470 A165 165 0 0 1 565 470 L565 780 Z" fill="${lb.accent}" opacity="0.88"/>
  <path d="M295 780 L295 545 A105 105 0 0 1 505 545 L505 780 Z" fill="${lb.bg1}" opacity="0.92"/>
  <circle cx="400" cy="390" r="56" fill="${lb.gold}" opacity="0.9"/>
  <line x1="140" y1="780" x2="660" y2="780" stroke="${lb.dark}" stroke-width="1.5" opacity="0.4"/>

  <text x="400" y="886" text-anchor="middle" font-family="Georgia, serif" font-size="68" font-weight="600" fill="${lb.dark}">${lb.title}</text>
  <text x="400" y="962" text-anchor="middle" font-family="Georgia, serif" font-size="66" font-style="italic" fill="${lb.accent}">${lb.titleLine2}</text>

  <rect x="200" y="1008" width="400" height="46" rx="23" fill="${lb.bg1}" stroke="${lb.gold}" stroke-width="1.5"/>
  <text x="400" y="1038" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="18" letter-spacing="1.5" fill="${lb.dark}">${lb.meta}</text>

  <text x="400" y="1122" text-anchor="middle" font-family="Georgia, serif" font-size="24" letter-spacing="8" fill="${lb.dark}" opacity="0.78">SOLISMODE</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${lb.slug}.svg`), svg, "utf8");
}

console.log(`Generated ${LOOKBOOKS.length} vertical 2:3 editorial SVG lookbooks in ${OUT_DIR}`);
