import { cacheLife } from "next/cache";

export type ContributionDay = { date: string; count: number; level: number };
export type Contributions = { total: number; days: ContributionDay[] };

const USER = "RodrigoGomesDev";
const SOURCE = `https://github.com/users/${USER}/contributions`;

/**
 * Public contributions calendar for the last year, parsed from the HTML GitHub serves
 * at /users/<user>/contributions (no token needed). Cached for hours; returns null if
 * the request or the parsing fails, and the section is then hidden.
 */
export async function getContributions(): Promise<Contributions | null> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(SOURCE, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; portfolio-activity-graph)", Accept: "text/html" },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return null;
    return parseContributions(await res.text());
  } catch {
    return null;
  }
}

export function parseContributions(html: string): Contributions | null {
  // Tooltips carry the counts ("12 contributions on May 3rd.", "No contributions on ...").
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = /^\s*([\d,]+)\s+contribution/.exec(m[2]);
    counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
  }

  const days: ContributionDay[] = [];
  for (const m of html.matchAll(/<td\b[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
    const tag = m[0];
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    const level = Number(/data-level="(\d)"/.exec(tag)?.[1] ?? NaN);
    if (!date || !id || Number.isNaN(level)) continue;
    days.push({ date, count: counts.get(id) ?? 0, level });
  }
  if (days.length < 300) return null;
  days.sort((a, b) => a.date.localeCompare(b.date));

  const heading = /js-contribution-activity-description[^>]*>\s*([\d,]+)\s+contribution/.exec(html);
  const total = heading ? Number(heading[1].replace(/,/g, "")) : days.reduce((sum, d) => sum + d.count, 0);
  return { total, days };
}
