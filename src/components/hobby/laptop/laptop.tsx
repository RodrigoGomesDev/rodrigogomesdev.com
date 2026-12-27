"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePageMorph } from "../transition";
import { easeInOut, effects, tween, type Effect } from "./effects";
import { facing, onto, SCREEN, type Quad } from "./geometry";
import type { createLaptop, Pose } from "./model";
import "./laptop.css";

/** The part of the scroll the lid takes to open; the projects share the rest. */
const OPENING = 0.4;
/** How far the lid comes up by itself when the page opens, before any scrolling. */
const PEEK = 30;
const OPEN = 90;

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const slidesOf = (screen: HTMLElement) => [...screen.querySelectorAll<HTMLElement>("[data-slide]")];
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

/** A slide may have several versions of itself (the card game's packs); every visit shows the next one. */
function deal(slide: HTMLElement) {
  const versions = slide.querySelectorAll<HTMLElement>("[data-version]");
  if (!versions.length) return;
  const visit = Number(slide.dataset.visit ?? -1) + 1;
  slide.dataset.visit = String(visit);
  const n = visit % versions.length;
  for (const el of slide.querySelectorAll<HTMLElement>("[data-deal]")) el.toggleAttribute("data-dealt", el.dataset.deal === String(n));
  const { sky, ink } = versions[n].dataset;
  slide.style.setProperty("--sky", sky!);
  slide.style.setProperty("--ink", ink!);
  slide.dataset.ground = sky;
}

/** Waits for a slide's pictures, so it never comes in blank; never for long. */
const loaded = (slide: HTMLElement) =>
  Promise.race([
    Promise.all([...slide.querySelectorAll("img")].map((img) => img.decode().catch(() => {}))),
    new Promise((done) => setTimeout(done, 1200)),
  ]);

/** The colour of the light a slide throws around the screen. */
const light = (room: HTMLElement, slide: HTMLElement) => room.style.setProperty("--glow", slide.dataset.glow ?? slide.dataset.ground!);

/** Where the screen goes when there is no 3D to hang it on: square in the middle. */
function flat(room: HTMLElement): Quad {
  const w = Math.min(room.clientWidth * 0.94, room.clientHeight * 1.3), h = (w * SCREEN.h) / SCREEN.w;
  const x = (room.clientWidth - w) / 2, y = (room.clientHeight - h) / 2;
  return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
}

/**
 * What on the screen has a counterpart on the project's page, under the names globals.css gives that side. Only while
 * opening it: two things with one name, even on two slides, would call the whole movement off.
 */
function name(screen: HTMLElement, slide: HTMLElement, on: boolean) {
  const parts: [Element | null | undefined, string][] = [
    [screen, "hobby-stage"],
    [slide.querySelector("h2, .lap-word"), "hobby-title"],
    [slide.querySelector(":scope > p"), "hobby-lead"],
    [slide.querySelector(".lap-btn"), "hobby-button"],
    [slide.querySelector(".lap-fan[data-dealt]"), "hobby-fan"],
    [slide.querySelector(".lap-thumbs, .lap-shelf"), "hobby-strip"],
    ...["despensa", "hoje", "cardapio"].map((phone, i): [Element | null, string] => [slide.querySelector(`.lap-phone-${phone}`), `hobby-phone-${i + 1}`]),
  ];
  for (const [el, id] of parts) if (el) (el as HTMLElement).style.viewTransitionName = on ? id : "";
}

type Stop = { name: string; href: string };

type Props = { stops: Stop[]; openLabel: string; arrows: { prev: string; next: string }; intro: React.ReactNode; children: React.ReactNode };

/**
 * A laptop that stays on the window while the page scrolls under it: the lid opens, the screen lights up and goes
 * through the hobby projects. Clicking the screen gets close until it fills the window and opens that project's page.
 * The slides are the children, in the same order as the stops.
 */
export function HobbyLaptop({ stops, openLabel, arrows, intro, children }: Props) {
  const router = useRouter();
  const openPage = usePageMorph();
  const [index, setIndex] = useState(0);
  const at = useRef(0);
  const want = useRef(0);
  const busy = useRef<Promise<void> | null>(null);
  const zooming = useRef(false);
  const alive = useRef(true);
  const now = useRef<Pose>({ angle: 0, open: 0 });
  const model = useRef<ReturnType<typeof createLaptop> | null>(null);
  const wake = useRef(() => {});

  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const sleep = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLAnchorElement>(null);
  const halo = useRef<HTMLDivElement>(null);
  const gloss = useRef<HTMLDivElement>(null);
  const painted = useRef("");
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const inkCanvas = useRef<HTMLCanvasElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const drop = useRef<HTMLDivElement>(null);
  const rings = useRef<HTMLDivElement>(null);

  /** Brings the wanted slide in; if the scroll has moved on meanwhile, goes on to that one. */
  const change = useCallback(() => {
    const el = screen.current;
    if (!el || busy.current || zooming.current || want.current === at.current) return;
    const slides = slidesOf(el);
    const from = slides[at.current], next = slides[want.current];
    at.current = want.current;
    setIndex(want.current);
    deal(next);
    light(scene.current!, next);
    const effect = calm() ? "fade" : (next.dataset.effect as Effect);
    const parts = { screen: el, ink: inkCanvas.current!, band: band.current!, drop: drop.current!, rings: [...rings.current!.children] as HTMLElement[] };
    busy.current = loaded(next)
      .then(() => effects[effect](parts, from, next))
      .finally(() => {
        busy.current = null;
        wake.current();
      });
  }, []);

  /** Draws the laptop in a pose and lays the screen on its glass. */
  const paint = useCallback((pose: Pose) => {
    const room = scene.current!;
    now.current = pose;
    // while the projects go by nothing moves: no reason to draw it all again
    const glowing = room.style.getPropertyValue("--glow") || "#ffffff";
    const key = [pose.angle.toFixed(2), pose.open.toFixed(4), glowing, room.clientWidth, room.clientHeight, !!model.current].join();
    if (key === painted.current) return;
    painted.current = key;
    const lit = smooth(clamp((pose.angle - 34) / 44));
    const quad = model.current?.draw(pose, glowing, lit) ?? flat(room);
    const el = screen.current!;
    el.style.transform = onto(quad);
    // not `visibility`: the slide that is on declares itself visible, and would show through
    el.style.opacity = facing(quad) ? "1" : "0";
    el.style.pointerEvents = facing(quad) ? "" : "none";
    sleep.current!.style.opacity = String(1 - lit);
    // the reflection crosses the glass as the lid turns
    gloss.current!.style.transform = `translateX(${(1 - pose.angle / OPEN) * 60}%)`;
    const [[x0, y0], [x1], [, y2]] = quad;
    // moved and stretched, never resized: the soft shape is drawn once
    halo.current!.style.transform = `translate(${x0 - (x1 - x0) * 0.45}px, ${y0 - (y2 - y0) * 0.45}px) scale(${((x1 - x0) * 1.9) / 1000}, ${((y2 - y0) * 1.8) / 640})`;
    halo.current!.style.opacity = String(0.14 * lit);
    // the arrows stand beside the lid; held upright there is no room there, so they go under the laptop
    const beside = x0 > 100 && room.clientWidth - x1 > 100;
    const at = beside
      ? [[x0 - 92, (y0 + y2) / 2], [x1 + 92, (y0 + y2) / 2]]
      : [[room.clientWidth / 2 - 52, Math.min(room.clientHeight - 44, y2 + (y2 - y0) * 0.75)], [room.clientWidth / 2 + 52, Math.min(room.clientHeight - 44, y2 + (y2 - y0) * 0.75)]];
    [prev, next].forEach((button, i) => {
      const el = button.current!;
      el.style.translate = `${at[i][0]}px ${at[i][1]}px`;
      el.style.opacity = String(lit);
      el.style.visibility = lit > 0.05 ? "visible" : "hidden";
    });
  }, []);

  // The scroll drives the lid, the camera, the title and which project is on. Everything eases towards where the
  // scroll is, so a jump of the wheel still moves like a hinge.
  useLayoutEffect(() => {
    alive.current = true;
    const still = calm();
    let shown = -1;
    let peek = still ? OPEN : 0;
    let frame = 0;
    let started = 0;
    let before = 0;
    document.body.classList.add("lap-page");
    light(scene.current!, slidesOf(screen.current!)[at.current]);
    const read = () => {
      const room = track.current!.offsetHeight - scene.current!.offsetHeight;
      return clamp((scene.current!.getBoundingClientRect().top - track.current!.getBoundingClientRect().top) / room);
    };
    const draw = () => {
      const open = still ? 1 : smooth(clamp(shown / OPENING));
      paint({ angle: peek + (OPEN - peek) * open, open });
      // the title leaves as the lid gets to it
      const gone = still ? clamp(shown / OPENING) : clamp(shown / (OPENING * 0.55));
      words.current!.style.opacity = String(1 - gone);
      words.current!.style.transform = `translateY(${-60 * gone}px)`;
      words.current!.style.visibility = gone === 1 ? "hidden" : "visible";
    };
    const step = (time: number) => {
      frame = 0;
      if (zooming.current) return;
      started ||= time;
      if (!still) peek = PEEK * smooth(clamp((time - started - 100) / 700));
      const goal = read();
      // follows the scroll closely, by the clock, so a slower machine does not also lag behind
      shown = shown < 0 || still ? goal : shown + (goal - shown) * (1 - Math.exp(-Math.min(time - before, 100) / 55));
      before = time;
      if (Math.abs(goal - shown) < 0.0005) shown = goal;
      const each = (1 - OPENING) / stops.length;
      want.current = Math.min(stops.length - 1, Math.max(0, Math.floor((goal - OPENING) / each)));
      change();
      draw();
      if (shown !== goal || (!still && peek < PEEK)) again();
    };
    const again = () => void (frame ||= requestAnimationFrame(step));
    wake.current = again;
    shown = read();
    // resizing wipes the canvas and a picture that has just arrived is not on it yet: either way, draw again
    const redraw = () => {
      painted.current = "";
      again();
    };
    const size = () => {
      model.current?.resize(scene.current!.clientWidth, scene.current!.clientHeight);
      redraw();
    };
    const start = () => {
      scene.current!.setAttribute("data-ready", "");
      size();
      draw();
      for (const slide of slidesOf(screen.current!)) void loaded(slide);
    };
    // the 3D library only loads on this page; without WebGL the screen is still there, flat
    import("./model")
      .then(({ createLaptop }) => {
        if (!alive.current || !canvas.current) return;
        model.current = createLaptop(canvas.current, redraw);
        start();
      })
      .catch(() => alive.current && start());
    addEventListener("scroll", again, { passive: true });
    addEventListener("resize", size);
    return () => {
      alive.current = false;
      document.body.classList.remove("lap-page");
      cancelAnimationFrame(frame);
      removeEventListener("scroll", again);
      removeEventListener("resize", size);
      rest();
      model.current?.dispose();
      model.current = null;
    };
    /** Back to how it is drawn, for when the page is put away with the camera still close (Next keeps it alive). */
    function rest() {
      zooming.current = false;
      painted.current = "";
      for (const el of scene.current?.querySelectorAll<HTMLElement>("[data-away]") ?? []) el.style.opacity = "";
    }
  }, [change, paint, stops.length]);

  useEffect(() => {
    for (const { href } of stops) router.prefetch(href);
  }, [router, stops]);

  /**
   * Jumps to where the laptop is open with that project on. The scene does not move while the projects go by, so
   * the jump cannot be seen: only the screen changes, at once.
   */
  const goTo = useCallback(
    (i: number) => {
      const room = track.current!.offsetHeight - scene.current!.offsetHeight;
      const start = track.current!.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(scene.current!).top);
      scrollTo({ top: start + room * (OPENING + ((1 - OPENING) / stops.length) * (i + 0.5)), behavior: "instant" });
    },
    [stops.length],
  );
  const turn = useCallback((by: number) => goTo((want.current + by + stops.length) % stops.length), [goTo, stops.length]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      // only while the laptop is on the window, and nobody is typing
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || !scene.current?.checkVisibility()) return;
      if (e.target instanceof Element && e.target.closest("input, textarea, [role=dialog]")) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      turn(e.key === "ArrowRight" ? 1 : -1);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [turn]);

  async function zoom(e: React.MouseEvent) {
    // new tab, or less motion: the link does what links do
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || calm()) return;
    e.preventDefault();
    if (zooming.current) return;
    zooming.current = true;
    await busy.current;
    const from = now.current;
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    if (from.open < 0.995 || from.angle < OPEN - 1) await tween(420, (t) => paint({ angle: mix(from.angle, OPEN, t), open: mix(from.open, 1, t) }), easeInOut);
    if (!alive.current) return;
    const el = screen.current!;
    const slide = slidesOf(el)[at.current];
    name(el, slide, true);
    el.setAttribute("data-leaving", "");
    await openPage(stops[at.current].href);
    name(el, slide, false);
    el.removeAttribute("data-leaving");
    zooming.current = false;
  }

  return (
    <div ref={track} className="lap-track">
      <div ref={scene} className="lap-scene">
        <div ref={words} className="lap-intro">
          {intro}
        </div>
        <div ref={world} className="lap-world">
          <div data-away className="lap-light">
            <div ref={halo} className="lap-halo" />
          </div>
          <div data-away ref={canvas} aria-hidden className="lap-canvas" />
          <Link
            ref={screen}
            href={stops[index].href}
            prefetch={false}
            aria-label={`${openLabel} ${stops[index].name}`}
            onClick={zoom}
            className="lap-screen"
            style={{ width: SCREEN.w, height: SCREEN.h }}
          >
            <div aria-hidden>
              {children}
              <canvas ref={inkCanvas} width={SCREEN.w} height={SCREEN.h} className="lap-ink" />
              <div ref={band} className="lap-band" />
              <div ref={drop} className="lap-drop" />
              <div ref={rings}>
                <div className="lap-ring" />
                <div className="lap-ring" />
              </div>
              <div data-away className="lap-glass">
                <div ref={gloss} className="lap-gloss" />
              </div>
              <div ref={sleep} className="lap-sleep" />
              <div data-away className="lap-notch" />
              <div className="lap-focus" />
            </div>
          </Link>
        </div>
        {([[prev, -1, arrows.prev, "M15 5 8 12l7 7"], [next, 1, arrows.next, "m9 5 7 7-7 7"]] as const).map(([ref, by, label, path]) => (
          <button key={by} ref={ref} data-away type="button" aria-label={label} onClick={() => turn(by)} className="lap-arrow" data-side={by}>
            <span>
              <svg aria-hidden viewBox="0 0 24 24">
                <path d={path} />
              </svg>
            </span>
          </button>
        ))}
        <div data-away className="lap-dotsnav">
          {stops.map((s, i) => (
            <button key={s.href} type="button" aria-label={s.name} aria-current={i === index || undefined} onClick={() => goTo(i)} />
          ))}
        </div>
      </div>
      {/* every project stays reachable without scrolling to it */}
      <ul className="sr-only">
        {stops.map((s) => (
          <li key={s.href}>
            <Link href={s.href} prefetch={false}>
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
