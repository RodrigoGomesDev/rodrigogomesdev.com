/**
 * The animations that carry a visitor from the hobby page to a hobby project's own page, one per project.
 *
 * - "cover" effects close the screen over the old page, wait for the new one and open again. They run on a plain layer
 *   above the page.
 * - "swap" effects need both pages on screen at once, so they run inside a view transition: the old page is a still
 *   picture and the new one is revealed over it. Their decorations (the glare, the glass drop) are elements with their
 *   own view-transition-name, built once and then only moved and scaled, which every browser with view transitions
 *   supports.
 */

type Point = { x: number; y: number };
export type CoverEffect = { kind: "cover"; start: (fx: HTMLDivElement) => { cover: () => Promise<void>; reveal: () => Promise<void> } };
export type SwapEffect = { kind: "swap"; build: (fx: HTMLDivElement, origin: Point) => () => number };
export type HobbyEffect = CoverEffect | SwapEffect;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const easeInOutQuad = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

/** Animates one of the view transition's pseudo-elements, e.g. the new page or a named decoration. */
function pseudo(selector: string, keyframes: Keyframe[], ms: number) {
  document.documentElement.animate(keyframes, { duration: ms, fill: "forwards", easing: "linear", pseudoElement: `::view-transition-${selector}` });
}

/** Samples f over [0, 1] into n + 1 keyframes. */
const sample = (n: number, f: (p: number) => Keyframe) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

/** Calls draw(t) every frame for ms milliseconds, t in milliseconds since the start. */
function frames(ms: number, draw: (t: number) => void) {
  return new Promise<void>((done) => {
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(ms, now - start);
      draw(t);
      if (t < ms) requestAnimationFrame(tick);
      else done();
    };
    requestAnimationFrame(tick);
  });
}

function layer(parent: HTMLElement, css: string, name?: string, className = "") {
  const el = document.createElement("div");
  el.className = className;
  el.style.cssText = `position:absolute;${css}`;
  if (name) el.style.viewTransitionName = name;
  parent.appendChild(el);
  return el;
}

/** Terrassic: the old-print ink dots rise from the bottom until they close, then open again from the top on the new page. */
const tinta: CoverEffect = {
  kind: "cover",
  start(fx) {
    const MS = 850, W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
    const canvas = document.createElement("canvas");
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    fx.appendChild(canvas);
    const g = canvas.getContext("2d")!;
    g.scale(dpr, dpr);
    g.fillStyle = "#10150c";

    const P = W < 700 ? 10 : 12, A = 0.35, cos = Math.cos(A), sin = Math.sin(A), R = P * 0.74;
    const dots: [number, number, number][] = [];
    const span = Math.ceil((W + H) / P) + 2;
    for (let u = -span; u <= span; u++)
      for (let v = -span; v <= span; v++) {
        const x = u * P * cos - v * P * sin, y = u * P * sin + v * P * cos;
        if (x > -P && x < W + P && y > -P && y < H + P) dots.push([x, y, Math.random()]);
      }
    const draw = (radius: (y: number, n: number) => number) => {
      g.clearRect(0, 0, W, H);
      g.beginPath();
      for (const [x, y, n] of dots) {
        const r = radius(y, n);
        if (r > 0.2) {
          g.moveTo(x + r, y);
          g.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      g.fill();
    };
    const grow = (p: number, from: number, n: number) => clamp((p * 1.7 - from * 0.7 - n * 0.12) / 0.45, 0, 1);
    return {
      cover: async () => {
        await frames(MS, (t) => draw((y, n) => R * grow(t / MS, 1 - y / H, n)));
        g.fillRect(0, 0, W, H);
      },
      reveal: () => frames(MS, (t) => draw((y, n) => R * (1 - grow(t / MS, y / H, n)))),
    };
  },
};

const STAR = "M0,-10 C1.2,-2 2,-1.2 10,0 C2,1.2 1.2,2 0,10 C-1.2,2 -2,1.2 -10,0 C-2,-1.2 -1.2,-2 0,-10Z";

/** My Little Pony TCG: a rainbow glare with sparkles sweeps across, like tilting a holographic card, and leaves the new page behind it. */
const holo: SwapEffect = {
  kind: "swap",
  build(fx) {
    const total = 1300, W = innerWidth, H = innerHeight;
    const slope = H * 0.62, band = Math.max(260, W * 0.3);
    const edge = (p: number) => -0.1 * W + easeInOutQuad(p) * (W * 1.1 + slope + band * 0.5);
    const skew = (Math.atan(slope / H) * 180) / Math.PI;
    layer(
      fx,
      `top:-10%;height:120%;left:${-band}px;width:${band}px;transform:skewX(${-skew}deg);filter:blur(8px);background:linear-gradient(90deg,#fff0,#ff9ad5aa 18%,#ffe48acc 34%,#9effc8cc 50%,#8ad8ffcc 66%,#c7a0ffaa 82%,#fff0)`,
      "hobby-glare",
    );
    const stars = Array.from({ length: 16 }, (_, i) => {
      const at = 0.08 + (i / 16) * 0.75 + Math.random() * 0.04, y = Math.random() * H, size = 16 + Math.random() * 20;
      const x = edge(at) - slope * (y / H) + (Math.random() - 0.5) * band * 0.4;
      const star = layer(fx, `left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px`, `hobby-star-${i}`);
      star.innerHTML = `<svg viewBox="-10 -10 20 20" width="100%" height="100%"><path d="${STAR}" fill="#fff"/></svg>`;
      return at;
    });

    return () => {
      pseudo("new(root)", sample(48, (p) => {
        const x = edge(p);
        return { clipPath: `polygon(0 0, ${x}px 0, ${x - slope}px 100%, 0 100%)` };
      }), total);
      pseudo("new(hobby-glare)", sample(48, (p) => ({ transform: `translateX(${edge(p) - slope / 2 + band / 2}px)`, opacity: 1 - clamp((p - 0.85) / 0.15, 0, 1) })), total);
      stars.forEach((at, i) => {
        const life = 650 / total;
        pseudo(`new(hobby-star-${i})`, [
          { transform: "scale(0) rotate(0)", opacity: 0 },
          { transform: "scale(0) rotate(0)", opacity: 0, offset: at },
          { transform: "scale(1) rotate(45deg)", opacity: 1, offset: Math.min(1, at + life * 0.4) },
          { transform: "scale(0) rotate(90deg)", opacity: 0, offset: Math.min(1, at + life) },
          { transform: "scale(0) rotate(90deg)", opacity: 0 },
        ], total);
      });
      return total;
    };
  },
};

/** Toca: a glass drop forms where the visitor clicked, wobbles like liquid, shows the new page magnified and grows until it fills the screen. */
const gota: SwapEffect = {
  kind: "swap",
  build(fx, origin) {
    const total = 1850, R0 = 30, W = innerWidth, H = innerHeight, cx = origin.x, cy = origin.y;
    const R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 40;
    const drop = (s: number) => {
      if (s < 0.75) {
        const k = 1 - Math.exp(-7 * s) * Math.cos(15 * s), w = 0.16 * Math.exp(-5 * s) * Math.sin(19 * s);
        return { r: Math.max(0.01, R0 * k), sx: 1 + w, sy: 1 - w, m: 1.38, show: clamp(s / 0.12, 0, 1), grow: 0 };
      }
      const p = clamp((s - 0.75) / 1.05, 0, 1), e = easeInOut(p), w = 0.05 * Math.sin(p * Math.PI) * Math.sin(p * 9);
      return { r: R0 + e * (R - R0), sx: 1 + w, sy: 1 - w, m: 1 + 0.38 * Math.pow(1 - e, 1.6), show: 1, grow: p };
    };

    /** The glass at one size: rim light, colour fringes, warm light caught at the bottom and two highlights. */
    const glass = (r: number, name: string) => {
      const rim = clamp(r * 0.16, 5, 26), inner = Math.max(0, 1 - rim / r) * 100;
      const el = layer(fx, `left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(closest-side, rgba(255,255,255,0) ${inner - 6}%, rgba(255,255,255,.16) ${inner}%, rgba(255,250,240,.5) 97%, rgba(255,255,255,.85) 100%);box-shadow:${[
        "inset 0 0 0 1.5px rgba(255,255,255,.85)",
        `inset ${rim * 0.35}px 0 ${rim * 0.5}px -${rim * 0.2}px rgba(255,70,140,.28)`,
        `inset -${rim * 0.35}px 0 ${rim * 0.5}px -${rim * 0.2}px rgba(60,170,255,.3)`,
        `inset 0 -${rim * 0.6}px ${rim}px -${rim * 0.3}px rgba(255,236,190,.55)`,
      ].join(",")}`, name);
      layer(el, "", undefined, "gota-spec");
      layer(el, "", undefined, "gota-spec2");
    };
    layer(fx, `left:${cx - R0 * 0.95 + R0 * 0.18}px;top:${cy - R0 * 0.7 + R0 * 0.42}px;width:${2 * R0 * 0.95}px;height:${2 * R0 * 0.7}px`, "gota-shadow", "gota-shadow");
    layer(fx, `left:${cx - R0 * 0.13}px;top:${cy + R0 * 0.42}px;width:${R0 * 0.76}px;height:${R0 * 0.4}px`, "gota-caustic", "gota-caustic");
    glass(R0, "gota-drop");
    glass(R, "gota-ring");

    return () => {
      const N = 110, at = (p: number) => drop(p * (total / 1000));
      pseudo("new(root)", sample(N, (p) => {
        const d = at(p);
        return { clipPath: `ellipse(${(d.r * d.sx) / d.m}px ${(d.r * d.sy) / d.m}px at ${cx}px ${cy}px)`, transformOrigin: `${cx}px ${cy}px`, transform: `scale(${d.m})` };
      }), total);
      // the small drop carries the forming; the big ring takes over as it grows, so the rim stays crisp at every size
      pseudo("new(gota-drop)", sample(N, (p) => {
        const d = at(p), k = d.r / R0;
        return { transform: `scale(${k * d.sx}, ${k * d.sy})`, opacity: d.show * (1 - clamp(d.grow / 0.25, 0, 1)) };
      }), total);
      pseudo("new(gota-ring)", sample(N, (p) => {
        const d = at(p), k = d.r / R;
        return { transform: `scale(${k * d.sx}, ${k * d.sy})`, opacity: clamp(d.grow / 0.25, 0, 1) * (1 - clamp((d.grow - 0.82) / 0.18, 0, 1)) };
      }), total);
      for (const [name, dx, dy] of [["gota-shadow", 0.18, 0.42], ["gota-caustic", 0.25, 0.62]] as const) {
        pseudo(`new(${name})`, sample(N, (p) => {
          const d = at(p), k = d.r / R0;
          return { transform: `translate(${(d.r - R0) * dx}px, ${(d.r - R0) * dy}px) scale(${k * d.sx}, ${k * d.sy})`, opacity: d.show * (1 - clamp(d.grow / 0.35, 0, 1)) };
        }), total);
      }
      return total;
    };
  },
};

/** Which animation each hobby project opens with. */
export const effectFor: Record<string, HobbyEffect> = { terrassic: tinta, "pony-tcg": holo, toca: gota };
