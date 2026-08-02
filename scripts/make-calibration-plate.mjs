/**
 * Render a calibration plate: a stand-in background that draws the billboard
 * quads from src/config/plate.ts as visible outlines.
 *
 * Load the site with this installed and every live HTML sign should land
 * exactly inside its outline. It is the cheapest way to prove the homography
 * is right without waiting on a photographic plate, and the same fixture
 * re-verifies the mapping whenever the quads are re-measured.
 *
 *   node scripts/make-calibration-plate.mjs
 */
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, "..", "public", "city", "environment", "calibration.svg");

// Mirrors the profiles in src/config/plate.ts.
const LEFT = { nearX: 3, farX: 33, nearTop: 0, nearBottom: 93, farTop: 27, farBottom: 67 };
const RIGHT = { nearX: 97, farX: 67, nearTop: 0, nearBottom: 93, farTop: 27, farBottom: 67 };
const lerp = (a, b, t) => a + (b - a) * t;

function buildQuad(w, xa, xb, t0, t1) {
  const edge = (f, t) => {
    const x = lerp(w.nearX, w.farX, f);
    const top = lerp(w.nearTop, w.farTop, f);
    const bottom = lerp(w.nearBottom, w.farBottom, f);
    return { x, y: lerp(top, bottom, t) };
  };
  const q = [edge(xa, t0), edge(xb, t0), edge(xb, t1), edge(xa, t1)];
  return q[0].x > q[1].x ? [q[1], q[0], q[3], q[2]] : q;
}

function flatQuad(cx, cy, w, h) {
  return [
    { x: cx - w / 2, y: cy - h / 2 },
    { x: cx + w / 2, y: cy - h / 2 },
    { x: cx + w / 2, y: cy + h / 2 },
    { x: cx - w / 2, y: cy + h / 2 },
  ];
}

const QUADS = {
  hero: flatQuad(50, 15, 30, 20),
  "left-1": buildQuad(LEFT, 0.02, 0.5, 0.04, 0.18),
  "left-2": buildQuad(LEFT, 0.04, 0.52, 0.24, 0.38),
  "left-3": buildQuad(LEFT, 0.06, 0.54, 0.44, 0.58),
  "left-4": buildQuad(LEFT, 0.08, 0.5, 0.64, 0.72),
  "right-1": buildQuad(RIGHT, 0.02, 0.5, 0.05, 0.19),
  "right-2": buildQuad(RIGHT, 0.04, 0.52, 0.25, 0.39),
  "right-3": buildQuad(RIGHT, 0.06, 0.54, 0.45, 0.59),
  "right-4": buildQuad(RIGHT, 0.08, 0.5, 0.65, 0.73),
};

const HOTSPOTS = [
  { id: "phone-booth", left: 2, top: 62, width: 9, height: 32 },
  { id: "mailbox", left: 13.5, top: 76, width: 7, height: 18 },
  { id: "newsstand", left: 81, top: 66, width: 16, height: 28 },
];

const polys = Object.entries(QUADS)
  .map(([id, q]) => {
    const points = q.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
    const cx = q.reduce((s, p) => s + p.x, 0) / 4;
    const cy = q.reduce((s, p) => s + p.y, 0) / 4;
    return `  <polygon points="${points}" fill="#0d1524" stroke="#39ff88" stroke-width="0.16" />
  <text x="${cx.toFixed(2)}" y="${cy.toFixed(2)}" fill="#39ff88" font-size="1.1" text-anchor="middle" font-family="monospace">${id}</text>`;
  })
  .join("\n");

const spots = HOTSPOTS.map(
  (h) =>
    `  <rect x="${h.left}" y="${h.top}" width="${h.width}" height="${h.height}" fill="#1a0f22" stroke="#ff2d9b" stroke-width="0.16" />
  <text x="${(h.left + h.width / 2).toFixed(2)}" y="${(h.top + h.height / 2).toFixed(2)}" fill="#ff2d9b" font-size="1" text-anchor="middle" font-family="monospace">${h.id}</text>`,
).join("\n");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none" width="1920" height="1080">
  <rect width="100" height="100" fill="#05070d" />
  <line x1="0" y1="55" x2="100" y2="55" stroke="#233047" stroke-width="0.12" />
  <line x1="50" y1="0" x2="50" y2="100" stroke="#233047" stroke-width="0.12" />
  <circle cx="50" cy="55" r="0.5" fill="#ffb228" />
${polys}
${spots}
</svg>
`;

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, svg);
console.log(`wrote ${out}`);
