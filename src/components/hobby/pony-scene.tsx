"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SmartLink } from "@/components/ui";
import { HobbyLink } from "./transition";
import packs from "./pony-packs.json";
import type { SceneProps } from "./types";

const CARDS = [1, 2, 3, 4, 5, 6, 7];
const HOLD_MS = 4500;

const packSrc = (id: string) => `/hobby/pony/${id}.webp`;
const cardSrc = (id: string, n: number) => `/hobby/pony/${id}-${n}.webp`;

/** Waits for a pack's pictures, so its cards never slide out blank. */
const load = (id: string) =>
  Promise.all(
    [packSrc(id), ...CARDS.map((n) => cardSrc(id, n))].map((src) => {
      const img = new Image();
      img.src = src;
      return img.decode().catch(() => {});
    }),
  );
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

/** The game's table: sixteen packs, each with its own cards and colours. It deals them by itself until someone picks one. */
export function PonyScene({ project, href, labels }: SceneProps) {
  const t = labels.hobby.packs;
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(true);
  const [dir, setDir] = useState(1);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const [hover, setHover] = useState(false);
  const turn = useRef(0);
  const scene = useRef<HTMLElement>(null);
  const shelf = useRef<HTMLDivElement>(null);

  const show = useCallback(
    async (next: number, step = Math.sign(next - active) || 1) => {
      const mine = ++turn.current;
      const i = (next + packs.length) % packs.length;
      setOpen(false);
      await Promise.all([load(packs[i].id), wait(300)]);
      if (mine !== turn.current) return;
      setDir(step);
      setActive(i);
      await wait(260);
      if (mine === turn.current) setOpen(true);
    },
    [active],
  );

  const pick = (next: number, step?: number) => {
    setAuto(false);
    void show(next, step);
  };

  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    if (scene.current) watch.observe(scene.current);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !seen || hover || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => void show(active + 1, 1), HOLD_MS);
    return () => clearTimeout(timer);
  }, [auto, seen, hover, active, show]);

  // Keep the current pack in sight on narrow screens, without moving the page.
  useEffect(() => {
    const row = shelf.current;
    const el = row?.children[active] as HTMLElement | undefined;
    if (row && el) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  const Title = href ? "h2" : "h1";
  const pack = packs[active];
  const nameOf = (p: (typeof packs)[number]) => (p.series.startsWith("Série") ? `${p.title}, ${p.series.replace("Série", t.series)}` : p.title);
  const control = "grid size-11 cursor-pointer place-items-center rounded-full border-2 border-current transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

  return (
    <section
      ref={scene}
      aria-labelledby="pony-tcg"
      data-dark={pack.id === "bp3"}
      className="pony-scene relative isolate grid items-center overflow-hidden"
      style={{ "--sky": pack.sky, "--ink": pack.ink, "--dir": dir } as React.CSSProperties}
    >
      <div aria-hidden className="pony-rays" style={{ animationPlayState: seen ? "running" : "paused" }} />
      <div aria-hidden className="pony-ink" />
      <div aria-hidden className="pony-paper" />

      <div className="mx-auto w-full min-w-0 max-w-4xl px-5 pb-8 pt-6 md:pt-8">
        <div className="flex flex-col items-center gap-2 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="order-2 w-full md:order-1">
            <Title id="pony-tcg" className="font-[family-name:var(--font-fredoka)] text-5xl font-semibold leading-[0.95] tracking-tight md:text-[3.5rem]">
              {project.name}
            </Title>
            <p className="mt-5 text-lg leading-snug">{project.page?.lead}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 font-[family-name:var(--font-fredoka)] font-medium">
              <SmartLink href={project.demoUrl} className="rounded-full bg-[#c2257a] px-8 py-3 text-lg text-white shadow-[0_4px_0_#8a1455] transition-transform hover:-translate-y-0.5 active:translate-y-0.5">
                {project.demoLabel ?? labels.demo}
              </SmartLink>
              {href && (
                <HobbyLink href={href} slug={project.slug} className="py-1 underline decoration-2 underline-offset-[6px]">
                  {labels.details}
                </HobbyLink>
              )}
            </div>
          </div>

          <div
            role="img"
            aria-label={project.coverCaption}
            data-open={open}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
            onPointerLeave={() => setHover(false)}
            className="pony-fan order-1 md:order-2"
          >
            {/* Already sized for this spot, so they skip the image optimizer. */}
            {CARDS.map((n, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={n} src={cardSrc(pack.id, n)} alt="" width={300} height={420} draggable={false} className="pony-card" style={{ "--i": i } as React.CSSProperties} />
            ))}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={pack.id} src={packSrc(pack.id)} alt="" width={420} height={735} draggable={false} className="pony-pack" />
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 md:mt-6">
          <p aria-live={auto ? "off" : "polite"} className="font-[family-name:var(--font-fredoka)] text-lg font-semibold leading-tight max-[389px]:min-h-22">
            {nameOf(pack)}
            <span className="block text-sm font-medium">
              {pack.count} {t.cards}
            </span>
          </p>
          <div className="flex gap-2">
            <button type="button" aria-label={t.prev} onClick={() => pick(active - 1, -1)} className={control}>
              <svg aria-hidden viewBox="0 0 16 16" className="size-4"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" aria-label={auto ? t.pause : t.play} onClick={() => setAuto(!auto)} className={control}>
              <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-current">{auto ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 2.5v11l8.5-5.5z" />}</svg>
            </button>
            <button type="button" aria-label={t.next} onClick={() => pick(active + 1, 1)} className={control}>
              <svg aria-hidden viewBox="0 0 16 16" className="size-4"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>

        <div ref={shelf} role="group" aria-label={t.label} className="pony-shelf relative -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-2 pt-3">
          {packs.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-label={nameOf(p)}
              aria-pressed={i === active}
              onClick={() => pick(i)}
              className={`w-14 shrink-0 cursor-pointer rounded-sm transition-transform duration-200 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current md:w-auto md:min-w-0 md:flex-1 md:shrink ${i === active ? "-translate-y-1.5 outline-3 outline-offset-2 outline-current" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={packSrc(p.id)} alt="" width={420} height={735} loading="lazy" draggable={false} className="h-auto w-full" />
            </button>
          ))}
        </div>

        {href && <p className="mt-6 max-w-xl text-xs leading-relaxed">{project.page?.attribution?.text}</p>}
      </div>
    </section>
  );
}
