"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal, flushSync } from "react-dom";
import { useRouter } from "next/navigation";
import type { Content } from "@/content";
import type { Command, CommandGroup } from "@/lib/commands";
import { fuzzyMatch } from "@/lib/fuzzy";

type Strings = Content["palette"];

const GROUPS: CommandGroup[] = ["navigate", "projects", "actions"];
const CLOSE_MS = 160;

const noopSubscribe = () => () => {};
const isMacClient = () => /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
const isMacServer = () => true;

/**
 * ⌘K / Ctrl+K command palette, written by hand: fuzzy filter, keyboard navigation,
 * focus trap and combobox/listbox semantics. Renders its own trigger button.
 */
export function CommandPalette({ commands, strings, home }: { commands: Command[]; strings: Strings; home: string }) {
  const router = useRouter();
  const isMac = useSyncExternalStore(noopSubscribe, isMacClient, isMacServer);
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const baseId = useId();
  const listId = `${baseId}-list`;
  const optionId = (cmd: Command) => `${baseId}-${cmd.id}`;

  const results = useMemo(() => {
    const scored = commands
      .map((cmd, order) => {
        const onLabel = fuzzyMatch(query, cmd.label);
        const onKeywords = onLabel ? null : cmd.keywords ? fuzzyMatch(query, cmd.keywords) : null;
        const match = onLabel ?? (onKeywords && { score: onKeywords.score - 5, indices: [] });
        return match ? { cmd, order, score: match.score, indices: match.indices } : null;
      })
      .filter((r) => r !== null);
    if (query.trim()) scored.sort((a, b) => b.score - a.score || a.order - b.order);
    else scored.sort((a, b) => GROUPS.indexOf(a.cmd.group) - GROUPS.indexOf(b.cmd.group) || a.order - b.order);
    return scored;
  }, [commands, query]);

  const show = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActive(0);
    setCopied(null);
    setOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
  }, []);

  const hide = useCallback((restoreFocus = true) => {
    setShown(false);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setOpen(false);
      if (restoreFocus) returnFocus.current?.focus();
    }, CLOSE_MS);
  }, []);

  // Global shortcut.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open && shown) hide();
        else if (!open) show();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, shown, show, hide]);

  // Focus the input and lock page scroll while open.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Before a client-side navigation, unmount the dialog right away: Next keeps the old
  // page mounted but hidden, and a deferred close would leave its portal behind.
  function navigate(href: string) {
    window.clearTimeout(closeTimer.current);
    flushSync(() => {
      setShown(false);
      setOpen(false);
    });
    router.push(href);
  }

  // Keep the active option in view.
  useEffect(() => {
    const cmd = results[active]?.cmd;
    if (!cmd || !open) return;
    document.getElementById(optionId(cmd))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, results, open]);

  async function run(cmd: Command) {
    const { action } = cmd;
    if (action.type === "copy") {
      try {
        await navigator.clipboard.writeText(action.text);
        setCopied(cmd.id);
        setAnnouncement(strings.copied);
        window.setTimeout(() => setCopied((id) => (id === cmd.id ? null : id)), 1400);
      } catch {
        window.location.assign(`mailto:${action.text}`);
      }
      return;
    }
    if (action.type === "download") {
      const a = document.createElement("a");
      a.href = action.href;
      a.download = action.fileName;
      document.body.append(a);
      a.click();
      a.remove();
      hide();
      return;
    }
    if (action.type === "section") {
      hide(false);
      // Previous routes stay in the DOM but hidden, so only a rendered element counts.
      const target = document.getElementById(action.id);
      if (target && target.getClientRects().length > 0) {
        window.setTimeout(() => {
          history.pushState(null, "", `#${action.id}`);
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
          target.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
        }, CLOSE_MS);
      } else {
        navigate(`${home}#${action.id}`);
      }
      return;
    }
    if (action.external) {
      window.open(action.href, "_blank", "noopener,noreferrer");
      hide();
    } else {
      navigate(action.href);
    }
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      hide();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Home" && e.ctrlKey) {
      setActive(0);
    } else if (e.key === "End" && e.ctrlKey) {
      setActive(Math.max(0, results.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cmd = results[active]?.cmd;
      if (cmd) void run(cmd);
    } else if (e.key === "Tab") {
      // Focus trap: cycle through the focusable elements inside the panel.
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>("input, button, [href], [tabindex]:not([tabindex='-1'])");
      if (!focusables?.length) return;
      const list = Array.from(focusables);
      const index = list.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (index <= 0 ? list.length - 1 : index - 1) : (index + 1) % list.length;
      e.preventDefault();
      list[next].focus();
    }
  }

  const activeCmd = results[active]?.cmd;

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        className="flex items-center gap-2 rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-fg/40 hover:text-fg"
      >
        <span aria-hidden className="text-soft">
          {">_"}
        </span>
        <kbd aria-hidden className="hidden font-mono sm:inline">
          {isMac ? "⌘K" : "Ctrl K"}
        </kbd>
        <span className="sr-only">{strings.open}</span>
      </button>

      {open &&
        createPortal(
          <div
            className={`fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh] transition-opacity duration-150 ease-out motion-reduce:transition-none ${
              shown ? "opacity-100" : "opacity-0"
            }`}
          >
            <div aria-hidden className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" onClick={() => hide()} />
            <div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={strings.title}
              onKeyDown={onKeyDown}
              className={`relative w-full max-w-lg overflow-hidden rounded-xl border border-line bg-surface font-mono shadow-[0_24px_80px_rgba(0,0,0,0.8)] transition-transform duration-150 ease-out motion-reduce:transition-none ${
                shown ? "translate-y-0 scale-100" : "-translate-y-2 scale-[0.98]"
              }`}
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <span aria-hidden className="text-sm text-muted">
                  {"❯"}
                </span>
                <input
                  ref={inputRef}
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={listId}
                  aria-activedescendant={activeCmd ? optionId(activeCmd) : undefined}
                  aria-autocomplete="list"
                  aria-label={strings.title}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  placeholder={strings.placeholder}
                  className="h-12 flex-1 bg-transparent text-sm text-fg caret-fg outline-none placeholder:text-muted"
                />
                <button
                  type="button"
                  onClick={() => hide()}
                  className="rounded border border-line px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-muted hover:text-fg"
                >
                  esc
                </button>
              </div>

              <ul ref={listRef} id={listId} role="listbox" aria-label={strings.title} className="max-h-[min(60vh,22rem)] overflow-y-auto py-2">
                {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted">{strings.empty}</li>}
                {results.map(({ cmd, indices }, i) => {
                  const header = !query.trim() && cmd.group !== results[i - 1]?.cmd.group ? cmd.group : null;
                  const selected = i === active;
                  return (
                    <li key={cmd.id} role="presentation">
                      {header && (
                        <div role="presentation" className="px-4 pb-1 pt-3 text-[10px] uppercase tracking-[0.2em] text-muted first:pt-1">
                          {"// "}
                          {strings.groups[header]}
                        </div>
                      )}
                      <div
                        id={optionId(cmd)}
                        role="option"
                        aria-selected={selected}
                        onMouseMove={() => active !== i && setActive(i)}
                        onClick={() => void run(cmd)}
                        className={`mx-2 flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors duration-75 ${
                          selected ? "bg-[#1a1a1a] text-fg" : "text-soft"
                        }`}
                      >
                        <span aria-hidden className={`w-3 ${selected ? "text-fg" : "text-transparent"}`}>
                          {"›"}
                        </span>
                        <span className="flex-1 truncate">
                          {copied === cmd.id ? strings.copied : <Highlight text={cmd.label} indices={indices} />}
                        </span>
                        {cmd.action.type === "link" && cmd.action.external && (
                          <span aria-hidden className="text-xs text-muted">
                            ↗
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div aria-hidden className="hidden gap-4 border-t border-line px-4 py-2 text-[10px] text-muted sm:flex">
                <span>
                  <Key>↑</Key>
                  <Key>↓</Key> {strings.keys.move}
                </span>
                <span>
                  <Key>↵</Key> {strings.keys.run}
                </span>
                <span>
                  <Key>esc</Key> {strings.keys.close}
                </span>
              </div>
              <p aria-live="polite" className="sr-only">
                {announcement}
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return <kbd className="mr-1 rounded border border-line px-1 py-px font-mono text-[10px] text-soft">{children}</kbd>;
}

function Highlight({ text, indices }: { text: string; indices: number[] }) {
  if (!indices.length) return <>{text}</>;
  const set = new Set(indices);
  return (
    <>
      {Array.from(text).map((ch, i) =>
        set.has(i) ? (
          <span key={i} className="text-fg underline decoration-[#555] underline-offset-4">
            {ch}
          </span>
        ) : (
          ch
        ),
      )}
    </>
  );
}
