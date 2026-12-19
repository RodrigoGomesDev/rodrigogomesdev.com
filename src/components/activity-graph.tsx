import type { Content, Locale } from "@/content";
import { getContributions } from "@/lib/github-activity";

const SHADES = ["#1c1c1c", "#3a3a3a", "#6a6a6a", "#a4a4a4", "#ececec"];
const RADII = [1.6, 2.1, 2.5, 2.9, 3.2];
const PITCH = 10;

/** GitHub contributions of the last year drawn as dots: brighter means more. Renders nothing if the data is unavailable. */
export async function ActivityGraph({ lang, strings }: { lang: Locale; strings: Content["activity"] }) {
  const data = await getContributions();
  if (!data) return null;

  const locale = lang === "pt" ? "pt-BR" : "en-US";
  const number = new Intl.NumberFormat(locale);
  const dateFmt = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const offset = new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = Math.ceil((data.days.length + offset) / 7);
  const summary = strings.summary.replace("{n}", number.format(data.total));
  const captionId = "activity-summary";

  const cellTitle = (count: number, date: string) => {
    const d = dateFmt.format(new Date(`${date}T00:00:00Z`));
    const template = count === 0 ? strings.none : count === 1 ? strings.one : strings.many;
    return template.replace("{n}", number.format(count)).replace("{date}", d);
  };

  return (
    <figure className="rounded-2xl border border-line bg-surface/80 p-5 backdrop-blur-sm">
      {/* On narrow screens the graph scrolls; rtl makes it start at the most recent weeks. */}
      <div tabIndex={0} aria-labelledby={captionId} role="group" className="overflow-x-auto rounded [direction:rtl] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#555]">
      <svg
        role="img"
        aria-labelledby={captionId}
        viewBox={`0 0 ${weeks * PITCH} ${7 * PITCH}`}
        className="block h-auto w-full min-w-[540px] [direction:ltr]"
      >
        {data.days.map((day, i) => {
          const slot = i + offset;
          const level = Math.min(4, Math.max(0, day.level));
          return (
            <circle
              key={day.date}
              cx={Math.floor(slot / 7) * PITCH + PITCH / 2}
              cy={(slot % 7) * PITCH + PITCH / 2}
              r={RADII[level]}
              fill={SHADES[level]}
            >
              <title>{cellTitle(day.count, day.date)}</title>
            </circle>
          );
        })}
      </svg>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted">
        <span id={captionId}>
          {summary}{" "}
          <a href="https://github.com/RodrigoGomesDev" target="_blank" rel="noreferrer" className="text-soft underline-offset-4 hover:text-fg hover:underline">
            {strings.source} ↗
          </a>
        </span>
        <span aria-hidden className="flex items-center gap-1.5">
          {strings.less}
          {SHADES.map((shade, i) => (
            <svg key={shade} viewBox="0 0 8 8" className="size-2">
              <circle cx="4" cy="4" r={RADII[i] * 1.2} fill={shade} />
            </svg>
          ))}
          {strings.more}
        </span>
      </figcaption>
    </figure>
  );
}
