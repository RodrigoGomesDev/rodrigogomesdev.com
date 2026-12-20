/*
 * A 3x3 Rubik's cube drawn as text. Each frame, every sticker is projected and rasterized into a
 * character grid with a depth buffer; each face fills its stickers with its own character.
 *
 * Axes follow CSS: x to the right, y down, z towards the viewer. Every piece keeps its home
 * position and an integer rotation matrix; a turn multiplies the matrices of one layer.
 */

export type Axis = 0 | 1 | 2;
export type Vec = [number, number, number];
export type Mat = number[]; // 3x3, row-major
export type Move = { axis: Axis; layer: -1 | 1; turn: 1 | -1 };
export type Face = "F" | "B" | "R" | "L" | "U" | "D";

export const COLS = 76;
export const ROWS = 38;

// Face -> axis and layer; a positive turn is clockwise when looking at that face's own side.
export const FACES: Record<Face, { axis: Axis; layer: -1 | 1 }> = {
  R: { axis: 0, layer: 1 },
  L: { axis: 0, layer: -1 },
  D: { axis: 1, layer: 1 },
  U: { axis: 1, layer: -1 },
  F: { axis: 2, layer: 1 },
  B: { axis: 2, layer: -1 },
};

// One character per face, from dense to light, so every face reads as its own texture.
export const GLYPH: Record<Face, string> = { U: "@", F: "#", R: "%", L: "*", B: "=", D: "+" };
export const BODY = ".";

// Outward normal and two in-plane directions of each side of a piece.
export const SIDES: { face: Face; n: Vec; u: Vec; v: Vec }[] = [
  { face: "R", n: [1, 0, 0], u: [0, 1, 0], v: [0, 0, 1] },
  { face: "L", n: [-1, 0, 0], u: [0, 1, 0], v: [0, 0, 1] },
  { face: "D", n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, 1] },
  { face: "U", n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] },
  { face: "F", n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] },
  { face: "B", n: [0, 0, -1], u: [1, 0, 0], v: [0, 1, 0] },
];

export const PIECES: Vec[] = [];
for (let x = -1; x <= 1; x++)
  for (let y = -1; y <= 1; y++)
    for (let z = -1; z <= 1; z++) if (x || y || z) PIECES.push([x, y, z]);

export const IDENTITY: Mat = [1, 0, 0, 0, 1, 0, 0, 0, 1];

export function rotation(axis: Axis, angle: number): Mat {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  if (axis === 0) return [1, 0, 0, 0, c, -s, 0, s, c];
  if (axis === 1) return [c, 0, s, 0, 1, 0, -s, 0, c];
  return [c, -s, 0, s, c, 0, 0, 0, 1];
}

export function mul(a: Mat, b: Mat): Mat {
  const r = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) r[i * 3 + j] += a[i * 3 + k] * b[k * 3 + j];
  return r;
}

export const apply = (m: Mat, p: Vec): Vec => [
  m[0] * p[0] + m[1] * p[1] + m[2] * p[2],
  m[3] * p[0] + m[4] * p[1] + m[5] * p[2],
  m[6] * p[0] + m[7] * p[1] + m[8] * p[2],
];

export const inverse = (m: Move): Move => ({ ...m, turn: (m.turn * -1) as 1 | -1 });
export const same = (a: Move, b: Move) => a.axis === b.axis && a.layer === b.layer;

export const faceMove = (face: Face, prime = false): Move => {
  const { axis, layer } = FACES[face];
  return { axis, layer, turn: (prime ? -layer : layer) as 1 | -1 };
};

export function randomMoves(count: number, after?: Move): Move[] {
  const faces = Object.keys(FACES) as Face[];
  const out: Move[] = [];
  let last = after;
  while (out.length < count) {
    const m = faceMove(faces[Math.floor(Math.random() * faces.length)], Math.random() < 0.5);
    if (last && same(last, m)) continue;
    out.push(m);
    last = m;
  }
  return out;
}

export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Renders the cube into a COLS x ROWS string. `turning` rotates one layer by `angle`. */
export function render(mats: Mat[], view: Mat, turning: { move: Move; angle: number } | null): string {
  const chars = new Array<string>(COLS * ROWS).fill(" ");
  const depth = new Float32Array(COLS * ROWS).fill(-Infinity);
  const scale = 13; // columns per unit at the cube's centre
  const dist = 9;
  const project = (p: Vec): Vec => {
    const k = dist / (dist - p[2]);
    // Characters are about twice as tall as they are wide.
    return [COLS / 2 + p[0] * scale * k, ROWS / 2 + p[1] * scale * 0.5 * k, p[2]];
  };

  const tri = (a: Vec, b: Vec, c: Vec, ch: string) => {
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    if (Math.abs(area) < 1e-6) return;
    const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0])));
    const x1 = Math.min(COLS - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
    const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])));
    const y1 = Math.min(ROWS - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        const px = x + 0.5;
        const py = y + 0.5;
        const w0 = ((b[0] - px) * (c[1] - py) - (b[1] - py) * (c[0] - px)) / area;
        const w1 = ((c[0] - px) * (a[1] - py) - (c[1] - py) * (a[0] - px)) / area;
        const w2 = 1 - w0 - w1;
        if (w0 < 0 || w1 < 0 || w2 < 0) continue;
        const z = w0 * a[2] + w1 * b[2] + w2 * c[2];
        const i = y * COLS + x;
        if (z > depth[i]) {
          depth[i] = z;
          chars[i] = ch;
        }
      }
  };

  const quad = (corners: Vec[], ch: string) => {
    const [a, b, c, d] = corners.map(project);
    tri(a, b, c, ch);
    tri(a, c, d, ch);
  };

  const turnMat = turning ? rotation(turning.move.axis, turning.angle) : null;

  PIECES.forEach((home, i) => {
    let m = mats[i];
    if (turning && turnMat) {
      const pos = apply(m, home);
      if (Math.round(pos[turning.move.axis]) === turning.move.layer) m = mul(turnMat, m);
    }
    const world = mul(view, m);
    for (const side of SIDES) {
      const outward = side.n[0] * home[0] + side.n[1] * home[1] + side.n[2] * home[2] > 0;
      // Skip sides that face away from the camera, which sits at (0, 0, dist).
      const normal = apply(world, side.n);
      const centre = apply(world, [home[0] + side.n[0] * 0.5, home[1] + side.n[1] * 0.5, home[2] + side.n[2] * 0.5]);
      if (normal[0] * -centre[0] + normal[1] * -centre[1] + normal[2] * (dist - centre[2]) <= 0) continue;
      const corner = (r: number, lift: number, su: number, sv: number): Vec =>
        apply(world, [
          home[0] + side.n[0] * lift + (side.u[0] * su + side.v[0] * sv) * r,
          home[1] + side.n[1] * lift + (side.u[1] * su + side.v[1] * sv) * r,
          home[2] + side.n[2] * lift + (side.u[2] * su + side.v[2] * sv) * r,
        ]);
      const square = (r: number, lift: number) => [corner(r, lift, -1, -1), corner(r, lift, 1, -1), corner(r, lift, 1, 1), corner(r, lift, -1, 1)];
      // The plastic body hides what is behind it; stickers sit just above it.
      quad(square(0.5, 0.5), BODY);
      if (outward) quad(square(0.43, 0.53), GLYPH[side.face]);
    }
  });

  let out = "";
  for (let y = 0; y < ROWS; y++) out += chars.slice(y * COLS, (y + 1) * COLS).join("") + (y < ROWS - 1 ? "\n" : "");
  return out;
}

