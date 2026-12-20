"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type Slide = { id: string; label: string; node: ReactNode };
type Labels = { label: string; prev: string; next: string; show: string };

/**
 * Stacked carousel: the active card sits in front, its neighbours peek out
 * behind it on each side, smaller and dimmed. Cards farther away are hidden.
 */
export function ProjectCarousel({ slides, labels }: { slides: Slide[]; labels: Labels }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const drag = useRef<{ x: number; y: number } | null>(null);
  const n = slides.length;

  const track = useRef<HTMLDivElement>(null);
  const go = (i: number) => setActive(((i % n) + n) % n);

  // Horizontal trackpad swipe: one step per gesture. Non-passive so the
  // browser's swipe-to-go-back does not fire over the carousel.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let sum = 0;
    let fired = false;
    let last = 0;
    let quiet: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      clearTimeout(quiet);
      quiet = setTimeout(() => {
        sum = 0;
        fired = false;
      }, 200);
      if (fired || e.timeStamp - last < 450) return;
      sum += e.deltaX;
      if (Math.abs(sum) > 40) {
        fired = true;
        last = e.timeStamp;
        setActive((a) => (a + (sum > 0 ? 1 : -1) + n) % n);
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      clearTimeout(quiet);
    };
  }, [n]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    go(active + step);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const start = drag.current;
    drag.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - start.y)) go(active + (dx < 0 ? 1 : -1));
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={labels.label} onKeyDown={onKeyDown}>
      <div
        id={base}
        ref={track}
        className="grid touch-pan-y grid-cols-1 justify-items-center overflow-x-clip py-2"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
      >
        {slides.map((slide, i) => {
          // Signed distance from the active card, wrapping around the ends.
          let d = (i - active + n) % n;
          if (d > n / 2) d -= n;
          const front = d === 0;
          const near = Math.abs(d) === 1;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${n}: ${slide.label}`}
              data-back={front ? undefined : ""}
              className={`group/slide relative w-[86%] transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] [grid-area:1/1] motion-reduce:transition-none sm:w-[29rem] ${
                front ? "" : near ? "brightness-50 hover:brightness-75" : "brightness-50"
              } ${near || front ? "opacity-100" : "pointer-events-none opacity-0"}`}
              style={{
                transform: `translateX(${Math.sign(d) * Math.min(Math.abs(d), 1.4) * 50}%) scale(${front ? 1 : near ? 0.86 : 0.72})`,
                zIndex: n - Math.abs(d),
              }}
            >
              <div inert={!front} className="h-full">
                {slide.node}
              </div>
              {near && (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label={`${labels.show} ${slide.label}`}
                  onClick={() => go(i)}
                  className="absolute inset-0 cursor-pointer rounded-2xl"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <ArrowButton label={labels.prev} onClick={() => go(active - 1)} dir={-1} controls={base} />
        <div className="flex items-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              aria-label={slide.label}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(i)}
              className="group/dot flex h-6 items-center px-0.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  i === active ? "w-6 bg-fg" : "w-1.5 bg-muted/60 group-hover/dot:bg-soft"
                }`}
              />
            </button>
          ))}
        </div>
        <ArrowButton label={labels.next} onClick={() => go(active + 1)} dir={1} controls={base} />
      </div>
      <p aria-live="polite" className="sr-only">
        {`${active + 1} / ${n}: ${slides[active]?.label}`}
      </p>
    </div>
  );
}

function ArrowButton({ label, onClick, dir, controls }: { label: string; onClick: () => void; dir: 1 | -1; controls: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls={controls}
      onClick={onClick}
      className="flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-[#3a3a3a] hover:text-fg"
    >
      <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d={dir < 0 ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
