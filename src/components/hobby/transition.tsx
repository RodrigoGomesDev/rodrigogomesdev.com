"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { SmartLink } from "@/components/ui";
import { effectFor, type HobbyEffect } from "./transition-effects";

type Go = (href: string, effect: HobbyEffect, origin: { x: number; y: number }) => boolean;
const GoContext = createContext<Go | null>(null);

/**
 * Plays a hobby project's own animation when someone opens its page from the hobby page (effects in
 * transition-effects.ts). People who asked for less motion, and browsers without view transitions for the effects that
 * need one, just change pages.
 */
export function HobbyTransitions({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const fx = useRef<HTMLDivElement>(null);
  const pending = useRef<{ href: string; done: () => void } | null>(null);
  const running = useRef(false);

  useEffect(() => {
    const p = pending.current;
    // no requestAnimationFrame here: inside a view transition the browser holds frames back until this resolves
    if (p && pathname === p.href) {
      pending.current = null;
      setTimeout(p.done, 30);
    }
  }, [pathname]);

  /** Navigates and resolves once the new page has rendered (or after 3 s, whatever happens). */
  const navigate = useCallback(
    (href: string) =>
      new Promise<void>((done) => {
        const giveUp = setTimeout(done, 3000);
        pending.current = { href, done: () => (clearTimeout(giveUp), done()) };
        router.push(href);
      }),
    [router],
  );

  const go = useCallback<Go>(
    (href, effect, origin) => {
      const layer = fx.current;
      if (!layer || running.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
      if (effect.kind === "swap" && !document.startViewTransition) return false;
      running.current = true;
      const end = () => {
        layer.replaceChildren();
        document.documentElement.classList.remove("hobby-vt");
        running.current = false;
      };

      if (effect.kind === "cover") {
        const ink = effect.start(layer);
        ink.cover().then(() => navigate(href)).then(ink.reveal).finally(end);
        return true;
      }

      const root = document.documentElement;
      root.classList.add("hobby-vt");
      let play = () => 0;
      const vt = document.startViewTransition(async () => {
        await navigate(href);
        play = effect.build(layer, origin);
      });
      vt.ready.then(() => play()).catch(() => {});
      vt.finished.finally(end);
      return true;
    },
    [navigate],
  );

  return (
    <GoContext.Provider value={go}>
      {children}
      <div ref={fx} aria-hidden className="hobby-fx" />
    </GoContext.Provider>
  );
}

/** The link from a hobby scene to the project's page, with the project's animation. */
export function HobbyLink({ href, slug, className, children }: { href: string; slug: string; className?: string; children: React.ReactNode }) {
  const go = useContext(GoContext);
  const router = useRouter();
  const effect = effectFor[slug];
  // the page is fetched ahead, so the animation never waits on the network
  useEffect(() => router.prefetch(href), [router, href]);
  return (
    <Link
      href={href}
      className={className}
      onClick={(e) => {
        if (!go || !effect || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        let { clientX: x, clientY: y } = e;
        if (!x && !y) {
          const r = e.currentTarget.getBoundingClientRect();
          x = r.left + r.width / 2;
          y = r.top + r.height / 2;
        }
        if (go(href, effect, { x, y })) e.preventDefault();
      }}
    >
      {children}
    </Link>
  );
}

/** A scene's link: the one to the project's page animates, the others are plain. */
export function SceneLink({ href, details, slug, className, children }: { href: string; details?: string; slug: string; className?: string; children: React.ReactNode }) {
  if (href === details) return <HobbyLink href={href} slug={slug} className={className}>{children}</HobbyLink>;
  return <SmartLink href={href} className={className}>{children}</SmartLink>;
}
