/**
 * The animations that change the project on the laptop screen, each in its project's own style. They draw in screen
 * units (1280 x 832) and only move elements the laptop already has.
 */

import { SCREEN } from "./geometry";

export type Effect = "ink" | "holo" | "drop" | "fade";

export type Parts = {
  screen: HTMLElement;
  ink: HTMLCanvasElement;
  band: HTMLElement;
  drop: HTMLElement;
  rings: HTMLElement[];
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Calls draw every frame, from 0 to 1. */
export function tween(ms: number, draw: (t: number) => void, ease = (t: number) => t) {
  return new Promise<void>((done) => {
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const t = clamp((now - start) / ms);
      draw(ease(t));
      if (t < 1) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  });
}

/** Shows the next slide over the current one, then makes it the current one. */
function swap(from: HTMLElement, to: HTMLElement) {
  from.removeAttribute("data-on");
  to.setAttribute("data-on", "");
  to.style.zIndex = to.style.clipPath = to.style.opacity = "";
}

function lift(to: HTMLElement) {
  to.style.zIndex = "2";
  to.setAttribute("data-on", "");
}

/** Terrassic: old-print ink dots close over the screen and open again on the new one. */
async function ink(parts: Parts, from: HTMLElement, to: HTMLElement) {
  const g = parts.ink.getContext("2d")!;
  const { w, h } = SCREEN, gap = 48;
  const dots = (p: number, leaving: boolean) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = "#0b0f09";
    for (let row = 0, y = 0; y <= h + gap; row++, y += gap * 0.86) {
      for (let x = ((row % 2) * gap) / 2; x <= w + gap; x += gap) {
        // the wave runs from the bottom left to the top right, both ways
        let r = clamp(p * 1.6 - ((x / w + 1 - y / h) / 2) * 0.6);
        if (leaving) r = 1 - r;
        if (r <= 0) continue;
        g.beginPath();
        g.arc(x, y, r * gap * 0.76, 0, Math.PI * 2);
        g.fill();
      }
    }
  };
  await tween(520, (t) => dots(t, false));
  swap(from, to);
  await tween(620, (t) => dots(t, true));
  g.clearRect(0, 0, w, h);
}

/** My Little Pony TCG: a holographic glare with sparkles sweeps across and leaves the new screen behind it. */
async function holo({ screen, band }: Parts, from: HTMLElement, to: HTMLElement) {
  to.style.clipPath = "polygon(0 0, 0 0, 0 100%, 0 100%)";
  lift(to);
  const sparks = Array.from({ length: 11 }, (_, i) => {
    const el = document.createElement("i");
    el.className = "lap-spark";
    screen.appendChild(el);
    return { el, y: 40 + ((i * 271) % 760), off: ((i * 97) % 150) - 75, at: (i % 5) / 9 };
  });
  await tween(1050, (t) => {
    // fades at both ends, so it never pops in at the corner
    band.style.opacity = String(Math.min(1, t * 5, (1 - t) * 5));
    const a = t * 136;
    to.style.clipPath = `polygon(0 0, ${a}% 0, ${a - 30}% 100%, 0 100%)`;
    band.style.transform = `translateX(${((a - 15) / 100) * SCREEN.w - 115}px) rotate(24.8deg)`;
    for (const { el, y, off, at } of sparks) {
      const life = clamp((t - at) * 2.6);
      const x = ((a - 30 * (y / SCREEN.h)) / 100) * SCREEN.w + off - 17;
      el.style.opacity = String(Math.sin(life * Math.PI));
      el.style.transform = `translate(${x}px, ${y}px) scale(${0.4 + life}) rotate(${life * 90}deg)`;
    }
  }, easeInOut);
  for (const { el } of sparks) el.remove();
  swap(from, to);
}

/** Toca: a glass drop falls on the screen and the new one opens from where it lands. */
async function glass({ drop, rings }: Parts, from: HTMLElement, to: HTMLElement) {
  const cx = 900, cy = 430;
  drop.style.opacity = "1";
  await tween(430, (t) => {
    drop.style.transform = `translateY(${-70 + (cy - 30 + 70) * t * t}px) scale(${1 - 0.18 * t}, ${1 + 0.35 * t})`;
  });
  drop.style.opacity = "0";
  to.style.clipPath = `circle(0px at ${cx}px ${cy}px)`;
  lift(to);
  const ring = (el: HTMLElement, r: number, opacity: number) => {
    el.style.width = el.style.height = `${2 * r}px`;
    el.style.left = `${cx - r}px`;
    el.style.top = `${cy - r}px`;
    el.style.opacity = String(opacity);
  };
  await tween(1000, (t) => {
    const r = easeOut(t) * 1120;
    to.style.clipPath = `circle(${r}px at ${cx}px ${cy}px)`;
    ring(rings[0], r + 8, 1 - t * t);
    ring(rings[1], easeOut(clamp(t * 1.35 - 0.35)) * 760, clamp(t * 4 - 1) * (1 - t));
  });
  for (const el of rings) el.style.opacity = "0";
  swap(from, to);
}

/** For visitors who asked for less motion. */
async function fade(_: Parts, from: HTMLElement, to: HTMLElement) {
  to.style.opacity = "0";
  lift(to);
  await tween(400, (t) => (to.style.opacity = String(t)));
  swap(from, to);
}

export const effects: Record<Effect, (parts: Parts, from: HTMLElement, to: HTMLElement) => Promise<void>> = { ink, holo, drop: glass, fade };
