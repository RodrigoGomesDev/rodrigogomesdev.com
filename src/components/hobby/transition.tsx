"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef } from "react";

type Open = (href: string) => Promise<void>;
const OpenContext = createContext<Open>(async () => {});

/**
 * Opens a project's page out of what is on screen: whatever carries the same view-transition-name on both sides moves
 * from one place to the other (globals.css names the page's side). Resolves when the movement is over.
 */
export const usePageMorph = () => useContext(OpenContext);

/** The pictures at the top of the new page, so it does not move into place half empty; never for long. */
const pictures = () =>
  Promise.race([
    Promise.all(
      [...document.querySelectorAll<HTMLImageElement>(".hobby-page section img")]
        .filter((i) => i.checkVisibility())
        .map((i) => {
          // a lazy one would not even start while the browser holds the frame still
          i.loading = "eager";
          return i.decode().catch(() => {});
        }),
    ),
    new Promise((done) => setTimeout(done, 350)),
  ]);

/** Lives in the layout because it has to outlast the page being left. Browsers without view transitions just change pages. */
export function PageMorph({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const pending = useRef<{ href: string; done: () => void } | null>(null);

  useEffect(() => {
    const p = pending.current;
    // no requestAnimationFrame here: inside a view transition the browser holds frames back until this resolves
    if (p && pathname === p.href) {
      pending.current = null;
      setTimeout(() => void pictures().then(p.done), 30);
    }
  }, [pathname]);

  const open = useCallback<Open>(
    async (href) => {
      if (!document.startViewTransition) return router.push(href);
      const root = document.documentElement;
      root.classList.add("hobby-opening");
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((done) => {
            const giveUp = setTimeout(done, 3000);
            pending.current = { href, done: () => (clearTimeout(giveUp), done()) };
            router.push(href);
          }),
      );
      await transition.finished.catch(() => {});
      root.classList.remove("hobby-opening");
    },
    [router],
  );

  return <OpenContext.Provider value={open}>{children}</OpenContext.Provider>;
}
