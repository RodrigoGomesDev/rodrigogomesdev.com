"use client";

import { useRef, useState } from "react";
import { Database, displayValue, isSqlError, type ErrorCode, type ErrorParams, type QueryResult } from "@/lib/tinysql";
import { errorMessage } from "@/lib/tinysql-messages";
import { countriesCsv, moviesCsv, ratingsCsv } from "@/lib/tinysql/sample-data";
import type { ConsoleProps } from "./sql-console-lazy";

const MAX_ROWS = 200;

let db: Database | null = null;
function getDatabase() {
  if (!db) {
    db = new Database();
    db.loadCsv("movies.csv", moviesCsv);
    db.loadCsv("ratings.csv", ratingsCsv);
    db.loadCsv("countries.csv", countriesCsv);
  }
  return db;
}

type Outcome =
  | { ok: true; result: QueryResult }
  | {
      ok: false;
      kind: "syntax" | "semantic" | "runtime" | "csv";
      code?: ErrorCode;
      params: ErrorParams;
      message: string;
      line?: number;
      column?: number;
      excerpt?: string;
    };

function run(sql: string): Outcome {
  try {
    return { ok: true, result: getDatabase().query(sql) };
  } catch (error) {
    if (isSqlError(error)) {
      return {
        ok: false,
        kind: error.kind,
        code: error.code,
        params: error.params,
        message: error.message,
        line: error.line,
        column: error.column,
        excerpt: error.excerpt,
      };
    }
    return { ok: false, kind: "runtime", params: {}, message: error instanceof Error ? error.message : String(error) };
  }
}

/** The tinysql engine with a mono editor, example queries and a results table. Loaded on demand. */
export default function SqlConsole({ lang, strings, examples }: ConsoleProps) {
  const [sql, setSql] = useState(examples[0]?.sql ?? "");
  const [outcome, setOutcome] = useState<Outcome>(() => run(examples[0]?.sql ?? ""));
  const editorRef = useRef<HTMLTextAreaElement>(null);

  function execute(text = sql) {
    setOutcome(run(text));
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface/80 font-mono [font-variant-ligatures:none] backdrop-blur-sm">
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
        {examples.map((ex) => (
          <button
            key={ex.title}
            type="button"
            onClick={() => {
              setSql(ex.sql);
              execute(ex.sql);
            }}
            aria-pressed={sql === ex.sql}
            className="rounded-md border border-line px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-[#3a3a3a] hover:text-fg aria-pressed:border-[#3a3a3a] aria-pressed:bg-bg aria-pressed:text-fg"
          >
            {ex.title}
          </button>
        ))}
      </div>

      <div className="relative">
        <textarea
          ref={editorRef}
          aria-label={strings.editorLabel}
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              execute();
            }
          }}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          rows={Math.min(12, Math.max(4, sql.split("\n").length + 1))}
          className="block w-full resize-y bg-bg/60 px-4 py-3 text-[13px] leading-relaxed text-fg outline-none placeholder:text-muted focus-visible:bg-bg"
        />
        <div className="flex items-center justify-between gap-3 border-y border-line px-4 py-2">
          <p className="text-[11px] text-muted" aria-live="polite">
            {outcome.ok
              ? `${outcome.result.rows.length} ${outcome.result.rows.length === 1 ? strings.row : strings.rows} · ${outcome.result.elapsedMs.toFixed(2)} ms`
              : strings.errors[outcome.kind]}
          </p>
          <button
            type="button"
            onClick={() => execute()}
            className="flex items-center gap-2 rounded-md bg-fg px-3 py-1 text-xs font-medium text-bg transition-opacity hover:opacity-85"
          >
            {strings.run}
          </button>
        </div>
      </div>

      {outcome.ok ? <Results result={outcome.result} strings={strings} /> : <ErrorView lang={lang} outcome={outcome} strings={strings} />}
    </div>
  );
}

function Results({ result, strings }: { result: QueryResult; strings: ConsoleProps["strings"] }) {
  if (result.rows.length === 0) return <p className="px-4 py-6 text-sm text-muted">{strings.empty}</p>;
  const shown = result.rows.slice(0, MAX_ROWS);
  return (
    <div className="max-h-80 overflow-auto">
      <table className="w-full border-collapse text-left text-xs">
        <thead className="sticky top-0 bg-surface">
          <tr>
            {result.columns.map((col, i) => (
              <th key={i} scope="col" className="whitespace-nowrap border-b border-line px-4 py-2 font-medium text-soft">
                {col.name} <span className="font-normal text-muted">{col.type}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((row, r) => (
            <tr key={r} className="border-b border-line/50 last:border-0 hover:bg-bg/60">
              {row.map((value, c) => (
                <td
                  key={c}
                  className={`whitespace-nowrap px-4 py-1.5 ${typeof value === "number" ? "text-right tabular-nums" : ""} ${value === null ? "text-muted" : "text-fg"}`}
                >
                  {displayValue(value)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {result.rows.length > MAX_ROWS && (
        <p className="px-4 py-2 text-[11px] text-muted">
          {strings.truncated} {MAX_ROWS}
        </p>
      )}
    </div>
  );
}

function ErrorView({
  lang,
  outcome,
  strings,
}: {
  lang: ConsoleProps["lang"];
  outcome: Extract<Outcome, { ok: false }>;
  strings: ConsoleProps["strings"];
}) {
  const message = errorMessage(lang, outcome.code, outcome.params, outcome.message);
  const where =
    outcome.line !== undefined && outcome.column !== undefined
      ? strings.at.replace("{line}", String(outcome.line)).replace("{column}", String(outcome.column))
      : null;
  return (
    <div role="alert" className="space-y-3 px-4 py-4 text-xs">
      <p className="text-soft">
        <span className="text-fg">{strings.errors[outcome.kind]}</span>
        {where && <span className="text-muted"> · {where}</span>}
      </p>
      {/* Untranslated codes fall back to the engine's English message. */}
      <p lang={message.translated ? undefined : "en"} className="text-fg">
        {message.text}
      </p>
      {outcome.excerpt && (
        <pre className="overflow-x-auto rounded-md border border-line bg-bg px-3 py-2 leading-relaxed text-soft">
          {outcome.excerpt}
        </pre>
      )}
    </div>
  );
}
