"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

const DURATION = 520;
const GLYPHS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/\\";

// We write to the text node React already owns (never replace it), so when the new
// locale renders, React updates that same node and the DOM stays consistent.
type Target = { node: Text; from: string; to: string; reveal: number[] };

/**
 * PT/EN toggle. It stays a real link (SEO, middle-click, no JS), but a plain click first
 * scrambles every visible [data-scramble-to] text into the other language, character by
 * character, then navigates to the real localized route. Skipped under reduced motion.
 */
export function LanguageSwitch({ href, lang, children }: { href: string; lang: string; children: React.ReactNode }) {
  const router = useRouter();
  const busy = useRef(false);
  const scrambled = useRef<Target[]>([]);

  // Next keeps the previous route mounted but hidden (Activity), so when this page is
  // hidden or unmounted, give React's text nodes back the text React believes they hold.
  useLayoutEffect(
    () => () => {
      for (const { node, from } of scrambled.current) node.nodeValue = from;
      scrambled.current = [];
      busy.current = false;
    },
    [],
  );


  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    if (busy.current) return;
    router.prefetch(href);
    busy.current = true;

    const targets: Target[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("[data-scramble-to]")) {
      const rect = el.getBoundingClientRect();
      const node = el.firstChild;
      if (!(node instanceof Text) || rect.bottom < 0 || rect.top > window.innerHeight || rect.width === 0) continue;
      const from = node.nodeValue ?? "";
      const to = el.dataset.scrambleTo ?? "";
      const len = Math.max(from.length, to.length);
      // Each position settles at its own time: left to right, with jitter.
      const reveal = Array.from({ length: len }, (_, i) => (0.15 + 0.6 * (i / Math.max(1, len)) + 0.25 * Math.random()) * DURATION);
      targets.push({ node, from, to, reveal });
    }

    scrambled.current = targets;
    const start = performance.now();
    function frame(now: number) {
      const t = now - start;
      for (const { node, from, to, reveal } of targets) {
        let out = "";
        for (let i = 0; i < reveal.length; i++) {
          if (t >= reveal[i]) out += to[i] ?? "";
          else {
            const ch = from[i] ?? to[i] ?? "";
            out += ch === " " || ch === "" ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
          }
        }
        node.nodeValue = out;
      }
      if (t < DURATION) requestAnimationFrame(frame);
      else {
        for (const { node, to } of targets) node.nodeValue = to;
        router.push(href, { scroll: false });
      }
    }
    requestAnimationFrame(frame);
  }

  return (
    <a
      href={href}
      hrefLang={lang}
      lang={lang}
      onClick={onClick}
      // Prefetch on intent rather than on load, so it never competes with hydration.
      onPointerEnter={() => router.prefetch(href)}
      onFocus={() => router.prefetch(href)}
      className="rounded-full border border-line px-3 py-1 text-sm text-muted transition-colors hover:border-fg/40 hover:text-fg"
    >
      {children}
    </a>
  );
}
