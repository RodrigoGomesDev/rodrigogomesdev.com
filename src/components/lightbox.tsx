"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/*
 * A lightbox for pictures on the page. A picture grows out of the spot it sits in to fill the
 * screen; there it zooms (click, pinch, ctrl + wheel, + and -) and pans (drag, wheel), and the
 * arrows or a swipe move to the next one. Closing shrinks it back into place. Without JavaScript
 * each picture is a plain link to its file.
 */

export type LightboxItem = { id: string; src: string; width: number; height: number; alt: string; label?: string };
export type LightboxStrings = { open: string; close: string; prev: string; next: string; zoom: string; hint: string; touchHint: string };

const EVENT = "lightbox:open";
type OpenDetail = { group: string; index: number };

const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const CLICK_ZOOM = 2.2;
const MAX_ZOOM = 4;

const thumbOf = (group: string, index: number) =>
  document.querySelector<HTMLImageElement>(`[data-lightbox="${group}:${index}"] img`);

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A picture that opens in the lightbox of its group. */
export function LightboxThumb({
  group,
  index,
  item,
  sizes,
  title,
  priority,
}: {
  group: string;
  index: number;
  item: LightboxItem;
  sizes: string;
  title: string;
  priority?: boolean;
}) {
  return (
    <figure className="break-inside-avoid">
      <a
        href={item.src}
        title={title}
        data-lightbox={`${group}:${index}`}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          window.dispatchEvent(new CustomEvent<OpenDetail>(EVENT, { detail: { group, index } }));
        }}
        className="group block cursor-zoom-in overflow-hidden rounded-xl border border-line transition-colors hover:border-fg/30"
      >
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transition-none"
        />
      </a>
      {item.label && <figcaption className="mt-2.5 font-mono text-[11px] text-muted">{item.label}</figcaption>}
    </figure>
  );
}

type Shown = { index: number; placeholder: string; entry: "open" | "next" | "prev" };

export function Lightbox({ group, items, strings }: { group: string; items: LightboxItem[]; strings: LightboxStrings }) {
  const [shown, setShown] = useState<Shown | null>(null);

  const backdrop = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const full = useRef<HTMLImageElement>(null);
  const chrome = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  // Where the picture sits when it fits the screen, and the zoom and pan on top of that.
  const fit = useRef({ left: 0, top: 0, width: 0, height: 0 });
  const view = useRef({ s: 1, tx: 0, ty: 0 });
  const closing = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ moved: 0, swipe: 0, pinch: 0, startX: 0, startY: 0 });

  const index = shown?.index ?? null;

  const show = useCallback(
    (i: number, entry: Shown["entry"]) => {
      const thumb = thumbOf(group, i);
      setShown({ index: i, placeholder: thumb?.currentSrc ?? "", entry });
    },
    [group],
  );

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<OpenDetail>).detail;
      if (d.group !== group || closing.current) return;
      returnFocus.current = document.activeElement as HTMLElement | null;
      show(d.index, "open");
    };
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, [group, show]);

  /** Writes the zoom and pan to the picture, gliding there when `animate`. */
  const apply = useCallback((animate: boolean) => {
    const el = frame.current;
    if (!el) return;
    const { s, tx, ty } = view.current;
    el.style.transition = animate && !reducedMotion() ? `transform 320ms ${EASE}` : "none";
    el.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
    el.style.cursor = s > 1.01 ? "grab" : "zoom-in";
  }, []);

  /** Keeps a zoomed picture over the screen: centred on an axis where it is smaller, no gaps where it is larger. */
  const clamp = useCallback(() => {
    const v = view.current;
    const f = fit.current;
    const axis = (pos: number, size: number, screen: number, t: number) => {
      const shown = size * v.s;
      if (shown <= screen) return (screen - shown) / 2 - pos;
      return Math.min(-pos, Math.max(screen - shown - pos, t));
    };
    if (v.s <= 1) {
      v.tx = 0;
      v.ty = 0;
      return;
    }
    v.tx = axis(f.left, f.width, window.innerWidth, v.tx);
    v.ty = axis(f.top, f.height, window.innerHeight, v.ty);
  }, []);

  const maxZoom = useCallback(() => {
    const natural = full.current?.naturalWidth || 0;
    const native = natural / (window.devicePixelRatio || 1) / (fit.current.width || 1);
    return Math.min(MAX_ZOOM, Math.max(CLICK_ZOOM, native * 1.5));
  }, []);

  /** Zooms to `s`, keeping the screen point (px, py) still. */
  const zoomTo = useCallback(
    (s: number, px: number, py: number, animate: boolean) => {
      const v = view.current;
      const f = fit.current;
      const next = Math.min(maxZoom(), Math.max(1, s));
      const lx = (px - f.left - v.tx) / v.s;
      const ly = (py - f.top - v.ty) / v.s;
      v.tx = px - f.left - lx * next;
      v.ty = py - f.top - ly * next;
      v.s = next;
      clamp();
      apply(animate);
    },
    [apply, clamp, maxZoom],
  );

  /** Fits the picture to the screen, leaving room for the bar above and the hint below. */
  const layout = useCallback(() => {
    if (index === null || !frame.current) return;
    const item = items[index];
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const side = vw < 640 ? 12 : 72;
    const top = vw < 640 ? 64 : 72;
    const bottom = vw < 640 ? 56 : 64;
    const k = Math.min((vw - side * 2) / item.width, (vh - top - bottom) / item.height, 1);
    const width = item.width * k;
    const height = item.height * k;
    fit.current = { left: (vw - width) / 2, top: top + (vh - top - bottom - height) / 2, width, height };
    const st = frame.current.style;
    st.left = `${fit.current.left}px`;
    st.top = `${fit.current.top}px`;
    st.width = `${width}px`;
    st.height = `${height}px`;
  }, [index, items]);

  // A new picture: place it, then grow it out of its thumbnail, or slide it in from the side.
  useLayoutEffect(() => {
    if (!shown || !frame.current) return;
    view.current = { s: 1, tx: 0, ty: 0 };
    layout();
    apply(false);
    const img = full.current;
    if (img) img.style.opacity = img.complete && img.naturalWidth ? "1" : "0";

    if (reducedMotion()) return;
    const f = fit.current;
    if (shown.entry === "open") {
      const r = thumbOf(group, shown.index)?.getBoundingClientRect();
      if (r && r.width) {
        frame.current.animate(
          [
            { transform: `translate(${r.left - f.left}px, ${r.top - f.top}px) scale(${r.width / f.width})`, borderRadius: "12px" },
            { transform: "translate(0px, 0px) scale(1)", borderRadius: "16px" },
          ],
          { duration: 480, easing: EASE },
        );
      }
      backdrop.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: "ease-out" });
      chrome.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 180, easing: "ease-out", fill: "backwards" });
    } else {
      const dir = shown.entry === "next" ? 1 : -1;
      frame.current.animate(
        [
          { transform: `translate(${dir * 48}px, 0px) scale(0.98)`, opacity: 0 },
          { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
        ],
        { duration: 320, easing: EASE },
      );
    }
  }, [shown, group, layout, apply]);

  const close = useCallback(() => {
    if (index === null || closing.current) return;
    closing.current = true;
    const done = () => {
      closing.current = false;
      setShown(null);
      returnFocus.current?.focus({ preventScroll: true });
    };
    const el = frame.current;
    if (!el || reducedMotion()) return done();
    const f = fit.current;
    const { s, tx, ty } = view.current;
    const r = thumbOf(group, index)?.getBoundingClientRect();
    const visible = r && r.width && r.bottom > 0 && r.top < window.innerHeight;
    el.style.transition = "none";
    const from = `translate(${tx}px, ${ty}px) scale(${s})`;
    const anim = visible
      ? el.animate(
          [
            { transform: from, borderRadius: "16px" },
            { transform: `translate(${r.left - f.left}px, ${r.top - f.top}px) scale(${r.width / f.width})`, borderRadius: "12px" },
          ],
          { duration: 380, easing: EASE, fill: "forwards" },
        )
      : el.animate([{ transform: from, opacity: 1 }, { transform: `${from} scale(0.94)`, opacity: 0 }], { duration: 240, easing: EASE, fill: "forwards" });
    backdrop.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 340, easing: "ease-in", fill: "forwards" });
    chrome.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" });
    anim.onfinish = done;
  }, [group, index]);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index === null || items.length < 2 || closing.current) return;
      show((index + dir + items.length) % items.length, dir > 0 ? "next" : "prev");
    },
    [index, items.length, show],
  );

  const toggleZoom = useCallback(
    (px: number, py: number) => {
      if (view.current.s > 1.01) {
        view.current = { s: 1, tx: 0, ty: 0 };
        apply(true);
      } else zoomTo(CLICK_ZOOM, px, py, true);
    },
    [apply, zoomTo],
  );

  // While open: no page scroll, keys, wheel and resize.
  const open = index !== null;
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const gap = window.innerWidth - html.clientWidth;
    const prev = { overflow: html.style.overflow, padding: html.style.paddingRight };
    html.style.overflow = "hidden";
    if (gap > 0) html.style.paddingRight = `${gap}px`;
    closeButton.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "+" || e.key === "=") zoomTo(view.current.s * 1.5, cx, cy, true);
      else if (e.key === "-") zoomTo(view.current.s / 1.5, cx, cy, true);
      else if (e.key === "0") zoomTo(1, cx, cy, true);
      else if (e.key === "Tab") {
        // Keep focus on the lightbox's own controls.
        const items = [...(dialog.current?.querySelectorAll<HTMLElement>("button") ?? [])];
        if (!items.length) return;
        const i = items.indexOf(document.activeElement as HTMLElement);
        const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === items.length - 1 ? 0 : i + 1;
        e.preventDefault();
        items[next].focus();
        return;
      } else return;
      e.preventDefault();
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const v = view.current;
      if (e.ctrlKey) zoomTo(v.s * Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY, false);
      else if (v.s > 1.01) {
        v.tx -= e.deltaX;
        v.ty -= e.deltaY;
        clamp();
        apply(false);
      }
    };
    const onResize = () => {
      layout();
      view.current = { s: 1, tx: 0, ty: 0 };
      apply(false);
    };
    const node = dialog.current;
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    node?.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      html.style.overflow = prev.overflow;
      html.style.paddingRight = prev.padding;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      node?.removeEventListener("wheel", onWheel);
    };
  }, [open, close, step, zoomTo, clamp, apply, layout]);

  // Drag to pan, pinch to zoom, tap to zoom in or out, swipe sideways to change picture.
  const onPointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (pointers.current.size === 1) {
      g.moved = 0;
      g.swipe = 0;
      g.startX = e.clientX;
      g.startY = e.clientY;
    }
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      g.pinch = Math.hypot(a.x - b.x, a.y - b.y);
    }
    if (frame.current) frame.current.style.cursor = view.current.s > 1.01 ? "grabbing" : "zoom-in";
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const last = pointers.current.get(e.pointerId);
    if (!last) return;
    const dx = e.clientX - last.x;
    const dy = e.clientY - last.y;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    g.moved += Math.abs(dx) + Math.abs(dy);
    const v = view.current;

    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (g.pinch > 0) zoomTo(v.s * (dist / g.pinch), (a.x + b.x) / 2, (a.y + b.y) / 2, false);
      g.pinch = dist;
      return;
    }
    if (v.s > 1.01) {
      v.tx += dx;
      v.ty += dy;
      clamp();
      apply(false);
    } else if (items.length > 1) {
      // Not zoomed: the picture follows the finger sideways, as a hint of the swipe.
      g.swipe = e.clientX - g.startX;
      if (frame.current) {
        frame.current.style.transition = "none";
        frame.current.style.transform = `translate(${g.swipe * 0.6}px, 0px)`;
      }
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.delete(e.pointerId);
    const g = gesture.current;
    if (pointers.current.size > 0) return;
    g.pinch = 0;
    if (e.type === "pointercancel") {
      apply(true);
      return;
    }
    if (g.moved < 6) toggleZoom(e.clientX, e.clientY);
    else if (view.current.s <= 1.01 && Math.abs(g.swipe) > 60) step(g.swipe < 0 ? 1 : -1);
    else apply(true);
    g.swipe = 0;
  };

  if (!shown) return null;
  const item = items[shown.index];

  const button =
    "pointer-events-auto flex size-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white/80 backdrop-blur-md transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/50";

  return (
    <div ref={dialog} role="dialog" aria-modal="true" aria-label={item.label ?? item.alt} className="fixed inset-0 z-[60] touch-none select-none">
      <div ref={backdrop} onClick={close} className="absolute inset-0 bg-[#050505]/92 backdrop-blur-md" />

      <div
        ref={frame}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="absolute origin-top-left overflow-hidden rounded-2xl shadow-[0_30px_120px_rgba(0,0,0,0.6)]"
      >
        {/* The thumbnail already loaded, shown while the full file arrives. */}
        {shown.placeholder && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={shown.placeholder} alt="" aria-hidden draggable={false} className="absolute inset-0 size-full" />
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={item.src}
          ref={full}
          src={item.src}
          alt={item.alt}
          draggable={false}
          onLoad={(e) => (e.currentTarget.style.opacity = "1")}
          className="absolute inset-0 size-full transition-opacity duration-300"
        />
      </div>

      <div ref={chrome} className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 px-3 py-3 sm:px-5 sm:py-4">
          <p className="min-w-0 truncate font-mono text-[11px] text-white/70">
            <span className="text-white/40">
              {String(shown.index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            {item.label && <span className="ml-3">{item.label}</span>}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label={strings.zoom}
              onClick={() => toggleZoom(window.innerWidth / 2, window.innerHeight / 2)}
              className={button}
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5M8.5 11h5M11 8.5v5" />
              </svg>
            </button>
            <button ref={closeButton} type="button" aria-label={strings.close} onClick={close} className={button}>
              <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>

        {items.length > 1 && (
          <>
            <button
              type="button"
              aria-label={strings.prev}
              onClick={() => step(-1)}
              className={`${button} absolute top-1/2 left-4 hidden -translate-y-1/2 sm:flex`}
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label={strings.next}
              onClick={() => step(1)}
              className={`${button} absolute top-1/2 right-4 hidden -translate-y-1/2 sm:flex`}
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.5 6l6 6-6 6" />
              </svg>
            </button>
          </>
        )}

        <p className="absolute inset-x-0 bottom-0 px-4 py-4 text-center font-mono text-[10px] text-white/45 sm:py-5">
          <span className="hidden pointer-fine:inline">{strings.hint}</span>
          <span className="pointer-fine:hidden">{strings.touchHint}</span>
        </p>
      </div>
    </div>
  );
}
