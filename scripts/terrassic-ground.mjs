// Draws the block ground under Terrassic on the hobby page. One drawn pixel shows as four.
// Usage: node scripts/terrassic-ground.mjs
import sharp from "sharp";

const W = 480, H = 232, LINE = 56, B = 16; // LINE: rows above the ground, B: pixels per block
let seed = 41;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const px = Buffer.alloc(W * H * 4);
const put = (x, y, [r, g, b], a = 255) => {
  x = ((x % W) + W) % W;
  if (y >= 0 && y < H) px.set([r, g, b, a], (y * W + x) * 4);
};
const tone = (c, k) => c.map((v) => Math.max(0, Math.min(255, Math.round(v * k))));

const DIRT = [50, 37, 25], CLAY = [61, 41, 26], STONE = [42, 43, 39], DEEP = [28, 29, 28];
const BONE = [158, 143, 112], AMBER = [176, 116, 36];
// The sides rise one block, so the middle stays level under the title.
const top = (x) => LINE - (x < 80 || x >= 416 ? B : 0) - (x < 32 || x >= 464 ? B : 0);

// Shade above the ground: ordered dots that thin out upwards.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
for (let x = 0; x < W; x++)
  for (let y = 0; y < top(x); y++) {
    const t = Math.max(0, 1 - (top(x) - y) / 30);
    if (t * t * 15 > BAYER[(y % 4) * 4 + (x % 4)]) put(x, y, [14, 19, 10], 150);
  }

// Blocks: each one has its own tone, grain, pebbles and a worn edge.
for (let by = LINE - 2 * B; by < H; by += B)
  for (let bx = 0; bx < W; bx += B) {
    const depth = (by - top(bx)) / B;
    if (depth < 0) continue;
    const roll = rnd();
    const base = depth < 1 ? DIRT : depth < 2 ? (roll < 0.3 ? CLAY : DIRT) : depth < 4 ? (roll < 0.22 ? DIRT : STONE) : roll < 0.4 ? STONE : DEEP;
    const own = 0.88 + rnd() * 0.26;
    for (let y = 0; y < B; y++)
      for (let x = 0; x < B; x++) {
        const rim = x === 0 || y === 0 ? 1.12 : x === B - 1 || y === B - 1 ? 0.74 : 1;
        put(bx + x, by + y, tone(base, own * rim * [0.78, 0.92, 1, 1, 1.1, 1.24][Math.floor(rnd() * 6)]));
      }
    for (let n = 0; n < 4; n++) {
      const x = bx + 1 + Math.floor(rnd() * 12), y = by + 2 + Math.floor(rnd() * 11), w = 2 + Math.floor(rnd() * 2);
      for (let i = 0; i < w; i++) {
        put(x + i, y, tone(base, own * 1.5));
        put(x + i, y + 1, tone(base, own * 0.62));
      }
    }
    if (depth >= 2 && roll > 0.8 && (bx < 104 || bx >= 360))
      for (let n = 0; n < 6; n++) {
        const x = bx + 3 + Math.floor(rnd() * 9), y = by + 3 + Math.floor(rnd() * 9);
        put(x, y, AMBER); put(x + 1, y, tone(AMBER, 1.3)); put(x, y + 1, tone(AMBER, 0.6));
      }
  }

// Fossils and amber sit at the sides, clear of the text.
const stamp = (rows, x0, y0) =>
  rows.forEach((row, y) => [...row].forEach((c, x) => {
    if (c !== "#") return;
    const lit = rows[y - 1]?.[x] !== "#" ? 1.18 : rows[y + 1]?.[x] !== "#" ? 0.68 : 0.92;
    put(x0 + x, y0 + y, tone(BONE, lit * (0.92 + rnd() * 0.14)));
    if (rows[y + 1]?.[x] !== "#") put(x0 + x, y0 + y + 1, [20, 16, 12]);
  }));
const SKULL = [
  ".....########.............",
  "..##############..........",
  ".####..#####..#####.......",
  ".###....###....######.....",
  ".####..#####..##########..",
  ".#########################",
  "..###...################..",
  "...##....#.#.#.#.#.#.#....",
  "...##.....................",
  "...###....#.#.#.#.#.#.....",
  "....###################...",
  "......###############.....",
];
const LEG = ["##........##", "###......###", ".##########.", ".##########.", "###......###", "##........##"];
const spiral = Array.from({ length: 19 }, (_, y) => Array.from({ length: 19 }, (_, x) => {
  const dx = x - 9, dy = y - 9, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx) / (2 * Math.PI) + 0.5;
  return r < 9.4 && (r / 3.1 - a + 4) % 1 > 0.3 && !(r > 6 && Math.floor(a * 26) % 3 === 0) ? "#" : ".";
}).join(""));
const spine = Array.from({ length: 17 }, (_, y) => Array.from({ length: 58 }, (_, x) => {
  const reach = 15 - Math.abs(x - 26) / 3.2;
  if (y < 3) return x % 4 !== 3 && (y > 0 || x % 4 === 1) ? "#" : ".";
  return x > 8 && x < 46 && (x + Math.floor(y / 5)) % 4 === 1 && y < reach ? "#" : ".";
}).join(""));
stamp(SKULL, 90, LINE + 10);
stamp(spiral, 64, LINE + 25);
stamp(LEG, 100, LINE + 33);
stamp(spine, 362, LINE + 11);
stamp(LEG, 372, LINE + 36);
stamp(spiral, 432, LINE + 22);
stamp(LEG, 22, LINE + 12);

// Grass hangs over the edge, with tufts and ferns on top.
const GRASS = [[52, 74, 30], [66, 92, 36], [82, 110, 44], [40, 58, 25]];
const green = () => GRASS[Math.floor(rnd() * 4)];
for (let x = 0; x < W; x++) {
  const t = top(x), wall = Math.max(top(x - 1 < 0 ? W - 1 : x - 1), top((x + 1) % W)) > t;
  const drop = 3 + Math.floor(rnd() * 4) + (wall ? 3 : 0);
  for (let y = 0; y < drop; y++) put(x, t + y, tone(green(), y === 0 ? 1.25 : y === drop - 1 ? 0.66 : 1));
  if (rnd() < 0.34) for (let y = 1, h = 1 + Math.floor(rnd() * 4); y <= h; y++) put(x, t - y, tone(green(), 0.8 + y * 0.09));
}
for (const x of [10, 24, 46, 68, 90, 112, 352, 372, 398, 424, 448, 470]) {
  const h = 7 + Math.floor(rnd() * 6);
  for (const s of [-1, 1])
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < h - k * 2; i++) {
        const y = top(x) - 1 - Math.round((h - k * 2.5) * Math.sin((i / h) * 2.1));
        put(x + s * i, y, tone(green(), 1.1)); if (i % 2) put(x + s * i, y + 1, tone(green(), 0.75));
      }
}

await sharp(px, { raw: { width: W, height: H, channels: 4 } }).webp({ lossless: true }).toFile("public/hobby/terrassic-ground.webp");
