import type { ProjectPage } from "@/content";

/** Stage boxes joined by labeled arrows: horizontal on wide screens, vertical on phones. */
export function PipelineDiagram({
  input,
  stages,
  label,
}: {
  input: string;
  stages: ProjectPage["pipeline"];
  label: string;
}) {
  return (
    <figure role="img" aria-label={label} className="rounded-2xl border border-line bg-surface/80 p-5 backdrop-blur-sm lg:px-4">
      <div aria-hidden className="flex flex-col items-stretch lg:flex-row lg:items-center">
        <Terminal>{input}</Terminal>
        <Arrow short />
        {stages.map((stage, i) => (
          <div key={stage.name} className="flex flex-col items-stretch lg:flex-1 lg:flex-row lg:items-center">
            <div className="rounded-lg border border-[#2a2a2a] bg-bg px-2 py-2.5 text-center lg:flex-1">
              <p className="font-mono text-sm text-fg">{stage.name}</p>
              <p className="mt-0.5 font-mono text-[10px] text-muted">{stage.file}</p>
            </div>
            {i < stages.length - 1 && <Arrow label={stage.output} />}
          </div>
        ))}
        <Arrow short />
        <Terminal>{stages[stages.length - 1]?.output}</Terminal>
      </div>
    </figure>
  );
}

function Terminal({ children }: { children: React.ReactNode }) {
  return <span className="self-center font-mono text-xs text-soft">{children}</span>;
}

function Arrow({ label, short }: { label?: string; short?: boolean }) {
  return (
    <div className={`relative flex shrink-0 items-center justify-center py-1 lg:flex-col lg:py-0 ${short ? "lg:w-9" : "lg:w-16"}`}>
      <svg viewBox="0 0 10 28" className="h-7 w-2.5 text-[#555] lg:hidden">
        <path d="M5 0v24M1 20l4 6 4-6" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <svg viewBox="0 0 40 10" className={`hidden h-2.5 text-[#555] lg:block ${short ? "w-6" : "w-10"}`}>
        <path d="M0 5h36M32 1l6 4-6 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      {label && (
        <span className="absolute left-[calc(50%+14px)] font-mono text-[10px] leading-tight text-muted lg:static lg:order-first lg:mb-1 lg:max-w-16 lg:text-center">
          {label}
        </span>
      )}
    </div>
  );
}
