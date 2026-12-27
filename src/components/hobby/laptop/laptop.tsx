"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePageFade } from "../transition";
import { easeInOut, effects, tween, type Effect } from "./effects";
import { cameraTransform, SCREEN, screenTransform, WORLD, type Quad } from "./geometry";
import bezel from "../../../../public/hobby/laptop/bezel.webp";
import body from "../../../../public/hobby/laptop/body.webp";
import "./laptop.css";

const HOLD_MS = 4200;
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const slidesOf = (screen: HTMLElement) => [...screen.querySelectorAll<HTMLElement>("[data-slide]")];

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

type Stop = { name: string; href: string };

/**
 * A laptop on a black desk, whose screen goes through the hobby projects. Clicking it turns the camera to the screen, gets close until
 * it fills the window, and opens that project's page. The slides are the children, in the same order as the stops.
 */
export function HobbyLaptop({ stops, openLabel, children }: { stops: Stop[]; openLabel: string; children: React.ReactNode }) {
  const router = useRouter();
  const openPage = usePageFade();
  const [index, setIndex] = useState(0);
  const at = useRef(0);
  const busy = useRef<Promise<void> | null>(null);
  const zooming = useRef(false);
  const alive = useRef(true);
  const restartClock = useRef(() => {});

  const stage = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLAnchorElement>(null);
  const inkCanvas = useRef<HTMLCanvasElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const drop = useRef<HTMLDivElement>(null);
  const rings = useRef<HTMLDivElement>(null);

  const show = useCallback((to: number) => {
    const el = screen.current;
    if (!el || busy.current || zooming.current || to === at.current) return busy.current;
    const slides = slidesOf(el);
    const from = slides[at.current], next = slides[to];
    at.current = to;
    setIndex(to);
    deal(next);
    const effect = calm() ? "fade" : (next.dataset.effect as Effect);
    const parts = { screen: el, ink: inkCanvas.current!, band: band.current!, drop: drop.current!, rings: [...rings.current!.children] as HTMLElement[] };
    busy.current = loaded(next)
      .then(() => effects[effect](parts, from, next))
      .finally(() => (busy.current = null));
    return busy.current;
  }, []);

  /** Back to how it is drawn: after a zoom, or when the page is put away with the camera still close. */
  const rest = useCallback(() => {
    zooming.current = false;
    for (const el of [world.current, rig.current, backdrop.current]) el?.removeAttribute("style");
    stage.current?.removeAttribute("style");
    stage.current?.removeAttribute("data-zooming");
    for (const el of stage.current?.querySelectorAll<HTMLElement>("[data-away]") ?? []) el.style.opacity = "";
  }, []);

  // Next keeps this page alive while another one is shown, so it has to be put back before it is hidden.
  useLayoutEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      rest();
    };
  }, [rest]);

  useEffect(() => {
    for (const { href } of stops) router.prefetch(href);
  }, [router, stops]);

  // The screen moves on by itself while it is in sight and nobody is using it.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let seen = false;
    const tick = () => {
      clearTimeout(timer);
      timer = setTimeout(async () => {
        if (seen && !document.hidden && !screen.current?.matches(":focus-visible")) await show((at.current + 1) % stops.length);
        if (alive.current) tick();
      }, HOLD_MS);
    };
    const watch = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.3 });
    watch.observe(stage.current!);
    restartClock.current = tick;
    tick();
    return () => {
      clearTimeout(timer);
      watch.disconnect();
    };
  }, [show, stops.length]);

  async function zoom(e: React.MouseEvent) {
    // new tab, or less motion: the link does what links do
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || calm()) return;
    e.preventDefault();
    if (zooming.current) return;
    zooming.current = true;
    await busy.current;
    const box = stage.current!;
    const { left, top, width } = world.current!.getBoundingClientRect();
    const scale = width / WORLD.w;
    // the window, or its width on a phone held upright, in the screen's own proportion
    const vw = document.documentElement.clientWidth, vh = innerHeight, ratio = SCREEN.w / SCREEN.h;
    const w = vw > vh ? Math.max(vw, vh * ratio) : vw, h = w / ratio;
    const x = (vw - w) / 2, y = (vh - h) / 2;
    const full = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([px, py]) => [(px - left) / scale, (py - top) / scale]) as Quad;

    // fixed while it grows, so the page never gains scrollbars
    box.style.containerType = "normal";
    box.style.zIndex = "50";
    box.setAttribute("data-zooming", "");
    Object.assign(world.current!.style, { position: "fixed", left: `${left}px`, top: `${top}px`, right: "auto", bottom: "auto", transformOrigin: "0 0", transform: `scale(${scale})` });
    backdrop.current!.style.background = slidesOf(screen.current!)[at.current].dataset.ground!;
    const fading = box.querySelectorAll<HTMLElement>("[data-away]");
    await tween(1050, (t) => {
      rig.current!.style.transform = cameraTransform(t, full);
      backdrop.current!.style.opacity = String(t);
      for (const el of fading) el.style.opacity = String(1 - Math.min(1, Math.max(0, (t - 0.62) / 0.36)));
    }, easeInOut);
    if (alive.current) openPage(stops[at.current].href);
  }

  return (
    <div ref={stage} className="lap-stage">
      <div ref={backdrop} aria-hidden className="lap-backdrop" />
      <div ref={world} className="lap-world">
        <div ref={rig} className="lap-rig">
          {/*
           * The desk runs past the picture's box, as far as the window goes. Its edges follow the laptop's own
           * perspective: the far one closes in with the hinge, the near one with the front of the base.
           */}
          <svg data-away aria-hidden viewBox={`0 0 ${WORLD.w} ${WORLD.h}`} className="lap-desk">
            <defs>
              <linearGradient id="lap-top" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#151517" />
                <stop offset="1" stopColor="#0b0b0c" />
              </linearGradient>
              <radialGradient id="lap-light">
                <stop offset="0" stopColor="#fff" stopOpacity="0.07" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path d="M-1600 727 2900 808V1138L-1600 874Z" fill="url(#lap-top)" />
            <path d="M-1600 874 2900 1138V1196L-1600 926Z" fill="#09090a" />
            <path d="M-1600 727 2900 808" className="lap-edge" />
            <path d="M-1600 874 2900 1138" className="lap-edge" />
            <ellipse cx="800" cy="925" rx="800" ry="120" transform="rotate(3 800 925)" fill="url(#lap-light)" />
          </svg>
          <svg data-away aria-hidden viewBox={`0 0 ${WORLD.w} ${WORLD.h}`} className="lap-shadow">
            <path d="M70 952 645 980 1110 1000 1420 962 1535 936" />
          </svg>
          <div data-away className="lap-picture">
            <Image src={body} alt="" sizes="(min-width: 1200px) 1150px, 100vw" preload />
          </div>
          <Link
            ref={screen}
            href={stops[index].href}
            prefetch={false}
            aria-label={`${openLabel} ${stops[index].name}`}
            onClick={zoom}
            onPointerEnter={() => restartClock.current()}
            className="lap-screen"
            style={{ width: SCREEN.w, height: SCREEN.h, transform: screenTransform }}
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
              <div data-away className="lap-glare" />
              <div className="lap-focus" />
            </div>
          </Link>
          <div data-away className="lap-picture lap-bezel">
            <Image src={bezel} alt="" sizes="(min-width: 1200px) 1150px, 100vw" loading="eager" />
          </div>
        </div>
      </div>
      {/* every project stays reachable without waiting for its turn on the screen */}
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
