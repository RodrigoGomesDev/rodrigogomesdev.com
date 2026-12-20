"use client";

import { useId, useState, type ReactNode } from "react";

type Shot = { id: string; label: string; node: ReactNode };

/** Kov screens, one tab per screen. Each screen draws its own window. */
export function KovGallery({ shots }: { shots: Shot[] }) {
  const [active, setActive] = useState(0);
  const base = useId();

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + shots.length) % shots.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface/80 backdrop-blur-sm">
      <div className="flex items-center border-b border-line px-3 py-2.5">
        <div role="tablist" aria-label="Kov" onKeyDown={onKeyDown} className="flex gap-1 overflow-x-auto">
          {shots.map((shot, i) => (
            <button
              key={shot.id}
              id={`${base}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                i === active ? "bg-fg/10 text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {shot.label}
            </button>
          ))}
        </div>
      </div>
      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${active}`}
        className="p-3 sm:p-5"
      >
        <div className="grid grid-cols-1">
          {shots.map((shot, i) => (
            <div
              key={shot.id}
              aria-hidden={i !== active}
              className={`[grid-area:1/1] transition-opacity duration-300 motion-reduce:transition-none ${
                i === active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {shot.node}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
