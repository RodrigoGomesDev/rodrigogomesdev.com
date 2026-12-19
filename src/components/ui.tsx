import Link from "next/link";
import { Scramble } from "./scramble";

/** Internal hrefs use client-side navigation; absolute URLs open in a new tab. */
export function SmartLink({ href, ...props }: React.ComponentProps<"a"> & { href: string }) {
  if (/^https?:/.test(href)) return <a href={href} target="_blank" rel="noreferrer" {...props} />;
  return <Link href={href} {...props} />;
}

export function Section({ id, title, to, children }: { id: string; title: string; to?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-t border-line py-16">
      <h2 tabIndex={-1} className="mb-10 font-mono outline-none text-xs uppercase tracking-[0.2em] text-muted">
        <span className="text-[#333]">{"//"}</span> {to ? <Scramble to={to}>{title}</Scramble> : title}
      </h2>
      {children}
    </section>
  );
}

export function ButtonLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-fg/40"
    >
      {children}
    </a>
  );
}

export function Tags({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-soft">
          {item}
        </li>
      ))}
    </ul>
  );
}
