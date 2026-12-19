"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive dot grid drawn on a fixed canvas behind the page.
 *
 * Every dot is a damped spring anchored to its grid position. The pointer pushes
 * nearby dots away, and a click (or tap) sends out a ring-shaped shock wave.
 * Displaced dots get brighter, so motion reads as light. The loop stops when
 * everything is at rest, so an idle page costs nothing.
 */

const SPACING = 24;
const DOT = 1.4;
const POINTER_RADIUS = 150;
const GLOW_RADIUS = 220;
const POINTER_FORCE = 2600;
const SPRING = 90;
const DAMPING = 11;
const WAVE_SPEED = 900;
const WAVE_WIDTH = 70;
const WAVE_FORCE = 4200;
const WAVE_LIFETIME = 1.6;
const MAX_WAVES = 6;
const REST_EPSILON = 0.02;

// Brightness buckets from the graphite palette, dimmest first.
const SHADES = ["#1f1f1f", "#2e2e2e", "#444444", "#5e5e5e", "#808080", "#a8a8a8"];

type Wave = { x: number; y: number; age: number };

export function DotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("has-dot-field");

    let width = 0;
    let height = 0;
    let cols = 0;
    let count = 0;
    let homeX = new Float32Array(0);
    let homeY = new Float32Array(0);
    let offX = new Float32Array(0);
    let offY = new Float32Array(0);
    let velX = new Float32Array(0);
    let velY = new Float32Array(0);

    const pointer = { x: -1e4, y: -1e4, active: false };
    const waves: Wave[] = [];
    let frame = 0;
    let last = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      count = cols * rows;
      homeX = new Float32Array(count);
      homeY = new Float32Array(count);
      offX = new Float32Array(count);
      offY = new Float32Array(count);
      velX = new Float32Array(count);
      velY = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        homeX[i] = (i % cols) * SPACING + SPACING / 2;
        homeY[i] = Math.floor(i / cols) * SPACING + SPACING / 2;
      }
      draw();
    }

    function step(dt: number) {
      let moving = false;
      const r2 = POINTER_RADIUS * POINTER_RADIUS;

      for (const w of waves) w.age += dt;
      while (waves.length && waves[0].age > WAVE_LIFETIME) waves.shift();

      for (let i = 0; i < count; i++) {
        const x = homeX[i] + offX[i];
        const y = homeY[i] + offY[i];
        let ax = -SPRING * offX[i] - DAMPING * velX[i];
        let ay = -SPRING * offY[i] - DAMPING * velY[i];

        if (pointer.active) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < r2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const falloff = 1 - d / POINTER_RADIUS;
            const f = POINTER_FORCE * falloff * falloff;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
          }
        }

        for (const w of waves) {
          const dx = homeX[i] - w.x;
          const dy = homeY[i] - w.y;
          const d = Math.sqrt(dx * dx + dy * dy) || 1;
          const band = Math.abs(d - w.age * WAVE_SPEED);
          if (band < WAVE_WIDTH) {
            const fade = 1 - w.age / WAVE_LIFETIME;
            const f = WAVE_FORCE * (1 - band / WAVE_WIDTH) * fade * fade;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
          }
        }

        velX[i] += ax * dt;
        velY[i] += ay * dt;
        offX[i] += velX[i] * dt;
        offY[i] += velY[i] * dt;

        if (
          Math.abs(offX[i]) > REST_EPSILON ||
          Math.abs(offY[i]) > REST_EPSILON ||
          Math.abs(velX[i]) > REST_EPSILON ||
          Math.abs(velY[i]) > REST_EPSILON
        ) {
          moving = true;
        } else {
          offX[i] = offY[i] = velX[i] = velY[i] = 0;
        }
      }
      return moving || waves.length > 0;
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      // Group dots by shade so fillStyle changes only a handful of times per frame.
      const buckets: number[][] = SHADES.map(() => []);
      for (let i = 0; i < count; i++) {
        const disp = Math.sqrt(offX[i] * offX[i] + offY[i] * offY[i]);
        let shade = Math.floor(disp / 2.5);
        if (pointer.active) {
          // Flashlight: dots near the cursor light up even before they move.
          const dx = homeX[i] - pointer.x;
          const dy = homeY[i] - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < GLOW_RADIUS) shade = Math.max(shade, Math.round((1 - d / GLOW_RADIUS) * 3.4));
        }
        shade = Math.min(SHADES.length - 1, shade);
        buckets[shade].push(i);
      }
      for (let s = 0; s < SHADES.length; s++) {
        const list = buckets[s];
        if (!list.length) continue;
        ctx!.fillStyle = SHADES[s];
        const size = DOT + s * 0.25;
        const half = size / 2;
        for (const i of list) {
          ctx!.fillRect(homeX[i] + offX[i] - half, homeY[i] + offY[i] - half, size, size);
        }
      }
    }

    function loop(now: number) {
      // Clamp dt so a background tab or a slow frame never explodes the springs.
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const moving = step(dt);
      draw();
      frame = moving || pointer.active ? requestAnimationFrame(loop) : 0;
    }

    function wake() {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    }

    function onMove(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      wake();
    }

    function onLeave() {
      pointer.active = false;
      wake();
    }

    function onUp(e: PointerEvent) {
      if (e.pointerType === "touch") onLeave();
    }

    function onDown(e: PointerEvent) {
      waves.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (waves.length > MAX_WAVES) waves.shift();
      wake();
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      document.documentElement.classList.remove("has-dot-field");
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 -z-10 size-full" />;
}
