/*
 * The scroll-driven cube scene: 26 pieces that start scattered across the viewport and fly in,
 * in waves, until they form the cube in its section. Pure math and rasterization, no DOM, so the
 * frame cost can be measured outside the browser.
 *
 * Space: x to the right, y down, z towards the viewer (CSS axes). One unit is one piece.
 */

import { BODY, GLYPH, PIECES, SIDES, apply, mul, rotation, type Mat, type Move, type Vec } from "./ascii-cube";

/** Characters the scene can draw, dimmest first. Pieces materialize along this ramp. */
export const GLYPHS = [" ", ".", ":", "-", "=", "+", "*", "%", "#", "@"];
const DUST = [GLYPHS.indexOf("."), GLYPHS.indexOf(":"), GLYPHS.indexOf("-")];
const BODY_GLYPH = GLYPHS.indexOf(BODY);
const FACE_GLYPH = Object.fromEntries(Object.entries(GLYPH).map(([f, g]) => [f, GLYPHS.indexOf(g)]));

/** Brightness levels; the canvas draws each level in its own shade. */
export const LEVELS = 6;

// Seeded random numbers, so the scatter is the same on every visit and every resize.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Flight = {
  /** Start position, as a fraction of the half-viewport (x, y) and in units (z). */
  start: Vec;
  /** Swirl around the vertical axis on the way in, in radians. */
  swirl: number;
  /** Tumble axis and total angle. */
  axis: Vec;
  spin: number;
  /** When this piece starts and how long its flight lasts, in scroll progress. */
  delay: number;
  duration: number;
  /** Phase for the gentle bobbing while it waits. */
  phase: number;
};

/** One flight per piece: centres land first, then edges, then corners. */
export function planFlights(seed = 7): Flight[] {
  const rand = mulberry32(seed);
  return PIECES.map((home) => {
    const shell = Math.abs(home[0]) + Math.abs(home[1]) + Math.abs(home[2]); // 1 centre, 2 edge, 3 corner
    const a = rand() * Math.PI * 2;
    const r = 0.45 + rand() * 0.5;
    const axis: Vec = [rand() - 0.5, rand() - 0.5, rand() - 0.5];
    const len = Math.hypot(...axis) || 1;
    return {
      start: [Math.cos(a) * r, Math.sin(a) * r * 0.9, -5 + rand() * 7],
      swirl: (rand() < 0.5 ? -1 : 1) * (Math.PI * (0.6 + rand() * 0.9)),
      axis: [axis[0] / len, axis[1] / len, axis[2] / len],
      spin: Math.PI * (2 + rand() * 3),
      delay: (shell - 1) * 0.16 + rand() * 0.14,
      duration: 0.42 + rand() * 0.12,
      phase: rand() * Math.PI * 2,
    };
  });
}

function axisAngle(axis: Vec, angle: number): Mat {
  const [x, y, z] = axis;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;
  return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c];
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** A character grid with a depth buffer, reused between frames. */
export class Grid {
  cols = 0;
  rows = 0;
  glyph = new Uint8Array(0);
  level = new Uint8Array(0);
  depth = new Float32Array(0);
  // Bounds of what was drawn, so the canvas only walks those cells.
  minX = 0;
  maxX = -1;
  minY = 0;
  maxY = -1;

  resize(cols: number, rows: number) {
    this.cols = cols;
    this.rows = rows;
    this.glyph = new Uint8Array(cols * rows);
    this.level = new Uint8Array(cols * rows);
    this.depth = new Float32Array(cols * rows);
  }

  clear() {
    // Only the last frame's bounds hold anything.
    for (let y = Math.max(0, this.minY); y <= Math.min(this.rows - 1, this.maxY); y++) {
      const row = y * this.cols;
      this.glyph.fill(0, row + Math.max(0, this.minX), row + Math.min(this.cols, this.maxX + 1));
    }
    this.depth.fill(-Infinity);
    this.minX = this.cols;
    this.minY = this.rows;
    this.maxX = -1;
    this.maxY = -1;
  }
}

export type SceneInput = {
  /** Scroll progress: 0 at the top of the page, 1 once the cube's section is centred. */
  progress: number;
  /** Seconds, for the idle drift. */
  time: number;
  /** Cube state: one rotation matrix per piece, and the layer turning right now. */
  mats: Mat[];
  turning: { move: Move; angle: number } | null;
  /** Extra view rotation from dragging or the idle spin, in radians. */
  view: { x: number; y: number };
  /** Where the assembled cube sits on screen, in cells, and how many cells one unit spans. */
  centre: { x: number; y: number };
  unit: { x: number; y: number };
  /** Half the viewport, in cells, for spreading the scattered pieces. */
  half: { x: number; y: number };
};

const DIST = 10;
const LIGHT: Vec = (() => {
  const l: Vec = [-0.45, -0.7, 0.55];
  const n = Math.hypot(...l);
  return [l[0] / n, l[1] / n, l[2] / n];
})();

/** Draws one frame of the scene into the grid. */
export function drawScene(grid: Grid, flights: Flight[], s: SceneInput) {
  grid.clear();
  const p = s.progress;
  const lock = smoothstep(0.78, 1, p); // last stretch: the cube settles into its section
  const turnMat = s.turning ? rotation(s.turning.move.axis, s.turning.angle) : null;

  // The whole group turns with the scroll and drifts a little with time while it is apart.
  const drift = (1 - lock) * Math.sin(s.time * 0.35) * 0.25;
  const yaw = -0.62 + (1 - lock) * (p * Math.PI * 3 + drift) + s.view.y;
  const pitch = -0.25 - 0.35 * lock + s.view.x;
  const view = mul(rotation(0, pitch), rotation(1, yaw));
  const zoom = 1 + (1 - lock) * 0.25;

  const project = (q: Vec): Vec => {
    const k = DIST / (DIST - Math.min(q[2], DIST - 3));
    return [s.centre.x + q[0] * s.unit.x * zoom * k, s.centre.y + q[1] * s.unit.y * zoom * k, q[2]];
  };

  const tri = (a: Vec, b: Vec, c: Vec, glyph: number, level: number) => {
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    if (area > -1e-6 && area < 1e-6) return;
    const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0])));
    const x1 = Math.min(grid.cols - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
    const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])));
    const y1 = Math.min(grid.rows - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
    if (x0 > x1 || y0 > y1) return;
    for (let y = y0; y <= y1; y++) {
      const py = y + 0.5;
      for (let x = x0; x <= x1; x++) {
        const px = x + 0.5;
        const w0 = ((b[0] - px) * (c[1] - py) - (b[1] - py) * (c[0] - px)) / area;
        if (w0 < 0) continue;
        const w1 = ((c[0] - px) * (a[1] - py) - (c[1] - py) * (a[0] - px)) / area;
        const w2 = 1 - w0 - w1;
        if (w1 < 0 || w2 < 0) continue;
        const z = w0 * a[2] + w1 * b[2] + w2 * c[2];
        const i = y * grid.cols + x;
        if (z > grid.depth[i]) {
          grid.depth[i] = z;
          grid.glyph[i] = glyph;
          grid.level[i] = level;
          if (x < grid.minX) grid.minX = x;
          if (x > grid.maxX) grid.maxX = x;
          if (y < grid.minY) grid.minY = y;
          if (y > grid.maxY) grid.maxY = y;
        }
      }
    }
  };

  PIECES.forEach((home, i) => {
    const f = flights[i];
    let m = s.mats[i];
    if (s.turning && turnMat && Math.round(apply(m, home)[s.turning.move.axis]) === s.turning.move.layer) m = mul(turnMat, m);

    const t = clamp01((p - f.delay) / f.duration);
    const e = easeInOut(t);
    const arrived = easeOut(t);

    // Position in view space: from its scatter point on screen to its place in the turning cube,
    // on a spiral whose radius shrinks as it turns (flattened in depth so nothing hits the camera).
    const target = apply(view, apply(m, home));
    const bob = (1 - arrived) * 0.35;
    const from: Vec = [
      (f.start[0] * s.half.x) / (s.unit.x * zoom),
      (f.start[1] * s.half.y) / (s.unit.y * zoom) + Math.sin(s.time * 0.8 + f.phase) * bob,
      f.start[2],
    ];
    const lerp: Vec = [from[0] + (target[0] - from[0]) * e, from[1] + (target[1] - from[1]) * e, from[2] + (target[2] - from[2]) * e];
    const swirled = apply(rotation(1, f.swirl * (1 - e)), lerp);
    const centre: Vec = [swirled[0], swirled[1], lerp[2] + (swirled[2] - lerp[2]) * 0.35];
    const orient = mul(view, mul(axisAngle(f.axis, f.spin * (1 - arrived)), m));

    // Characters materialize as the piece arrives: dust first, then the face's own character.
    const dust = arrived < 0.92;
    const dustGlyph = DUST[Math.min(DUST.length - 1, Math.floor(arrived * DUST.length * 1.05))];

    for (const side of SIDES) {
      const outward = side.n[0] * home[0] + side.n[1] * home[1] + side.n[2] * home[2] > 0;
      const normal = apply(orient, side.n);
      const mid = apply(orient, [side.n[0] * 0.5, side.n[1] * 0.5, side.n[2] * 0.5]);
      const cx = centre[0] + mid[0];
      const cy = centre[1] + mid[1];
      const cz = centre[2] + mid[2];
      if (normal[0] * -cx + normal[1] * -cy + normal[2] * (DIST - cz) <= 0) continue; // faces away

      const light = Math.max(0, normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2]);
      const near = Math.max(0, Math.min(1, (cz + 3) / 6));
      const level = Math.min(LEVELS - 1, Math.floor((0.25 + 0.5 * light + 0.25 * near) * LEVELS));

      const square = (r: number, lift: number) => {
        const out: Vec[] = [];
        for (const [su, sv] of [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ]) {
          const local: Vec = [
            side.n[0] * lift + (side.u[0] * su + side.v[0] * sv) * r,
            side.n[1] * lift + (side.u[1] * su + side.v[1] * sv) * r,
            side.n[2] * lift + (side.u[2] * su + side.v[2] * sv) * r,
          ];
          const w = apply(orient, local);
          out.push(project([centre[0] + w[0], centre[1] + w[1], centre[2] + w[2]]));
        }
        return out;
      };

      const body = square(0.5, 0.5);
      const bodyLevel = Math.max(0, level - 2);
      tri(body[0], body[1], body[2], BODY_GLYPH, bodyLevel);
      tri(body[0], body[2], body[3], BODY_GLYPH, bodyLevel);
      if (outward) {
        const st = square(0.43, 0.53);
        const g = dust ? dustGlyph : FACE_GLYPH[side.face];
        tri(st[0], st[1], st[2], g, level);
        tri(st[0], st[2], st[3], g, level);
      }
    }
  });
}
