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

/** Conditioned air sweeping out of a vent grille. */
function airflow() {
  const parts = [
    `<rect x="120" y="300" width="180" height="300" rx="28" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" stroke-width="3"/>`,
  ];
  for (let index = 0; index < 5; index += 1) {
    parts.push(
      `<rect x="150" y="${340 + index * 54}" width="120" height="18" rx="9" fill="rgba(255,255,255,0.6)"/>`,
    );
  }
  for (let index = 0; index < 6; index += 1) {
    const y = 250 + index * 80;
    const lift = 90 - index * 12;
    parts.push(
      `<path d="M320 ${y} C520 ${y - lift}, 700 ${y + lift}, 1080 ${
        y - lift / 2
      }" fill="none" stroke="rgba(255,255,255,${(0.42 - index * 0.05).toFixed(
        2,
      )})" stroke-width="${6 - index * 0.5}" stroke-linecap="round" stroke-dasharray="${
        index % 2 ? "22 18" : "0"
      }"/>`,
      `<circle cx="1080" cy="${y - lift / 2}" r="${9 - index}" fill="rgba(255,255,255,0.7)"/>`,
    );
  }
  return parts.join("");
}

/** Outdoor condenser fan throwing heat waves. */
function heatPump() {
  const parts = [
    `<rect x="180" y="330" width="440" height="360" rx="34" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.45)" stroke-width="3"/>`,
    `<circle cx="400" cy="510" r="140" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="4"/>`,
  ];
  for (let index = 0; index < 5; index += 1) {
    const angle = (index / 5) * Math.PI * 2;
    parts.push(
      `<path d="M400 510 Q${(400 + Math.cos(angle + 0.6) * 90).toFixed(1)} ${(
        510 +
        Math.sin(angle + 0.6) * 90
      ).toFixed(1)} ${(400 + Math.cos(angle) * 120).toFixed(1)} ${(
        510 +
        Math.sin(angle) * 120
      ).toFixed(1)}" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="18" stroke-linecap="round"/>`,
    );
  }
  parts.push(`<circle cx="400" cy="510" r="34" fill="rgba(255,255,255,0.9)"/>`);
  for (let index = 0; index < 4; index += 1) {
    parts.push(
      `<path d="M${700 + index * 110} 320 q40 70 0 140 q-40 70 0 140 q40 70 0 140" fill="none" stroke="rgba(255,255,255,${(
        0.45 -
        index * 0.09
      ).toFixed(2)})" stroke-width="7" stroke-linecap="round"/>`,
    );
  }
  return parts.join("");
}

/** Induction coil zones on a glass hob. */
function cooktop() {
  const parts = [
    `<rect x="200" y="230" width="800" height="440" rx="46" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)" stroke-width="3"/>`,
  ];
  const zones = [
    [420, 380, 120],
    [780, 380, 96],
    [420, 545, 96],
    [780, 545, 120],
  ];
  zones.forEach(([cx, cy, radius], index) => {
    for (let ring = 0; ring < 3; ring += 1) {
      parts.push(
        `<circle cx="${cx}" cy="${cy}" r="${radius - ring * 26}" fill="none" stroke="rgba(255,255,255,${(
          0.62 -
          ring * 0.14
        ).toFixed(2)})" stroke-width="5" stroke-dasharray="${index % 2 ? "18 14" : "0"}"/>`,
      );
    }
    parts.push(`<circle cx="${cx}" cy="${cy}" r="14" fill="rgba(255,255,255,0.85)"/>`);
  });
  parts.push(
    `<rect x="300" y="700" width="600" height="18" rx="9" fill="rgba(255,255,255,0.25)"/>`,
    `<circle cx="720" cy="709" r="26" fill="rgba(255,255,255,0.9)"/>`,
  );
  return parts.join("");
}

/** Test tags hanging from a rail, each ticked off. */
function tags() {
  const parts = [
    `<path d="M120 210 H1080" stroke="rgba(255,255,255,0.35)" stroke-width="4" stroke-linecap="round"/>`,
  ];
  [240, 470, 700, 930].forEach((x, index) => {
    const top = 210 + 90 + (index % 2) * 70;
    parts.push(
      `<path d="M${x} 210 V${top}" stroke="rgba(255,255,255,0.4)" stroke-width="4"/>`,
      `<rect x="${x - 90}" y="${top}" width="180" height="282" rx="26" fill="rgba(255,255,255,${(
        0.18 +
        index * 0.06
      ).toFixed(2)})" stroke="rgba(255,255,255,0.5)" stroke-width="3"/>`,
      `<circle cx="${x}" cy="${top + 42}" r="13" fill="rgba(255,255,255,0.85)"/>`,
      `<path d="M${x - 42} ${top + 168} l32 36 l66 -78" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
    );
  });
  return parts.join("");
}

/** Meter enclosure with dial, main switch bank and breaker rows. */
function meterBox() {
  const parts = [
    `<rect x="250" y="180" width="700" height="560" rx="38" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.45)" stroke-width="4"/>`,
    `<rect x="300" y="230" width="600" height="130" rx="20" fill="rgba(255,255,255,0.18)"/>`,
    `<circle cx="380" cy="295" r="44" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="6"/>`,
    `<path d="M380 295 L410 262" stroke="rgba(255,255,255,0.9)" stroke-width="8" stroke-linecap="round"/>`,
  ];
  for (let index = 0; index < 5; index += 1) {
    parts.push(
      `<rect x="${470 + index * 78}" y="266" width="52" height="58" rx="10" fill="rgba(255,255,255,${(
        0.35 +
        index * 0.08
      ).toFixed(2)})"/>`,
    );
  }
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 6; col += 1) {
      const x = 320 + col * 96;
      const y = 420 + row * 150;
      const toggle = (row + col) % 2 ? 22 : 58;
      parts.push(
        `<rect x="${x}" y="${y}" width="64" height="110" rx="14" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>`,
        `<rect x="${x + 14}" y="${y + toggle}" width="36" height="30" rx="8" fill="rgba(255,255,255,0.85)"/>`,
      );
    }
  }
  return parts.join("");
}

/** DC steps converted into a clean AC sine — the inverter story. */
function waveform() {
  const parts = [
    `<path d="M90 470 h110 v-100 h110 v100 h110" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
    `<rect x="430" y="330" width="340" height="300" rx="34" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" stroke-width="3"/>`,
    `<path d="M470 480 q30 -70 60 0 q30 70 60 0 q30 -70 60 0 q30 70 60 0" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="6" stroke-linecap="round"/>`,
  ];
  for (let index = 0; index < 3; index += 1) {
    parts.push(
      `<circle cx="${480 + index * 42}" cy="580" r="12" fill="rgba(255,255,255,${(
        0.9 -
        index * 0.25
      ).toFixed(2)})"/>`,
    );
  }
  let sine = "M790 480";
  for (let index = 0; index < 4; index += 1) {
    sine += " q20 -110 40 0 q20 110 40 0";
  }
  parts.push(
    `<path d="${sine}" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="8" stroke-linecap="round"/>`,
  );
  return parts.join("");
}

/** Extraction hose pulling debris out of a ceiling cavity. */
function extraction() {
  const parts = [
    `<path d="M80 250 H1120" stroke="rgba(255,255,255,0.4)" stroke-width="6" stroke-linecap="round"/>`,
  ];
  for (let index = 0; index < 8; index += 1) {
    parts.push(
      `<rect x="${110 + index * 130}" y="176" width="70" height="70" rx="10" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>`,
    );
  }
  for (let index = 0; index < 18; index += 1) {
    parts.push(
      `<circle cx="${160 + ((index * 61) % 900)}" cy="${
        300 + ((index * 37) % 230)
      }" r="${3 + (index % 4)}" fill="rgba(255,255,255,${(
        0.25 +
        (index % 5) * 0.1
      ).toFixed(2)})"/>`,
    );
  }
  for (let index = 0; index < 14; index += 1) {
    parts.push(
      `<circle cx="${(300 + index * 52).toFixed(1)}" cy="${(
        620 -
        Math.sin(index / 2.4) * 130
      ).toFixed(1)}" r="${(34 - index * 0.6).toFixed(1)}" fill="none" stroke="rgba(255,255,255,${(
        0.5 -
        index * 0.02
      ).toFixed(2)})" stroke-width="7"/>`,
    );
  }
  parts.push(`<path d="M300 620 l-130 -64 v128 Z" fill="rgba(255,255,255,0.85)"/>`);
  return parts.join("");
}

/** Quilted insulation batts laid between ceiling joists. */
function insulation() {
  const parts = [];
  for (let row = 0; row < 4; row += 1) {
    const y = 246 + row * 130;
    parts.push(
      `<rect x="120" y="${y}" width="960" height="104" rx="18" fill="rgba(255,255,255,${(
        0.3 -
        row * 0.045
      ).toFixed(2)})"/>`,
    );
    for (let index = 0; index < 12; index += 1) {
      parts.push(
        `<path d="M${160 + index * 80} ${y + 14} q26 38 0 76" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="4" stroke-linecap="round"/>`,
      );
    }
  }
  for (let index = 0; index < 5; index += 1) {
    parts.push(
      `<rect x="120" y="${220 + index * 130}" width="960" height="26" rx="13" fill="rgba(255,255,255,0.32)"/>`,
    );
  }
  return parts.join("");
}

const motifs = {
  solarArray,
  circuitLines,
  bars,
  cityscape,
  rings,
  boltBurst,
  stack,
  airflow,
  heatPump,
  cooktop,
  tags,
  meterBox,
  waveform,
  extraction,
  insulation,
};

/* --------------------------- hero artwork -------------------------------- */

const HERO_W = 1920;
const HERO_H = 1080;

/* ------------------------------- crew ------------------------------------ */

/**
 * The banner scenes are shot into the light, so the crew reads as silhouettes:
 * near-black, no facial detail, all of the character carried by the pose. That
 * is also what keeps them cheap — a worker is a dozen round-capped strokes.
 */
const CREW_INK = "rgba(0,9,26,0.94)";

/**
 * Poses are authored in a normalised space — x across the body, y running from
 * 0 at the feet to -1 at the top of the head — so one pose can be dropped into
 * any scene at any size. Every figure faces right; `flip` mirrors it.
 */
const poses = {
  /** Both arms out at chest height, taking one edge of a panel. */
  carry: {
    hips: -0.46,
    neck: [0.02, -0.8],
    head: [0.035, -0.885],
    legs: ["M0 -0.46 L-0.055 -0.235 L-0.08 0", "M0 -0.46 L0.075 -0.24 L0.10 0"],
    arms: ["M0.02 -0.77 L0.14 -0.74 L0.28 -0.78", "M0.02 -0.77 L0.16 -0.70 L0.30 -0.75"],
  },
  /** One arm up into the work, the other hanging. */
  reach: {
    hips: -0.46,
    neck: [0.02, -0.8],
    head: [0.045, -0.885],
    legs: ["M0 -0.46 L-0.06 -0.23 L-0.09 0", "M0 -0.46 L0.08 -0.24 L0.10 0"],
    arms: ["M0.02 -0.77 L0.16 -0.86 L0.23 -1.0", "M0.02 -0.77 L0.11 -0.63 L0.06 -0.48"],
  },
  /** One arm extended forward, the other resting on the hip. */
  plug: {
    hips: -0.46,
    neck: [0.03, -0.8],
    head: [0.055, -0.885],
    legs: ["M0 -0.46 L-0.05 -0.23 L-0.09 0", "M0 -0.46 L0.09 -0.24 L0.12 0"],
    arms: ["M0.03 -0.77 L0.18 -0.73 L0.33 -0.70", "M0.03 -0.77 L0.13 -0.64 L0.04 -0.55"],
  },
  /** Down on one knee, both hands in the work. */
  kneel: {
    hips: -0.36,
    neck: [0.05, -0.7],
    head: [0.08, -0.785],
    legs: ["M0 -0.36 L-0.13 -0.05 L-0.31 -0.02", "M0 -0.36 L0.19 -0.33 L0.21 -0.02"],
    arms: ["M0.05 -0.67 L0.19 -0.57 L0.32 -0.51", "M0.05 -0.67 L0.15 -0.53 L0.26 -0.46"],
  },
};

/** `x`/`y` place the figure by its feet; `height` is head-to-heel. */
function figure({ x, y, height, pose, flip = false }) {
  const shape = poses[pose];
  const [hx, hy] = shape.head;
  const [nx, ny] = shape.neck;

  return `<g transform="translate(${x} ${y}) scale(${flip ? -height : height} ${height})" stroke="${CREW_INK}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M0 ${shape.hips} L${nx} ${ny}" stroke-width="0.115"/>
    ${shape.legs.map((d) => `<path d="${d}" stroke-width="0.082"/>`).join("")}
    ${shape.arms.map((d) => `<path d="${d}" stroke-width="0.066"/>`).join("")}
    <circle cx="${hx}" cy="${hy}" r="0.072" fill="${CREW_INK}" stroke="none"/>
    <path d="M${hx - 0.086} ${hy - 0.022} q0.086 -0.135 0.172 0 z" fill="${CREW_INK}" stroke="none"/>
    <path d="M${hx - 0.072} ${hy - 0.028} h0.196" stroke-width="0.026"/>
  </g>`;
}

/**
 * Wide cinematic banner for the homepage carousel.
 *
 * Every slide shares the same sky, ridge line and grid, so the four scenes read
 * as one place photographed four ways rather than four unrelated pictures; only
 * the light position and the foreground subject change. The left third stays
 * quiet in all of them — that is where the headline sits, and the carousel
 * renders these with `object-right`, so the subject survives a narrow viewport.
 *
 * `behind` is painted under the light source, `front` over the ridges.
 */
function renderHero({ sky, light, behind = "", front }) {
  const [dusk, deep, mid, top] = sky;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${HERO_W} ${HERO_H}" width="${HERO_W}" height="${HERO_H}" role="img">
  <defs>
    <linearGradient id="hero-sky" x1="0" y1="1" x2="0.85" y2="0">
      <stop offset="0%" stop-color="${dusk}"/>
      <stop offset="42%" stop-color="${deep}"/>
      <stop offset="72%" stop-color="${mid}"/>
      <stop offset="100%" stop-color="${top}"/>
    </linearGradient>
    <radialGradient id="hero-sun" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
      <stop offset="45%" stop-color="#dbe7ff" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#5c8efc" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hero-ridge-a" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b2a6f"/>
      <stop offset="100%" stop-color="#001740"/>
    </linearGradient>
    <linearGradient id="hero-ridge-b" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#001740"/>
      <stop offset="100%" stop-color="#00102e"/>
    </linearGradient>
    <pattern id="hero-grid" width="80" height="80" patternUnits="userSpaceOnUse">
      <path d="M80 0 H0 V80" fill="none" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1.5"/>
    </pattern>
  </defs>

  <rect width="${HERO_W}" height="${HERO_H}" fill="url(#hero-sky)"/>
  <rect width="${HERO_W}" height="${HERO_H}" fill="url(#hero-grid)"/>

  ${behind}
  <circle cx="${light.x}" cy="${light.y}" r="${light.r}" fill="url(#hero-sun)"/>
  <circle cx="${light.x}" cy="${light.y}" r="${light.core}" fill="#ffffff" fill-opacity="${light.coreOpacity}"/>

  <!-- Ridges -->
  <path d="M0 690 C 320 596, 560 700, 880 654 C 1220 604, 1520 690, 1920 620 L1920 1080 L0 1080 Z" fill="url(#hero-ridge-a)" fill-opacity="0.85"/>
  <path d="M0 812 C 380 742, 700 830, 1040 786 C 1400 738, 1640 812, 1920 764 L1920 1080 L0 1080 Z" fill="url(#hero-ridge-b)"/>

  ${front}
</svg>
`;
}

/** Slide 1 — low sun over the ridges, tilted array running off the right edge. */
function heroSolarScene() {
  // skewY on the group keeps every panel on the same plane, so the rows read as
  // one surface rather than a scatter of shapes.
  const panels = [];
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 9; col += 1) {
      const x = col * 152;
      const y = row * 76;
      const opacity = (0.44 - row * 0.06).toFixed(2);
      panels.push(
        `<rect x="${x}" y="${y}" width="138" height="62" rx="6" fill="rgba(255,255,255,${opacity})" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>`,
        `<path d="M${x + 46} ${y} v62 M${x + 92} ${y} v62" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>`,
        `<path d="M${x} ${y + 2} h138" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>`,
      );
    }
  }

  const rays = [];
  for (let index = 0; index < 9; index += 1) {
    const angle = -1.15 + index * 0.16;
    const x = 1430 + Math.cos(angle) * 1500;
    const y = 300 + Math.sin(angle) * 1500;
    rays.push(
      `<path d="M1430 300 L${x.toFixed(0)} ${y.toFixed(0)}" stroke="rgba(255,255,255,0.05)" stroke-width="${
        40 + index * 6
      }" stroke-linecap="round"/>`,
    );
  }

  // Two of the crew setting a module, stood on the array plane and lit from
  // behind by the sun. The module they are carrying spans their leading hands.
  const crew = `${figure({ x: 1360, y: 649, height: 165, pose: "carry" })}
  ${figure({ x: 1610, y: 614, height: 165, pose: "carry", flip: true })}
  <path d="M1393 530 L1577 488 L1583 513 L1399 555 Z" fill="${CREW_INK}"/>`;

  return {
    sky: ["#00102e", "#001740", "#162c95", "#3566f4"],
    light: { x: 1430, y: 300, r: 520, core: 118, coreOpacity: 0.85 },
    behind: `<g>${rays.join("")}</g>`,
    front: `<g transform="translate(742 706) skewY(-8)">${panels.join("")}</g>${crew}`,
  };
}

/** Slide 2 — a stack of battery cabinets charging off a feed from the left. */
function heroStorageScene() {
  const modules = [];
  for (let index = 0; index < 3; index += 1) {
    const y = index * 172;
    modules.push(
      `<rect x="0" y="${y}" width="660" height="146" rx="30" fill="rgba(255,255,255,${(
        0.3 -
        index * 0.07
      ).toFixed(2)})" stroke="rgba(255,255,255,0.34)" stroke-width="2"/>`,
      `<path d="M40 ${y + 40} h580" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>`,
      `<rect x="40" y="${y + 62}" width="${250 + index * 150}" height="38" rx="19" fill="rgba(255,255,255,${(
        0.8 -
        index * 0.18
      ).toFixed(2)})"/>`,
      `<circle cx="600" cy="${y + 81}" r="13" fill="rgba(255,255,255,0.85)"/>`,
    );
  }

  // Current arriving from the left, stepping up into the bottom cabinet.
  const feed = `<path d="M700 980 H960 l80 -80 H1200" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="26 18"/>
  <circle cx="700" cy="980" r="9" fill="rgba(255,255,255,0.5)"/>
  <circle cx="1040" cy="900" r="11" fill="rgba(255,255,255,0.6)"/>`;

  // Two techs working the stack from either end. They are sized so their heads
  // and shoulders sit against the glow rather than the dark ridge below it.
  const crew = `${figure({ x: 1320, y: 907, height: 280, pose: "reach" })}
  ${figure({ x: 1730, y: 861, height: 265, pose: "plug", flip: true })}`;

  return {
    sky: ["#00102e", "#001740", "#0b2a6f", "#1f45e5"],
    light: { x: 1560, y: 250, r: 470, core: 86, coreOpacity: 0.55 },
    front: `${feed}<g transform="translate(1020 452) skewY(-8)">${modules.join("")}</g>${crew}`,
  };
}

/** Slide 3 — charging pedestal with a slack cable and pulse rings. */
function heroEvScene() {
  const rings = [];
  for (let index = 0; index < 4; index += 1) {
    rings.push(
      `<circle cx="1330" cy="640" r="${180 + index * 132}" fill="none" stroke="rgba(255,255,255,${(
        0.22 -
        index * 0.045
      ).toFixed(2)})" stroke-width="3" stroke-dasharray="${index % 2 ? "20 22" : "0"}"/>`,
    );
  }

  // Bolt is authored on the 1200×900 canvas, then scaled onto the screen.
  const bolt = `<g transform="translate(1299 494) scale(0.22) translate(-470 -210)"><path d="M640 210 L470 500 h130 l-60 260 L790 430 H650 l60 -220 Z" fill="rgba(255,255,255,0.92)"/></g>`;

  const pedestal = `<rect x="1200" y="430" width="268" height="470" rx="52" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.42)" stroke-width="3"/>
  <rect x="1240" y="478" width="188" height="150" rx="26" fill="rgba(255,255,255,0.24)"/>
  ${bolt}
  <rect x="1244" y="672" width="180" height="14" rx="7" fill="rgba(255,255,255,0.4)"/>
  <rect x="1244" y="706" width="118" height="14" rx="7" fill="rgba(255,255,255,0.26)"/>`;

  const cable = `<path d="M1204 782 C 1080 884, 1006 700, 900 832 C 842 902, 806 962, 812 1012" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="16" stroke-linecap="round"/>
  <circle cx="812" cy="1016" r="26" fill="rgba(255,255,255,0.85)"/>`;

  // Installer commissioning the unit, apprentice down at the conduit entry.
  const crew = `${figure({ x: 1569, y: 880, height: 280, pose: "plug", flip: true })}
  ${figure({ x: 1330, y: 916, height: 270, pose: "kneel", flip: true })}`;

  return {
    sky: ["#00102e", "#001740", "#1834c4", "#5c8efc"],
    light: { x: 1330, y: 300, r: 520, core: 96, coreOpacity: 0.7 },
    front: `<g>${rings.join("")}</g>${cable}${pedestal}${crew}`,
  };
}

/** Slide 4 — switchboard fed by circuit traces running in from the left. */
function heroPanelScene() {
  const board = [
    `<rect x="1150" y="300" width="620" height="600" rx="46" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.42)" stroke-width="4"/>`,
    `<rect x="1194" y="344" width="532" height="112" rx="22" fill="rgba(255,255,255,0.18)"/>`,
    `<circle cx="1262" cy="400" r="36" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="6"/>`,
    `<path d="M1262 400 L1288 374" stroke="rgba(255,255,255,0.9)" stroke-width="7" stroke-linecap="round"/>`,
  ];
  for (let index = 0; index < 4; index += 1) {
    board.push(
      `<rect x="${1338 + index * 84}" y="372" width="56" height="60" rx="12" fill="rgba(255,255,255,${(
        0.32 +
        index * 0.1
      ).toFixed(2)})"/>`,
    );
  }
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      const x = 1200 + col * 106;
      const y = 500 + row * 132;
      const toggle = (row + col) % 2 ? 22 : 62;
      board.push(
        `<rect x="${x}" y="${y}" width="70" height="112" rx="16" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.38)" stroke-width="2"/>`,
        `<rect x="${x + 16}" y="${y + toggle}" width="38" height="30" rx="9" fill="rgba(255,255,255,0.85)"/>`,
      );
    }
  }

  // Feeds arriving from the left. The runs are staggered so the 45° elbows land
  // at three different heights on the board instead of stacking up.
  const traces = [];
  [
    [760, 420, 180, -90],
    [700, 600, 240, 90],
    [820, 900, 140, -90],
  ].forEach(([x, y, run, step], index) => {
    traces.push(
      `<path d="M${x} ${y} h${run} l90 ${step} H1150" fill="none" stroke="rgba(255,255,255,${(
        0.3 -
        index * 0.06
      ).toFixed(2)})" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
      `<circle cx="${x}" cy="${y}" r="8" fill="rgba(255,255,255,0.45)"/>`,
      `<circle cx="${x + run + 90}" cy="${y + step}" r="11" fill="rgba(255,255,255,0.55)"/>`,
    );
  });

  // Two electricians working the board from either side.
  const crew = `${figure({ x: 1284, y: 946, height: 285, pose: "reach" })}
  ${figure({ x: 1740, y: 940, height: 270, pose: "plug", flip: true })}`;

  return {
    sky: ["#00102e", "#001740", "#162c95", "#1f45e5"],
    light: { x: 1600, y: 220, r: 430, core: 72, coreOpacity: 0.5 },
    front: `${traces.join("")}${board.join("")}${crew}`,
  };
}

const heroScenes = {
  "hero-solar.svg": heroSolarScene,
  "hero-storage.svg": heroStorageScene,
  "hero-ev.svg": heroEvScene,
  "hero-panel.svg": heroPanelScene,
};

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
  { file: "service-solar.svg", palette: "sky", motif: "solarArray" },
  { file: "service-battery.svg", palette: "deep", motif: "stack" },
  { file: "service-air-conditioning.svg", palette: "sky", motif: "airflow" },
  { file: "service-ev.svg", palette: "blue", motif: "boltBurst" },
  { file: "service-residential.svg", palette: "blue", motif: "circuitLines" },
  { file: "service-heat-pump.svg", palette: "deep", motif: "heatPump" },
  { file: "service-induction.svg", palette: "slate", motif: "cooktop" },
  { file: "service-test-and-tag.svg", palette: "slate", motif: "tags" },
  { file: "service-meter-box.svg", palette: "deep", motif: "meterBox" },

  // Product categories
  { file: "product-solar-panels.svg", palette: "blue", motif: "solarArray" },
  { file: "product-inverters.svg", palette: "deep", motif: "waveform" },
  { file: "product-ev-chargers.svg", palette: "sky", motif: "boltBurst" },
  { file: "product-battery-storage.svg", palette: "slate", motif: "stack" },
  { file: "product-heat-pump.svg", palette: "sky", motif: "heatPump" },
  { file: "product-ceiling-vacuum.svg", palette: "slate", motif: "extraction" },
  { file: "product-ceiling-insulation.svg", palette: "deep", motif: "insulation" },

  // Second and third frames for each category gallery. These are stand-ins:
  // drop real job photography in at the same paths and nothing else changes.
  { file: "product-solar-panels-2.svg", palette: "sky", motif: "rings" },
  { file: "product-solar-panels-3.svg", palette: "deep", motif: "bars" },
  { file: "product-inverters-2.svg", palette: "blue", motif: "circuitLines" },
  { file: "product-inverters-3.svg", palette: "slate", motif: "bars" },
  { file: "product-ev-chargers-2.svg", palette: "deep", motif: "circuitLines" },
  { file: "product-ev-chargers-3.svg", palette: "blue", motif: "rings" },
  { file: "product-battery-storage-2.svg", palette: "deep", motif: "bars" },
  { file: "product-battery-storage-3.svg", palette: "blue", motif: "rings" },
  { file: "product-heat-pump-2.svg", palette: "deep", motif: "airflow" },
  { file: "product-heat-pump-3.svg", palette: "slate", motif: "rings" },
  { file: "product-ceiling-vacuum-2.svg", palette: "deep", motif: "insulation" },
  { file: "product-ceiling-vacuum-3.svg", palette: "slate", motif: "cityscape" },
  { file: "product-ceiling-insulation-2.svg", palette: "blue", motif: "cityscape" },
  { file: "product-ceiling-insulation-3.svg", palette: "slate", motif: "insulation" },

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

await Promise.all([
  ...images.map((image, index) =>
    writeFile(
      join(OUT, image.file),
      render({ palette: image.palette, motif: image.motif, id: `i${index}` }),
      "utf8",
    ),
  ),
  // The hero slides are their own wide compositions rather than motifs on the
  // square canvas, so they are rendered separately.
  ...Object.entries(heroScenes).map(([file, scene]) =>
    writeFile(join(OUT, file), renderHero(scene()), "utf8"),
  ),
]);

console.log(
  `Generated ${images.length + Object.keys(heroScenes).length} images into public/images`,
);
