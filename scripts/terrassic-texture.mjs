// Draws the old-print shade over Terrassic's pictures on the hobby page: ink dots that grow until they close.
// Usage: node scripts/terrassic-texture.mjs
import sharp from "sharp";

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const clamp = (v) => Math.min(1, Math.max(0, v));
const step = (a, b, v) => ease(clamp((v - a) / (b - a)));

/** Smooth value noise that repeats every w by h cells. */
function noise(w, h) {
  const g = Float32Array.from({ length: w * h }, rnd);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = ease(x - xi), v = ease(y - yi);
    const at = (a, b) => g[(((b % h) + h) % h) * w + (((a % w) + w) % w)];
    return lerp(lerp(at(xi, yi), at(xi + 1, yi), u), lerp(at(xi, yi + 1), at(xi + 1, yi + 1), u), v);
  };
}

const W = 1920, H = 900, PITCH = 11, ANGLE = 0.35;
const INK = [15, 20, 11], WORN = [40, 50, 27];
const px = Buffer.alloc(W * H * 4), cloud = noise(256, 256), fine = noise(512, 512);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const u = (x * Math.cos(ANGLE) + y * Math.sin(ANGLE)) / PITCH, v = (y * Math.cos(ANGLE) - x * Math.sin(ANGLE)) / PITCH;
    const r = Math.hypot(u - Math.floor(u) - 0.5, v - Math.floor(v) - 0.5);
    const wear = cloud(x / 70, y / 70) * 0.6 + fine(x / 6, y / 6) * 0.4;
    const shade = clamp(step(250, 800, y) * 1.05 + (wear - 0.5) * 0.3);
    const dot = step(shade * 0.86 + 0.05, shade * 0.86 - 0.05, r) * step(0, 0.08, shade);
    const tone = clamp(fine(x / 2.2, y / 2.2) * 0.6 + cloud(x / 90, y / 50) * 0.7 - 0.45);
    px.set([...INK.map((c, i) => lerp(c, WORN[i], tone)), 255 * dot * 0.94], (y * W + x) * 4);
  }
await sharp(px, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 78, alphaQuality: 80 }).toFile("public/hobby/terrassic-print.webp");
