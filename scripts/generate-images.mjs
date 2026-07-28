/**
 * Generates the abstract technical artwork used across the site.
 *
 * These are deliberately vector scenes rather than stock photography: they
 * weigh 2–4 kB each, stay razor sharp on any display, and keep the palette
 * consistent site-wide. Replace the output files with real project photography
 * when it is available — every consumer uses next/image, so nothing else has
 * to change.
 *
 *   node scripts/generate-images.mjs
 */

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");

const W = 1200;
const H = 900;

const palettes = {
  blue: ["#1f45e5", "#162c95", "#001740"],
  deep: ["#0b2a6f", "#002868", "#00102e"],
  slate: ["#4f5d7e", "#2a3145", "#10131f"],
  red: ["#9b0c2b", "#5c1030", "#00102e"],
  sky: ["#3566f4", "#1834c4", "#001740"],
};

/* ------------------------------ motifs ---------------------------------- */

/** Isometric rows of solar modules. */
function solarArray() {
  const rows = [];
  for (let row = 0; row < 4; row += 1) {
    const y = 380 + row * 130;
    const skew = 120 - row * 18;
    const opacity = 0.5 - row * 0.08;
    for (let col = 0; col < 5; col += 1) {
      const x = 120 + col * 190 + row * 26;
      rows.push(
        `<path d="M${x} ${y} l180 -${skew} l86 46 l-180 ${skew} Z" fill="rgba(255,255,255,${opacity.toFixed(
          2,
        )})" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>`,
        `<path d="M${x + 60} ${y - 40} l180 -${skew}" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>`,
      );
    }
  }
  return rows.join("");
}

/** Orthogonal circuit traces with junction pads. */
function circuitLines() {
  const parts = [];
  const seeds = [
    [80, 200, 420, 300],
    [80, 420, 300, 560],
    [640, 160, 380, 420],
    [520, 640, 500, 180],
    [200, 700, 700, 120],
  ];
  seeds.forEach(([x, y, dx, dy], index) => {
    parts.push(
      `<path d="M${x} ${y} h${dx * 0.55} l90 90 h${dx * 0.4} v${dy}" fill="none" stroke="rgba(255,255,255,${
        0.3 - index * 0.03
      })" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
      `<circle cx="${x + dx * 0.55 + 90}" cy="${y + 90}" r="9" fill="rgba(255,255,255,0.55)"/>`,
      `<circle cx="${x}" cy="${y}" r="6" fill="rgba(255,255,255,0.4)"/>`,
    );
  });
  return parts.join("");
}

/** Production bars, echoing the hero dashboard. */
function bars() {
  const values = [26, 44, 62, 80, 96, 88, 70, 52, 36, 22];
  return values
    .map((value, index) => {
      const x = 130 + index * 98;
      const height = value * 6.2;
      return `<rect x="${x}" y="${760 - height}" width="60" height="${height}" rx="14" fill="rgba(255,255,255,${(
        0.18 +
        value / 400
      ).toFixed(2)})"/>`;
    })
    .join("");
}

/** Abstract skyline / warehouse elevation. */
function cityscape() {
  const blocks = [
    [90, 420, 170, 340],
    [280, 300, 150, 460],
    [450, 480, 200, 280],
    [670, 240, 160, 520],
    [850, 400, 130, 360],
    [1000, 330, 120, 430],
  ];
  const parts = blocks.map(([x, y, w, h], index) => {
    const windows = [];
    for (let row = 0; row < Math.floor(h / 70); row += 1) {
      for (let col = 0; col < Math.floor(w / 55); col += 1) {
        if ((row + col + index) % 3 === 0) continue;
        windows.push(
          `<rect x="${x + 18 + col * 55}" y="${y + 24 + row * 70}" width="26" height="30" rx="5" fill="rgba(255,255,255,0.32)"/>`,
        );
      }
    }
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="rgba(255,255,255,${(
      0.1 +
      index * 0.015
    ).toFixed(2)})" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>${windows.join("")}`;
  });
  return parts.join("");
}

/** Concentric distribution rings with nodes. */
function rings() {
  const parts = [];
  for (let index = 0; index < 5; index += 1) {
    parts.push(
      `<circle cx="600" cy="470" r="${110 + index * 90}" fill="none" stroke="rgba(255,255,255,${(
        0.26 -
        index * 0.04
      ).toFixed(2)})" stroke-width="2" stroke-dasharray="${index % 2 ? "14 12" : "0"}"/>`,
    );
  }
  const nodes = [
    [600, 180],
    [860, 380],
    [770, 700],
    [430, 700],
    [340, 380],
  ];
  nodes.forEach(([x, y]) => {
    parts.push(
      `<circle cx="${x}" cy="${y}" r="26" fill="rgba(255,255,255,0.9)"/>`,
      `<circle cx="${x}" cy="${y}" r="46" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>`,
      `<path d="M600 470 L${x} ${y}" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>`,
    );
  });
  parts.push(`<circle cx="600" cy="470" r="54" fill="rgba(255,255,255,0.95)"/>`);
  return parts.join("");
}

/** Big lightning bolt with radiating rays. */
function boltBurst() {
  const rays = [];
  for (let index = 0; index < 16; index += 1) {
    const angle = (index / 16) * Math.PI * 2;
    const x1 = 600 + Math.cos(angle) * 190;
    const y1 = 460 + Math.sin(angle) * 190;
    const x2 = 600 + Math.cos(angle) * (index % 2 ? 330 : 270);
    const y2 = 460 + Math.sin(angle) * (index % 2 ? 330 : 270);
    rays.push(
      `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(
        1,
      )}" stroke="rgba(255,255,255,0.3)" stroke-width="6" stroke-linecap="round"/>`,
    );
  }
  return `${rays.join("")}<path d="M640 210 L470 500 h130 l-60 260 L790 430 H650 l60 -220 Z" fill="rgba(255,255,255,0.92)"/>`;
}

/** Stacked battery modules. */
function stack() {
  const parts = [];
  for (let index = 0; index < 4; index += 1) {
    const y = 250 + index * 130;
    parts.push(
      `<rect x="360" y="${y}" width="480" height="104" rx="22" fill="rgba(255,255,255,${(
        0.16 +
        index * 0.06
      ).toFixed(2)})" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>`,
      `<rect x="400" y="${y + 38}" width="${120 + index * 90}" height="28" rx="14" fill="rgba(255,255,255,0.75)"/>`,
      `<circle cx="800" cy="${y + 52}" r="12" fill="rgba(255,255,255,0.8)"/>`,
    );
  }
  return parts.join("");
}

const motifs = { solarArray, circuitLines, bars, cityscape, rings, boltBurst, stack };

/* ----------------------------- renderer --------------------------------- */

function render({ palette, motif, id }) {
  const [c1, c2, c3] = palettes[palette];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">
  <defs>
    <linearGradient id="bg-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="55%" stop-color="${c2}"/>
      <stop offset="100%" stop-color="${c3}"/>
    </linearGradient>
    <radialGradient id="glow-${id}" cx="0.25" cy="0.2" r="0.75">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid-${id}" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0 H0 V60" fill="none" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1.5"/>
    </pattern>
    <filter id="soft-${id}" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="60"/>
    </filter>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg-${id})"/>
  <rect width="${W}" height="${H}" fill="url(#grid-${id})"/>
  <circle cx="180" cy="140" r="240" fill="#ffffff" fill-opacity="0.14" filter="url(#soft-${id})"/>
  <circle cx="1060" cy="800" r="220" fill="#ffffff" fill-opacity="0.1" filter="url(#soft-${id})"/>
  <g>${motifs[motif]()}</g>
  <rect width="${W}" height="${H}" fill="url(#glow-${id})"/>
</svg>
`;
}

const images = [
  // Services
  { file: "service-residential.svg", palette: "blue", motif: "circuitLines" },
  { file: "service-solar.svg", palette: "sky", motif: "solarArray" },
  { file: "service-battery.svg", palette: "deep", motif: "stack" },
  { file: "service-ev.svg", palette: "blue", motif: "boltBurst" },
  { file: "service-panel.svg", palette: "slate", motif: "bars" },
  { file: "service-generator.svg", palette: "red", motif: "boltBurst" },
  { file: "service-commercial.svg", palette: "deep", motif: "cityscape" },
  { file: "service-inspection.svg", palette: "slate", motif: "circuitLines" },

  // Projects
  { file: "project-net-zero.svg", palette: "sky", motif: "solarArray" },
  { file: "project-warehouse.svg", palette: "deep", motif: "cityscape" },
  { file: "project-office.svg", palette: "slate", motif: "cityscape" },
  { file: "project-microgrid.svg", palette: "blue", motif: "rings" },
  { file: "project-rewire.svg", palette: "red", motif: "circuitLines" },
  { file: "project-standby.svg", palette: "deep", motif: "boltBurst" },

  // General
  { file: "about-crew.svg", palette: "blue", motif: "rings" },
  { file: "og-default.svg", palette: "deep", motif: "solarArray" },
];

await mkdir(OUT, { recursive: true });

await Promise.all(
  images.map((image, index) =>
    writeFile(
      join(OUT, image.file),
      render({ palette: image.palette, motif: image.motif, id: `i${index}` }),
      "utf8",
    ),
  ),
);

console.log(`Generated ${images.length} images into public/images`);
