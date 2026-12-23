// Draws the printed-paper textures behind the card game on the hobby page.
// Usage: node scripts/pony-texture.mjs
import sharp from "sharp";

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const clamp = (v) => Math.min(1, Math.max(0, v));

/** Smooth value noise that repeats every w by h cells. */
function noise(w, h) {
  const g = Float32Array.from({ length: w * h }, rnd);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = ease(x - xi), v = ease(y - yi);
    const at = (a, b) => g[(((b % h) + h) % h) * w + (((a % w) + w) % w)];
    return lerp(lerp(at(xi, yi), at(xi + 1, yi), u), lerp(at(xi, yi + 1), at(xi + 1, yi + 1), u), v);
  };
}

// Rays: brushed strokes with uneven edges, light ones over shaded ones.
{
  const N = 1500, RAYS = 18, px = Buffer.alloc(N * N * 4);
  const edge = noise(64, 64), bristle = noise(900, 8), blotch = noise(40, 40), fine = noise(300, 300);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const dx = x - N / 2, dy = y - N / 2, r = Math.hypot(dx, dy) / (N / 2), a = (Math.atan2(dy, dx) / Math.PI + 1) / 2;
      const wobble = (edge(a * 64, r * 9) - 0.5) * 0.16 + (fine(x / 5, y / 5) - 0.5) * 0.07;
      const p = (((a * RAYS + wobble) % 1) + 1) % 1;
      const soft = 0.012 + 0.03 / (r + 0.12);
      const lit = clamp((p - 0.02) / soft) * clamp((0.47 - p) / soft);
      const hair = bristle(a * 900, r * 5), patch = blotch((x / N) * 40, (y / N) * 40);
      const light = lit * (0.42 + 0.42 * hair) * (0.55 + 0.6 * patch);
      const shade = (1 - lit) * (0.02 + 0.15 * hair * hair + 0.07 * patch) * clamp(r * 1.8);
      const i = (y * N + x) * 4, white = light > shade;
      px[i] = white ? 255 : 52;
      px[i + 1] = white ? 255 : 26;
      px[i + 2] = white ? 255 : 110;
      px[i + 3] = 255 * clamp(white ? light : shade);
    }
  await sharp(px, { raw: { width: N, height: N, channels: 4 } }).webp({ quality: 62, alphaQuality: 62 }).toFile("public/hobby/pony/rays.webp");
}

// Paper: grain and short fibres, a tile that repeats without a seam.
{
  const N = 384, px = Buffer.alloc(N * N * 4), v = new Float32Array(N * N);
  const cloud = noise(12, 12), mid = noise(128, 128);
  for (let i = 0; i < v.length; i++) v[i] = (rnd() - 0.5) * 0.6 + (mid((i % N) / 3, Math.floor(i / N) / 3) - 0.5) * 0.7 + (cloud((i % N) / 32, Math.floor(i / N) / 32) - 0.5) * 0.35;
  for (let k = 0; k < 420; k++) {
    let x = rnd() * N, y = rnd() * N, t = rnd() * 6.28;
    const bend = (rnd() - 0.5) * 0.12, tone = rnd() < 0.6 ? 0.55 : -0.5;
    for (let s = 0; s < 12 + rnd() * 26; s++) {
      v[((Math.floor(y) + N) % N) * N + ((Math.floor(x) + N) % N)] += tone;
      x = (x + Math.cos(t) + N) % N; y = (y + Math.sin(t) + N) % N; t += bend;
    }
  }
  v.forEach((n, i) => {
    px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = n > 0 ? 255 : 30;
    px[i * 4 + 3] = 255 * clamp(Math.abs(n) * (n > 0 ? 0.42 : 0.24));
  });
  await sharp(px, { raw: { width: N, height: N, channels: 4 } }).webp({ quality: 70, alphaQuality: 80 }).toFile("public/hobby/pony/paper.webp");
}
