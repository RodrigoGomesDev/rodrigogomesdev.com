"use client";

import { useEffect, useRef, useState } from "react";

/*
 * A 3x3 Rubik's cube in plain CSS 3D. Each face carries a 12x12 pixel drawing split across its
 * nine stickers, so scrambling breaks the drawings apart and solving puts them back together.
 *
 * Axes follow CSS: x to the right, y down, z towards the viewer. Every piece keeps its home
 * position and an integer rotation matrix; a turn multiplies the matrices of the pieces in one
 * layer. While a layer turns, frames write `transform` straight to the DOM (no React renders).
 */

type Axis = 0 | 1 | 2;
type Mat = number[]; // 3x3, row-major
type Move = { axis: Axis; layer: -1 | 0 | 1; turn: 1 | -1 };
type Face = "F" | "B" | "R" | "L" | "U" | "D";

// Face name -> axis, layer, and the turn sign that is clockwise when looking at that face.
const FACES: Record<Face, { axis: Axis; layer: -1 | 1 }> = {
  R: { axis: 0, layer: 1 },
  L: { axis: 0, layer: -1 },
  D: { axis: 1, layer: 1 },
  U: { axis: 1, layer: -1 },
  F: { axis: 2, layer: 1 },
  B: { axis: 2, layer: -1 },
};

const faceMove = (face: Face, prime = false): Move => {
  const { axis, layer } = FACES[face];
  return { axis, layer, turn: (prime ? -layer : layer) as 1 | -1 };
};

// 12x12 drawings, "#" is ink. Graphite tones keep the cube in the site's palette.
const ART: Record<Face, { bg: string; ink: string; rows: string[] }> = {
  F: {
    bg: "#e6e6e6",
    ink: "#0b0b0b",
    rows: [
      "............",
      "..#......#..",
      "...#....#...",
      "..########..",
      ".##.####.##.",
      "############",
      "############",
      "#.########.#",
      "#.#......#.#",
      "...##..##...",
      "............",
      "............",
    ],
  },
  R: {
    bg: "#262626",
    ink: "#d4d4d4",
    rows: [
      "............",
      "..##....##..",
      ".####..####.",
      "############",
      "############",
      "############",
      ".##########.",
      "..########..",
      "...######...",
      "....####....",
      ".....##.....",
      "............",
    ],
  },
  U: {
    bg: "#b8b8b8",
    ink: "#101010",
    rows: [
      "..........#.",
      ".....##..###",
      ".....##...#.",
      "....####....",
      "...######...",
      ".##########.",
      ".##########.",
      "...######...",
      "....####....",
      ".....##.....",
      ".....##.....",
      "............",
    ],
  },
  L: {
    bg: "#7c7c7c",
    ink: "#0d0d0d",
    rows: [
      "............",
      "......##....",
      "......##....",
      "..##.##.##..",
      ".##..##..##.",
      "##...##...##",
      "##..##....##",
      ".##.##...##.",
      "..####..##..",
      "...##.......",
      "...##.......",
      "............",
    ],
  },
  B: {
    bg: "#f4f4f4",
    ink: "#3a3a3a",
    rows: [
      "...######...",
      ".##########.",
      ".##########.",
      "###..##..###",
      "###..##..###",
      "############",
      "############",
      "##.######.##",
      "###......###",
      ".##########.",
      ".##########.",
      "...######...",
    ],
  },
  D: {
    bg: "#151515",
    ink: "#9c9c9c",
    rows: [
      "..########..",
      "############",
      "############",
      "..########..",
      "............",
      "############",
      "############",
      "..########..",
      "............",
      "############",
      "############",
      "..########..",
    ],
  },
};

function artUrl({ bg, ink, rows }: (typeof ART)[Face]) {
  let d = "";
  rows.forEach((row, y) => [...row].forEach((ch, x) => ch === "#" && (d += `M${x} ${y}h1v1h-1z`)));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" shape-rendering="crispEdges"><rect width="12" height="12" fill="${bg}"/><path d="${d}" fill="${ink}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const ART_URL = Object.fromEntries((Object.keys(ART) as Face[]).map((f) => [f, artUrl(ART[f])])) as Record<Face, string>;

// Where each face sits on a piece, and which sticker of the face drawing a piece at (x, y, z) shows.
const SIDES: { face: Face; transform: string; on: (p: number[]) => boolean; cell: (p: number[]) => [number, number] }[] = [
  { face: "F", transform: "", on: (p) => p[2] === 1, cell: ([x, y]) => [x + 1, y + 1] },
  { face: "B", transform: "rotateY(180deg)", on: (p) => p[2] === -1, cell: ([x, y]) => [1 - x, y + 1] },
  { face: "R", transform: "rotateY(90deg)", on: (p) => p[0] === 1, cell: ([, y, z]) => [1 - z, y + 1] },
  { face: "L", transform: "rotateY(-90deg)", on: (p) => p[0] === -1, cell: ([, y, z]) => [z + 1, y + 1] },
  { face: "U", transform: "rotateX(90deg)", on: (p) => p[1] === -1, cell: ([x, , z]) => [x + 1, z + 1] },
  { face: "D", transform: "rotateX(-90deg)", on: (p) => p[1] === 1, cell: ([x, , z]) => [x + 1, 1 - z] },
];

const PIECES: number[][] = [];
for (let x = -1; x <= 1; x++)
  for (let y = -1; y <= 1; y++)
    for (let z = -1; z <= 1; z++) if (x || y || z) PIECES.push([x, y, z]);

const IDENTITY: Mat = [1, 0, 0, 0, 1, 0, 0, 0, 1];

function rotation(axis: Axis, angle: number): Mat {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  if (axis === 0) return [1, 0, 0, 0, c, -s, 0, s, c];
  if (axis === 1) return [c, 0, s, 0, 1, 0, -s, 0, c];
  return [c, -s, 0, s, c, 0, 0, 0, 1];
}

function mul(a: Mat, b: Mat): Mat {
  const r = new Array(9).fill(0);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) r[i * 3 + j] += a[i * 3 + k] * b[k * 3 + j];
  return r;
}

const apply = (m: Mat, p: number[]) => [0, 1, 2].map((i) => Math.round(m[i * 3] * p[0] + m[i * 3 + 1] * p[1] + m[i * 3 + 2] * p[2]));

const css = (m: Mat) =>
  `matrix3d(${m[0]},${m[3]},${m[6]},0,${m[1]},${m[4]},${m[7]},0,${m[2]},${m[5]},${m[8]},0,0,0,0,1)`;

const inverse = (m: Move): Move => ({ ...m, turn: (m.turn * -1) as 1 | -1 });
const same = (a: Move, b: Move) => a.axis === b.axis && a.layer === b.layer;

function randomMoves(count: number, after?: Move): Move[] {
  const faces = Object.keys(FACES) as Face[];
  const out: Move[] = [];
  let last = after;
  while (out.length < count) {
    const m = faceMove(faces[Math.floor(Math.random() * faces.length)], Math.random() < 0.5);
    if (last && same(last, m)) continue; // no immediate repeats on the same layer
    out.push(m);
    last = m;
  }
  return out;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export type CubeStrings = { label: string; scramble: string; solve: string; hint: string };

export function RubiksCube({ strings }: { strings: CubeStrings }) {
  const cubeRef = useRef<HTMLDivElement>(null);
  const pieceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef({
    mats: PIECES.map(() => IDENTITY),
    history: [] as Move[],
    queue: [] as { move: Move; ms: number; record: boolean }[],
    busy: false,
    view: { x: -28, y: -36 },
    auto: true,
    visible: true,
    reduced: false,
  });
  const [solvable, setSolvable] = useState(false);

  const setView = () => {
    const { view } = state.current;
    if (cubeRef.current) cubeRef.current.style.transform = `rotateX(${view.x}deg) rotateY(${view.y}deg)`;
  };

  /** Turns one layer, resolving when the turn has finished. */
  const turn = (move: Move, ms: number) =>
    new Promise<void>((done) => {
      const s = state.current;
      const members = PIECES.map((p, i) => i).filter((i) => apply(s.mats[i], PIECES[i])[move.axis] === move.layer);
      const angle = (move.turn * Math.PI) / 2;
      const finish = () => {
        const r = rotation(move.axis, angle).map(Math.round);
        for (const i of members) {
          s.mats[i] = mul(r, s.mats[i]);
          pieceRefs.current[i]!.style.transform = css(s.mats[i]);
        }
        done();
      };
      if (ms <= 0) return finish();
      const start = performance.now();
      const frame = (now: number) => {
        const t = Math.min(1, (now - start) / ms);
        if (t >= 1) return finish();
        const r = rotation(move.axis, angle * ease(t));
        for (const i of members) pieceRefs.current[i]!.style.transform = css(mul(r, s.mats[i]));
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });

  const pump = async () => {
    const s = state.current;
    if (s.busy) return;
    s.busy = true;
    while (s.queue.length) {
      const { move, ms, record } = s.queue.shift()!;
      await turn(move, s.reduced ? 0 : ms);
      if (record) {
        const last = s.history[s.history.length - 1];
        if (last && same(last, move) && last.turn === -move.turn) s.history.pop();
        else s.history.push(move);
      }
      setSolvable(s.history.length > 0 || s.queue.some((q) => q.record));
    }
    s.busy = false;
  };

  const enqueue = (moves: Move[], ms: number) => {
    state.current.queue.push(...moves.map((move) => ({ move, ms, record: true })));
    void pump();
  };

  const solve = (ms: number) => {
    // Undo everything done or still queued: queued turns stop counting, then every turn is reversed.
    const s = state.current;
    const all = [...s.history, ...s.queue.filter((q) => q.record).map((q) => q.move)];
    for (const q of s.queue) q.record = false;
    s.history = [];
    s.queue.push(...all.reverse().map((m) => ({ move: inverse(m), ms, record: false })));
    setSolvable(false);
    void pump();
  };

  const takeOver = () => {
    state.current.auto = false;
  };

  // Idle loop: scramble, pause, solve, pause. Stops for good once someone plays with the cube.
  useEffect(() => {
    const s = state.current;
    s.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (s.reduced) return;
    let alive = true;
    const io = new IntersectionObserver(([e]) => (s.visible = e.isIntersecting));
    if (cubeRef.current) io.observe(cubeRef.current);
    const idle = async () => {
      const until = async (ms: number) => {
        await sleep(ms);
        while (alive && s.auto && (!s.visible || document.hidden || s.busy)) await sleep(300);
      };
      await until(1600);
      while (alive && s.auto) {
        enqueue(randomMoves(9, s.history[s.history.length - 1]), 340);
        await until(400);
        if (!s.auto) break;
        await until(1600);
        if (!s.auto) break;
        solve(300);
        await until(400);
        await until(2600);
      }
    };
    void idle();
    return () => {
      alive = false;
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    const { view } = state.current;
    view.y += (e.clientX - d.x) * 0.45;
    view.x = Math.max(-80, Math.min(80, view.x - (e.clientY - d.y) * 0.45));
    d.x = e.clientX;
    d.y = e.clientY;
    setView();
  };
  const onPointerUp = () => (drag.current = null);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const face = e.key.toUpperCase() as Face;
    if (FACES[face]) {
      e.preventDefault();
      takeOver();
      enqueue([faceMove(face, e.shiftKey)], 180);
    } else if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      const { view } = state.current;
      if (e.key === "ArrowLeft") view.y -= 15;
      if (e.key === "ArrowRight") view.y += 15;
      if (e.key === "ArrowUp") view.x = Math.min(80, view.x + 15);
      if (e.key === "ArrowDown") view.x = Math.max(-80, view.x - 15);
      setView();
    }
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <div
        role="img"
        aria-label={strings.label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="rubik-scene cursor-grab touch-none select-none rounded-2xl outline-none focus-visible:ring-1 focus-visible:ring-fg/30 active:cursor-grabbing"
      >
        <div ref={cubeRef} className="rubik-cube" style={{ transform: "rotateX(-28deg) rotateY(-36deg)" }}>
          {PIECES.map((home, i) => (
            <div key={home.join()} ref={(el) => void (pieceRefs.current[i] = el)} className="rubik-turn">
              <div
                className="rubik-piece"
                style={{ "--x": home[0], "--y": home[1], "--z": home[2] } as React.CSSProperties}
              >
                {SIDES.map((side) => {
                  const outer = side.on(home);
                  const [col, row] = side.cell(home);
                  return (
                    <div key={side.face} className="rubik-face" style={{ transform: `${side.transform} translateZ(calc(var(--c) / 2))` }}>
                      {outer && (
                        <div
                          className="rubik-sticker"
                          style={{ backgroundImage: ART_URL[side.face], backgroundPosition: `${col * 50}% ${row * 50}%` }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-center gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              takeOver();
              enqueue(randomMoves(14, state.current.history[state.current.history.length - 1]), 150);
            }}
            className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] text-soft transition-colors hover:border-fg/40 hover:text-fg"
          >
            {strings.scramble}
          </button>
          <button
            type="button"
            disabled={!solvable}
            onClick={() => {
              takeOver();
              solve(150);
            }}
            className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] text-soft transition-colors enabled:hover:border-fg/40 enabled:hover:text-fg disabled:opacity-40"
          >
            {strings.solve}
          </button>
        </div>
        <p className="hidden font-mono text-[10px] text-muted sm:block">{strings.hint}</p>
      </div>
    </div>
  );
}
