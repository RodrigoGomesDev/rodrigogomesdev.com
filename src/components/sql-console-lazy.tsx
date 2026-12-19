"use client";

import { useEffect, useRef, useState } from "react";
import type { Content, Locale, ProjectPage } from "@/content";

export type ConsoleProps = {
  lang: Locale;
  strings: Content["projects"]["page"]["console"];
  examples: NonNullable<ProjectPage["examples"]>;
};

type ConsoleComponent = (props: ConsoleProps) => React.ReactNode;

/**
 * Placeholder for the tinysql console. The engine and the console are only downloaded
 * when the placeholder gets close to the viewport or the visitor interacts with it.
 */
export function SqlConsoleLazy(props: ConsoleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [Console, setConsole] = useState<ConsoleComponent | null>(null);
  const [loading, setLoading] = useState(false);
  const started = useRef(false);

  function load() {
    if (started.current) return;
    started.current = true;
    setLoading(true);
    import("./sql-console").then((mod) => setConsole(() => mod.default));
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          // Wait for an idle moment so loading never competes with the page itself.
          const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
          idle(() => load());
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (Console) return <Console {...props} />;

  const first = props.examples[0];
  return (
    <div
      ref={ref}
      onPointerEnter={load}
      onFocus={load}
      className="overflow-hidden rounded-2xl border border-line bg-surface/80 font-mono [font-variant-ligatures:none] backdrop-blur-sm"
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
        {props.examples.map((ex) => (
          <span key={ex.title} className="rounded-md border border-line px-2.5 py-1 text-[11px] text-muted">
            {ex.title}
          </span>
        ))}
      </div>
      <pre className="bg-bg/60 px-4 py-3 text-[13px] leading-relaxed text-soft">{first?.sql}</pre>
      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2">
        <p className="text-[11px] text-muted" aria-live="polite">
          {loading ? props.strings.loading : ""}
        </p>
        <button type="button" onClick={load} className="rounded-md border border-line px-3 py-1 text-xs text-soft hover:text-fg">
          {props.strings.load}
        </button>
      </div>
    </div>
  );
}
