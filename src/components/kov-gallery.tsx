"use client";

import Image from "next/image";
import { useId, useState } from "react";

type Shot = { id: string; label: string; alt: string };

/** Kov screenshots inside a window frame, one tab per screenshot. */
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
    <div className="overflow-hidden rounded-xl border border-[#7E36B8]/30 bg-[#07060f] shadow-[0_30px_80px_-30px_rgb(126_54_184/0.55)]">
      <div className="flex items-center gap-4 border-b border-[#7E36B8]/20 px-4 py-2.5">
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#DCD5F6]/20" />
          <span className="size-2.5 rounded-full bg-[#DCD5F6]/20" />
          <span className="size-2.5 rounded-full bg-[#DCD5F6]/20" />
        </div>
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
                i === active ? "bg-[#7E36B8]/25 text-[#F3EEFF]" : "text-[#DCD5F6]/60 hover:text-[#DCD5F6]"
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
        className="relative aspect-[16/10]"
      >
        {shots.map((shot, i) => (
          <Image
            key={shot.id}
            src={`/kov/${shot.id}.jpg`}
            alt={i === active ? shot.alt : ""}
            aria-hidden={i !== active}
            fill
            sizes="(min-width: 896px) 816px, 100vw"
            className={`object-cover object-top-left transition-opacity duration-300 motion-reduce:transition-none ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
