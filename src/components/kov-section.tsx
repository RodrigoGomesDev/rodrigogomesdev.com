import Image from "next/image";
import type { Content } from "@/content";
import { KovGallery } from "./kov-gallery";
import { KovLogo } from "./kov-logo";
import { Section } from "./ui";

export const kovRepo = "https://github.com/RodrigoGomesDev/t3code";

// Kov's palette, from its identity board.
const PALETTE = [{ hex: "#7E36B8" }, { hex: "#0B0917" }, { hex: "#DCD5F6" }, { hex: "#F36AFF" }];

const ICONS = ["padrao", "escuro", "roxo", "claro"];

/** The Kov showcase. It steps out of the site's graphite into Kov's own palette on purpose. */
export function KovSection({ k, to }: { k: Content["kov"]; to: string }) {
  return (
    <Section id="kov" title={k.title} to={to}>
      <div className="relative overflow-hidden rounded-3xl border border-[#7E36B8]/30 bg-[#0B0917] text-[#DCD5F6]">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(60%_60%_at_50%_0%,rgb(126_54_184/0.35),transparent)]" />

        <div className="relative aspect-[1440/700] max-h-72 w-full overflow-hidden">
          <Image
            src="/kov/keys.jpg"
            alt=""
            fill
            sizes="(min-width: 896px) 856px, 100vw"
            className="object-cover opacity-90"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#0B0917]/10 via-[#0B0917]/30 to-[#0B0917]" />
        </div>

        <div className="relative -mt-10 px-6 pb-10 sm:-mt-14 md:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F36AFF]">{k.kicker}</p>
          <KovLogo className="mt-3 h-10 w-auto text-[#F3EEFF] [--kov-mark:#9B6BF2] sm:h-12" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#E9E4FB]">{k.lead}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#DCD5F6]/70">{k.origin}</p>

          <div className="mt-10">
            <KovGallery shots={k.shots} />
          </div>

          <h3 className="mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-[#DCD5F6]/60">{k.builtTitle}</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {k.features.map((f) => (
              <li key={f.title} className="rounded-2xl border border-[#7E36B8]/25 bg-[#DCD5F6]/[0.03] p-5">
                <p className="font-medium text-[#F3EEFF]">{f.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#DCD5F6]/75">{f.text}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-[#DCD5F6]/60">{k.identity.title}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#DCD5F6]/75">{k.identity.text}</p>
          <div className="mt-6 grid gap-8 md:grid-cols-[auto_1fr] md:items-end">
            <div>
              <p className="sr-only">{k.identity.icons}</p>
              <ul className="flex gap-3">
                {ICONS.map((name) => (
                  <li key={name}>
                    <Image src={`/kov/icons/${name}.png`} alt="" width={72} height={72} className="size-16 sm:size-[4.5rem]" />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="sr-only">{k.identity.palette}</p>
              <ul className="grid grid-cols-4 overflow-hidden rounded-xl border border-[#7E36B8]/25">
                {PALETTE.map((c) => (
                  <li key={c.hex} className="flex h-16 items-end p-2" style={{ background: c.hex }}>
                    <span
                      className={`font-mono text-[10px] ${c.hex === "#0B0917" || c.hex === "#7E36B8" ? "text-white/85" : "text-[#0B0917]/80"}`}
                    >
                      {c.hex}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href={kovRepo}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex rounded-full border border-[#7E36B8]/50 px-5 py-2.5 text-sm font-medium text-[#F3EEFF] transition-colors hover:border-[#F36AFF]/70"
          >
            {k.code} ↗
          </a>
        </div>
      </div>
    </Section>
  );
}
