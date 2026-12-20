"use client";

import { useEffect, useRef } from "react";
import { mul, render, rotation } from "@/lib/ascii-cube";
import { GLYPHS, Grid, LEVELS, drawScene, planFlights, smoothstep } from "@/lib/cube-scene";

/*
 * The Rubik's cube that builds itself as the page scrolls. Its pieces live on a fixed canvas
 * behind the page: at the top they are scattered across the screen as dim dust, and they fly in
 * as you scroll, until the cube settles, whole, beside the contact text. There it turns slowly,
 * and it can be spun with the mouse or a finger; let go and it glides back into its slow turn.
 *
 * Cost: rasterizing a frame takes well under a millisecond; the canvas only draws occupied cells
 * from a pre-rendered glyph atlas, and frames run only while something moves or the page scrolls.
 */

const FONT_PX = 12;
const LINE_PX = 14;
// Graphite shades, dimmest first, one per brightness level.
const SHADES = ["#2a2a2a", "#3d3d3d", "#565656", "#767676", "#9c9c9c", "#cfcfcf"];

const STATIC_VIEW = mul(rotation(0, -0.6), rotation(1, -0.62));
const STATIC = render(STATIC_VIEW);
// Radians per millisecond of the slow turn.
const SPIN = 0.00025;

class CubeScroll {
  view = { x: 0, y: 0 };
  /** Turn speed in radians per millisecond; a flick sets it, and it settles back to SPIN. */
  velocity = { x: 0, y: SPIN };
  dragging = false;
  reduced = false;
  alive = true;
  progress = 0;
  stageVisible = false;

  private flights = planFlights();
  private grid = new Grid();
  private ctx: CanvasRenderingContext2D;
  private atlas: HTMLCanvasElement | null = null;
  private cw = 7;
  private dpr = 1;
  private dirty = true;

  constructor(
    private canvas: HTMLCanvasElement,
    private stage: HTMLElement,
  ) {
    this.ctx = canvas.getContext("2d")!;
  }

  start() {
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.stage.dataset.live = ""; // hides the static fallback
    const resize = () => {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(window.innerWidth * this.dpr);
      this.canvas.height = Math.round(window.innerHeight * this.dpr);
      this.buildAtlas();
      this.grid.resize(Math.ceil(window.innerWidth / this.cw) + 1, Math.ceil(window.innerHeight / LINE_PX) + 1);
      this.dirty = true;
    };
    resize();
    // The atlas needs the real font; rebuild it once the web font has loaded.
    void document.fonts?.ready.then(() => this.alive && resize());
    const onScroll = () => (this.dirty = true);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(([e]) => (this.stageVisible = e.isIntersecting));
    io.observe(this.stage);

    let raf = 0;
    let last = performance.now();
    let lastDrift = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(64, now - last);
      last = now;
      if (document.hidden) return;
      const locked = this.progress >= 1;
      if (!this.reduced) {
        // Scattered pieces drift gently; ~30 fps is plenty for that.
        if (!locked && now - lastDrift > 33) {
          lastDrift = now;
          this.dirty = true;
        }
        // Once whole and on screen, the cube turns slowly, or glides after a flick.
        if (locked && this.stageVisible && !this.dragging) {
          const k = 1 - Math.exp(-dt / 600); // how much of the flick wears off this frame
          this.velocity.y += (SPIN - this.velocity.y) * k;
          this.velocity.x -= this.velocity.x * k;
          this.view.y += this.velocity.y * dt;
          this.view.x = clampPitch(this.view.x + this.velocity.x * dt);
          // A tilt left by dragging eases back, so the cube returns to its resting angle.
          if (Math.abs(this.velocity.x) < 0.0002) this.view.x -= this.view.x * (1 - Math.exp(-dt / 1500));
          this.dirty = true;
        }
      }
      if (this.dirty) this.draw(now / 1000);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      this.alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }

  /** Every glyph in every shade, drawn once; frames copy cells from here. */
  private buildAtlas() {
    const probe = this.ctx;
    probe.font = `${FONT_PX}px ${getComputedStyle(document.body).getPropertyValue("--font-jetbrains") || "monospace"}, monospace`;
    this.cw = Math.ceil(probe.measureText("M").width * 10) / 10 || 7;
    const atlas = document.createElement("canvas");
    const w = Math.ceil(this.cw * this.dpr);
    const h = Math.ceil(LINE_PX * this.dpr);
    atlas.width = w * GLYPHS.length;
    atlas.height = h * LEVELS;
    const a = atlas.getContext("2d")!;
    a.scale(this.dpr, this.dpr);
    a.font = probe.font;
    a.textBaseline = "middle";
    a.textAlign = "center";
    for (let l = 0; l < LEVELS; l++) {
      a.fillStyle = SHADES[l];
      GLYPHS.forEach((g, i) => g !== " " && a.fillText(g, (i + 0.5) * (w / this.dpr), (l + 0.5) * (h / this.dpr)));
    }
    this.atlas = atlas;
  }

  private draw(time: number) {
    this.dirty = false;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const r = this.stage.getBoundingClientRect();

    // 0 at the top of the page, 1 once the stage is centred in the viewport, or the page can
    // scroll no further, since it sits near the bottom.
    const maxScroll = document.documentElement.scrollHeight - vh;
    const end = Math.min(window.scrollY + r.top + r.height / 2 - vh / 2, maxScroll - 2);
    this.progress = this.reduced || end <= 0 ? 1 : Math.min(1, Math.max(0, window.scrollY / end));
    const lock = smoothstep(0.78, 1, this.progress);

    const ctx = this.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Nothing to show once the finished cube has scrolled out of view.
    if (lock >= 1 && (r.bottom < -50 || r.top > vh + 50)) {
      return;
    }

    const unitPx = r.width / 5.2;
    const cx = vw / 2 + (r.left + r.width / 2 - vw / 2) * lock;
    const cy = vh / 2 + (r.top + r.height / 2 - vh / 2) * lock;
    drawScene(this.grid, this.flights, {
      progress: this.progress,
      time,
      view: this.view,
      centre: { x: cx / this.cw, y: cy / LINE_PX },
      unit: { x: unitPx / this.cw, y: unitPx / LINE_PX },
      half: { x: vw / 2 / this.cw, y: vh / 2 / LINE_PX },
    });

    const g = this.grid;
    if (!this.atlas || g.maxX < 0) return;
    // Kept dim over the content; it only brightens in the last steps before its section.
    ctx.globalAlpha = 0.22 + 0.78 * smoothstep(0.93, 1, this.progress);
    const sw = Math.ceil(this.cw * this.dpr);
    const sh = Math.ceil(LINE_PX * this.dpr);
    for (let y = g.minY; y <= g.maxY; y++) {
      const row = y * g.cols;
      const dy = Math.round(y * LINE_PX * this.dpr);
      for (let x = g.minX; x <= g.maxX; x++) {
        const glyph = g.glyph[row + x];
        if (!glyph) continue;
        ctx.drawImage(this.atlas, glyph * sw, g.level[row + x] * sh, sw, sh, Math.round(x * this.cw * this.dpr), dy, sw, sh);
      }
    }
    ctx.globalAlpha = 1;
  }

  /** Rotates the view by a drag, in radians; `ms` is the time since the last move, for the flick speed. */
  look(dx: number, dy: number, ms = 0) {
    this.view.y += dx;
    this.view.x = clampPitch(this.view.x - dy);
    if (ms > 0) {
      const blend = Math.min(1, ms / 50);
      this.velocity.y += (dx / ms - this.velocity.y) * blend;
      this.velocity.x += (-dy / ms - this.velocity.x) * blend;
    }
    this.dirty = true;
  }

  grab() {
    this.dragging = true;
    this.velocity = { x: 0, y: 0 };
  }

  release(idleMs: number) {
    this.dragging = false;
    // Held still before letting go: no flick.
    if (idleMs > 80) this.velocity = { x: 0, y: 0 };
    const cap = 0.012;
    this.velocity.x = Math.max(-cap, Math.min(cap, this.velocity.x));
    this.velocity.y = Math.max(-cap, Math.min(cap, this.velocity.y));
  }
}

const clampPitch = (x: number) => Math.max(-1, Math.min(1, x));

export function CubeStage({ label }: { label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const engine = useRef<CubeScroll | null>(null);

  useEffect(() => {
    const e = new CubeScroll(canvasRef.current!, stageRef.current!);
    engine.current = e;
    return e.start();
  }, []);

  const drag = useRef<{ x: number; y: number; id: number; t: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, t: e.timeStamp };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    engine.current?.grab();
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    engine.current?.look((e.clientX - d.x) * 0.008, (e.clientY - d.y) * 0.008, Math.max(1, e.timeStamp - d.t));
    d.x = e.clientX;
    d.y = e.clientY;
    d.t = e.timeStamp;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    engine.current?.release(e.timeStamp - d.t);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey || !e.key.startsWith("Arrow")) return;
    e.preventDefault();
    const step = 0.25;
    if (e.key === "ArrowLeft") engine.current?.look(-step, 0);
    if (e.key === "ArrowRight") engine.current?.look(step, 0);
    if (e.key === "ArrowUp") engine.current?.look(0, -step);
    if (e.key === "ArrowDown") engine.current?.look(0, step);
  };

  return (
    <>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 -z-[5] size-full" />
      <div
        ref={stageRef}
        role="img"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="group relative mx-auto flex aspect-square w-[min(100%,24rem)] cursor-grab touch-pan-y select-none items-center justify-center rounded-xl outline-none focus-visible:ring-1 focus-visible:ring-fg/30 active:cursor-grabbing"
      >
        {/* Without JavaScript the cube is a still drawing; the canvas takes over once it runs. */}
        <pre aria-hidden className="font-mono text-[6.5px] leading-[1.15] text-soft [font-variant-ligatures:none] sm:text-[8.5px] group-data-live:invisible">
          {STATIC}
        </pre>
      </div>
    </>
  );
}
