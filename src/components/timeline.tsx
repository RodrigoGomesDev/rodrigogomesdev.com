"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Geometry = { top: number; centers: number[] };

/**
 * Experience list with a vertical line through the company logos. The bright part of
 * the line draws itself down to the job under the pointer (or holding focus), and that
 * job's logo goes from grayscale to color. On devices without hover the line is drawn
 * in full and every logo is in color.
 *
 * Children are server-rendered <li data-job> items, each with one [data-node] logo.
 */
export function Timeline({ children }: { children: React.ReactNode }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [geo, setGeo] = useState<Geometry>({ top: 0, centers: [] });
  const [active, setActive] = useState<number | null>(null);

  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const origin = list.getBoundingClientRect().top;
    const centers = Array.from(list.querySelectorAll<HTMLElement>("[data-node]"), (node) => {
      const r = node.getBoundingClientRect();
      return r.top - origin + r.height / 2;
    });
    setGeo({ top: centers[0] ?? 0, centers });
  }, []);

  useEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (listRef.current) observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [measure]);

  // Mark the active job on the DOM; React does not render this attribute, so no conflict.
  useEffect(() => {
    listRef.current?.querySelectorAll<HTMLElement>("[data-job]").forEach((li, i) => {
      if (i === active) li.dataset.active = "";
      else delete li.dataset.active;
    });
  }, [active]);

  const indexOf = (target: EventTarget | null) => {
    const li = (target as HTMLElement | null)?.closest?.("[data-job]");
    if (!li || !listRef.current) return null;
    return Array.from(listRef.current.querySelectorAll("[data-job]")).indexOf(li);
  };

  const full = geo.centers.length ? geo.centers[geo.centers.length - 1] - geo.top : 0;
  const drawn = active !== null && geo.centers[active] !== undefined ? geo.centers[active] - geo.top : 0;

  return (
    <div className="relative">
      <div aria-hidden className="absolute left-5 w-px -translate-x-1/2 bg-line sm:left-7" style={{ top: geo.top, height: full }} />
      <div
        aria-hidden
        className="absolute left-5 w-px -translate-x-1/2 bg-gradient-to-b from-[#3a3a3a] to-[#d0d0d0] transition-[height] duration-500 ease-out motion-reduce:transition-none sm:left-7 [@media(hover:none)]:!h-[var(--full)]"
        style={{ top: geo.top, height: drawn, "--full": `${full}px` } as React.CSSProperties}
      />
      <ol
        ref={listRef}
        className="relative space-y-12"
        onPointerOver={(e) => {
          if (e.pointerType === "mouse") setActive(indexOf(e.target));
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && !listRef.current?.contains(document.activeElement)) setActive(null);
        }}
        onFocus={(e) => setActive(indexOf(e.target))}
        onBlur={(e) => {
          if (!listRef.current?.contains(e.relatedTarget as Node | null)) setActive(null);
        }}
      >
        {children}
      </ol>
    </div>
  );
}
