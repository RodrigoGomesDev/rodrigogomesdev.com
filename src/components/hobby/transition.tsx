"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef } from "react";

type Open = (href: string) => void;
const OpenContext = createContext<Open>(() => {});

/** Opens a page cross-fading from what is on screen, once that page has rendered. */
export const usePageFade = () => useContext(OpenContext);

/** Lives in the layout because it has to outlast the page being left. Browsers without view transitions just change pages. */
export function PageFade({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const pending = useRef<{ href: string; done: () => void } | null>(null);

  useEffect(() => {
    const p = pending.current;
    // no requestAnimationFrame here: inside a view transition the browser holds frames back until this resolves
    if (p && pathname === p.href) {
      pending.current = null;
      setTimeout(p.done, 30);
    }
  }, [pathname]);

  const open = useCallback<Open>(
    (href) => {
      if (!document.startViewTransition) return router.push(href);
      document.startViewTransition(
        () =>
          new Promise<void>((done) => {
            const giveUp = setTimeout(done, 3000);
            pending.current = { href, done: () => (clearTimeout(giveUp), done()) };
            router.push(href);
          }),
      );
    },
    [router],
  );

  return <OpenContext.Provider value={open}>{children}</OpenContext.Provider>;
}
