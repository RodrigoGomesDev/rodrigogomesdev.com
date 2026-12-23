// Paints the wall behind Toca on the hobby page: window light and a palm's shadow on a plaster wall, the same wall
// the app itself sits on, in its three themes (day, night, pink). Wide, so it fills the scene without zooming in.
// Usage: node scripts/toca-wall.mjs
import sharp from "sharp";

const W = 2400, H = 1350;

/** One palm leaf: a curved stem with leaflets on both sides, drawn as filled quads. */
function frond(x, y, len, ang, bend) {
  let d = "", px = x, py = y, a = ang;
  const N = 22;
  for (let i = 0; i < N; i++) {
    const t = i / N, l = len * 0.42 * Math.sin(Math.PI * (0.12 + t * 0.86));
    for (const m of [-1, 1]) {
      const z = a + m * (0.95 - t * 0.4), ex = px + Math.cos(z) * l, ey = py + Math.sin(z) * l;
      const nx = -Math.sin(z) * l * 0.075, ny = Math.cos(z) * l * 0.075, mx = px + Math.cos(z) * l * 0.4, my = py + Math.sin(z) * l * 0.4;
      d += `M${px},${py}Q${mx + nx},${my + ny} ${ex},${ey}Q${mx - nx},${my - ny} ${px},${py}Z`;
    }
    px += (Math.cos(a) * len) / N;
    py += (Math.sin(a) * len) / N;
    a += bend / N;
  }
  return d;
}
const plant = (x, y, k) =>
  [[-2.5, -0.9], [-2.05, -0.5], [-1.65, 0.2], [-1.3, 0.6], [-0.85, 0.8], [-0.45, 0.9]]
    .map(([a, b], i) => frond(x, y, k * (0.8 + (0.3 * ((i * 7) % 5)) / 5), a, b))
    .join("");
function panes(ox, oy, w, h, gap, cols, rows) {
  let o = "";
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) o += `<rect x="${ox + c * (w + gap)}" y="${oy + r * (h + gap)}" width="${w}" height="${h}"/>`;
  return o;
}

function wall([c1, c2, c3], light, shadow, lightOp, shadowOp) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
<linearGradient id="w" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="leaf" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="160"/></filter>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .2 0 0 0 0 .08 .55 0 0 0 -.2"/></filter>
<mask id="win"><g fill="#fff" filter="url(#soft)" transform="translate(1180 -60) skewX(-17) skewY(9)">${panes(0, 120, 250, 330, 30, 4, 3)}</g></mask></defs>
<rect width="100%" height="100%" fill="url(#w)"/><rect width="100%" height="100%" filter="url(#grain)" opacity=".35"/>
<ellipse cx="1700" cy="560" rx="900" ry="600" fill="${light}" opacity="${lightOp * 0.5}" filter="url(#glow)"/>
<g mask="url(#win)"><rect width="100%" height="100%" fill="${light}" opacity="${lightOp}"/>
<path d="${plant(1900, 1500, 900)}${plant(1340, 1250, 560)}" fill="${shadow}" opacity="${shadowOp}" filter="url(#leaf)"/></g></svg>`;
}

const walls = {
  dia: wall(["#ecd0ae", "#ddb48b", "#c0906c"], "#fff0c9", "#8a4a22", 0.92, 0.62),
  noite: wall(["#2a2438", "#1f1b2c", "#15121d"], "#e39a4c", "#120c14", 0.36, 0.9),
  rosa: wall(["#f4d6dd", "#e9b7c6", "#cf95aa"], "#fff1f3", "#7a2a4e", 0.9, 0.5),
};
for (const [name, svg] of Object.entries(walls)) await sharp(Buffer.from(svg)).webp({ quality: 80 }).toFile(`public/hobby/toca-${name}.webp`);
