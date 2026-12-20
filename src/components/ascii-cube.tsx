"use client";

import { useEffect, useRef, useState } from "react";

import {
  FACES,
  IDENTITY,
  PIECES,
  apply,
  ease,
  faceMove,
  inverse,
  mul,
  randomMoves,
  render,
  rotation,
  same,
  sleep,
  type Face,
  type Move,
} from "@/lib/ascii-cube";

const START_VIEW = { x: -0.6, y: -0.62 };
const viewMat = (v: { x: number; y: number }) => mul(rotation(0, v.x), rotation(1, v.y));
const INITIAL = render(PIECES.map(() => IDENTITY), viewMat(START_VIEW), null);

/** Cube state, turns, idle loop and drawing, outside React: frames write straight to the <pre>. */
class CubeEngine {
  mats = PIECES.map(() => IDENTITY);
  history: Move[] = [];
  queue: { move: Move; ms: number; record: boolean }[] = [];
  busy = false;
  turning: { move: Move; angle: number } | null = null;
  view = { ...START_VIEW };
  spin = true;
  auto = true;
  visible = false;
  reduced = false;
  dirty = true;
  alive = true;

  constructor(
    private pre: HTMLPreElement,
    private onSolvable: (solvable: boolean) => void,
  ) {}

  start() {
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (this.visible && !document.hidden) {
        if (this.spin && !this.reduced) {
          this.view.y += dt * 0.00025;
          this.dirty = true;
        }
        if (this.dirty) this.draw();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting));
    io.observe(this.pre);
    if (!this.reduced) void this.idle();
    return () => {
      this.alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }

  private draw() {
    this.pre.textContent = render(this.mats, viewMat(this.view), this.turning);
    this.dirty = false;
  }

  // Idle: scramble, pause, solve, pause. Stops for good once someone plays with the cube.
  private async idle() {
    const until = async (ms: number) => {
      await sleep(ms);
      while (this.alive && this.auto && (!this.visible || document.hidden || this.busy)) await sleep(300);
    };
    await until(1200);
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
        this.dirty = true;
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
    this.view.x = Math.max(-1.4, Math.min(1.4, this.view.x - dy));
    this.dirty = true;
  }
}

export type CubeStrings = { label: string; scramble: string; solve: string; hint: string };

export function AsciiCube({ strings }: { strings: CubeStrings }) {
  const preRef = useRef<HTMLPreElement>(null);
  const engine = useRef<CubeEngine | null>(null);
  const [solvable, setSolvable] = useState(false);

  useEffect(() => {
    const e = new CubeEngine(preRef.current!, setSolvable);
    engine.current = e;
    return e.start();
  }, []);

  // Drag to look around the cube.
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
      <pre
        ref={preRef}
        role="img"
        aria-label={strings.label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="cursor-grab touch-none select-none rounded-xl font-mono text-[7px] leading-[1.15] text-soft outline-none [font-variant-ligatures:none] focus-visible:ring-1 focus-visible:ring-fg/30 active:cursor-grabbing sm:text-[9px] md:text-[10.5px]"
      >
        {INITIAL}
      </pre>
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
