"use client";

import { useEffect, useRef, useState } from "react";
import { FACES, IDENTITY, PIECES, apply, ease, faceMove, inverse, mul, randomMoves, render, rotation, same, sleep, type Face, type Move } from "@/lib/ascii-cube";
import { GLYPHS, Grid, LEVELS, drawScene, planFlights, smoothstep } from "@/lib/cube-scene";

/*
 * The Rubik's cube that builds itself as the page scrolls. Its pieces live on a fixed canvas
 * behind the page: at the top they are scattered across the screen as dim dust, and they fly in
 * as you scroll, until the cube settles, whole, in its own section. There it can be played with.
 *
 * Cost: rasterizing a frame takes well under a millisecond; the canvas only draws occupied cells
 * from a pre-rendered glyph atlas, and frames run only while something moves or the page scrolls.
 */

const FONT_PX = 12;
const LINE_PX = 14;
// Graphite shades, dimmest first, one per brightness level.
const SHADES = ["#2a2a2a", "#3d3d3d", "#565656", "#767676", "#9c9c9c", "#cfcfcf"];

const STATIC_VIEW = mul(rotation(0, -0.6), rotation(1, -0.62));
const STATIC = render(PIECES.map(() => IDENTITY), STATIC_VIEW, null);

class CubeScroll {
  mats = PIECES.map(() => IDENTITY);
  history: Move[] = [];
  queue: { move: Move; ms: number; record: boolean }[] = [];
  busy = false;
  turning: { move: Move; angle: number } | null = null;
  view = { x: 0, y: 0 };
  spin = true;
  auto = true;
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
    private onSolvable: (solvable: boolean) => void,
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
        // Once whole and on screen, the cube turns slowly.
        if (locked && this.stageVisible && this.spin) {
          this.view.y += dt * 0.00025;
          this.dirty = true;
        }
      }
      if (this.turning) this.dirty = true;
      if (this.dirty) this.draw(now / 1000);
    };
    raf = requestAnimationFrame(loop);
    if (!this.reduced) void this.idle();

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

    // 0 at the top of the page, 1 once the stage is centred in the viewport.
    const end = window.scrollY + r.top + r.height / 2 - vh / 2;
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
      mats: this.mats,
      turning: this.turning,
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

  // Idle, once whole and on screen: scramble, pause, solve, pause. Stops when someone plays.
  private async idle() {
    const ready = () => this.progress >= 1 && this.stageVisible && !document.hidden && !this.busy;
    const until = async (ms: number) => {
      await sleep(ms);
      while (this.alive && this.auto && !ready()) await sleep(300);
    };
    await until(1500);
    while (this.alive && this.auto) {
      this.enqueue(randomMoves(10, this.history[this.history.length - 1]), 320);
      await until(400);
      if (!this.auto) break;
      await until(1800);
      if (!this.auto) break;
      this.solve(280);
      await until(400);
      await until(2600);
    }
  }

  private turn(move: Move, ms: number) {
    return new Promise<void>((done) => {
      const angle = (move.turn * Math.PI) / 2;
      const finish = () => {
        const r = rotation(move.axis, angle).map(Math.round);
        this.mats = this.mats.map((m, i) => (Math.round(apply(m, PIECES[i])[move.axis]) === move.layer ? mul(r, m) : m));
        this.turning = null;
        this.dirty = true;
        done();
      };
      if (ms <= 0) return finish();
      const start = performance.now();
      const frame = (now: number) => {
        const t = Math.min(1, (now - start) / ms);
        if (t >= 1) return finish();
        this.turning = { move, angle: angle * ease(t) };
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
  }

  private async pump() {
    if (this.busy) return;
    this.busy = true;
    while (this.queue.length) {
      const { move, ms, record } = this.queue.shift()!;
      await this.turn(move, this.reduced ? 0 : ms);
      if (record) {
        const last = this.history[this.history.length - 1];
        if (last && same(last, move) && last.turn === -move.turn) this.history.pop();
        else this.history.push(move);
      }
      this.onSolvable(this.history.length > 0 || this.queue.some((q) => q.record));
    }
    this.busy = false;
  }

  enqueue(moves: Move[], ms: number) {
    this.queue.push(...moves.map((move) => ({ move, ms, record: true })));
    void this.pump();
  }

  /** Undo everything done or still queued: queued turns stop counting, then every turn is reversed. */
  solve(ms: number) {
    const all = [...this.history, ...this.queue.filter((q) => q.record).map((q) => q.move)];
    for (const q of this.queue) q.record = false;
    this.history = [];
    this.queue.push(...all.reverse().map((m) => ({ move: inverse(m), ms, record: false })));
    this.onSolvable(false);
    void this.pump();
  }

  scramble() {
    this.auto = false;
    this.enqueue(randomMoves(14, this.history[this.history.length - 1]), 150);
  }

  key(face: Face, prime: boolean) {
    this.auto = false;
    this.enqueue([faceMove(face, prime)], 180);
  }

  look(dx: number, dy: number) {
    this.spin = false;
    this.view.y += dx;
    this.view.x = Math.max(-1, Math.min(1, this.view.x - dy));
    this.dirty = true;
  }
}

export type CubeStrings = { label: string; scramble: string; solve: string; hint: string };

export function CubeStage({ strings }: { strings: CubeStrings }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const engine = useRef<CubeScroll | null>(null);
  const [solvable, setSolvable] = useState(false);

  useEffect(() => {
    const e = new CubeScroll(canvasRef.current!, stageRef.current!, setSolvable);
    engine.current = e;
    return e.start();
  }, []);

  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    engine.current?.look((e.clientX - d.x) * 0.008, (e.clientY - d.y) * 0.008);
    d.x = e.clientX;
    d.y = e.clientY;
  };
  const onPointerUp = () => (drag.current = null);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const face = e.key.toUpperCase() as Face;
    if (FACES[face]) {
      e.preventDefault();
      engine.current?.key(face, e.shiftKey);
    } else if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      const step = 0.25;
      if (e.key === "ArrowLeft") engine.current?.look(-step, 0);
      if (e.key === "ArrowRight") engine.current?.look(step, 0);
      if (e.key === "ArrowUp") engine.current?.look(0, -step);
      if (e.key === "ArrowDown") engine.current?.look(0, step);
    }
  };

  const button =
    "rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] text-soft transition-colors enabled:hover:border-fg/40 enabled:hover:text-fg disabled:opacity-40";

  return (
    <div className="flex flex-col items-center gap-5">
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 -z-[5] size-full" />
      <div
        ref={stageRef}
        role="img"
        aria-label={strings.label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="group relative flex aspect-square w-[min(100%,26rem)] cursor-grab touch-none select-none items-center justify-center rounded-xl outline-none focus-visible:ring-1 focus-visible:ring-fg/30 active:cursor-grabbing"
      >
        {/* Without JavaScript the cube is a still drawing; the canvas takes over once it runs. */}
        <pre aria-hidden className={`font-mono text-[6.5px] leading-[1.15] text-soft [font-variant-ligatures:none] sm:text-[8.5px] group-data-live:invisible`}>
          {STATIC}
        </pre>
      </div>
      <div className="flex flex-col items-center gap-3">
        <div className="flex gap-2">
          <button type="button" onClick={() => engine.current?.scramble()} className={button}>
            {strings.scramble}
          </button>
          <button
            type="button"
            disabled={!solvable}
            onClick={() => {
              if (!engine.current) return;
              engine.current.auto = false;
              engine.current.solve(150);
            }}
            className={button}
          >
            {strings.solve}
          </button>
        </div>
        <p className="hidden font-mono text-[10px] text-muted sm:block">{strings.hint}</p>
      </div>
    </div>
  );
}
