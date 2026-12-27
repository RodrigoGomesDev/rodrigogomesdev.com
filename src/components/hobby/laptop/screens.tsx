import Image from "next/image";
import { getContent, type Locale } from "@/content";
import type { Content, Project } from "@/content/types";
import packs from "../pony-packs.json";
import wordmark from "../../../../public/hobby/terrassic-wordmark.webp";

/** What the laptop shows for each project: its page, drawn flat at 1280 x 832. */

type Props = { project: Project; content: Content; first: boolean };

// the pictures are only as wide as their part of the screen
const size = (part: number) => `(min-width: 1200px) ${Math.ceil(700 * part)}px, ${Math.ceil(62 * part)}vw`;

const SHOTS = ["cover", "herd", "nest", "beach"];

function Terrassic({ project, content, first }: Props) {
  const labels = content.projects;
  return (
    <section data-slide data-effect="ink" data-ground="#10150c" data-on={first || undefined} className="lap-slide lap-terra">
      <Image src="/hobby/terrassic-cover.jpg" alt="" fill sizes={size(1)} loading="eager" fetchPriority="high" className="lap-cover" />
      <div className="lap-dots" />
      <div className="lap-shade" />
      <Image src={wordmark} alt="" sizes={size(0.45)} loading="eager" className="lap-word" />
      <p>{project.page?.lead}</p>
      <div className="lap-actions">
        <span className="lap-btn">{project.demoLabel ?? labels.demo}</span>
        {[labels.details, ...(project.moreLinks ?? []).map((l) => l.label), labels.code].map((label) => (
          <span key={label} className="lap-link">
            {label}
          </span>
        ))}
      </div>
      <div className="lap-thumbs">
        {SHOTS.map((name) => (
          <Image key={name} src={`/hobby/terrassic-${name}.jpg`} alt="" width={112} height={70} sizes={size(0.1)} loading="eager" />
        ))}
      </div>
    </section>
  );
}

const CARDS = [1, 2, 3, 4, 5, 6, 7];
/** The packs the screen deals, one per visit. */
const DEALT = ["me1", "rb1", "bp1"].map((id) => packs.find((p) => p.id === id)!);

function Pony({ project, content, first }: Props) {
  const labels = content.projects;
  const t = labels.hobby.packs;
  const nameOf = (p: (typeof packs)[number]) => (p.series.startsWith("Série") ? `${p.title}, ${p.series.replace("Série", t.series)}` : p.title);
  return (
    <section
      data-slide
      data-effect="holo"
      data-ground={DEALT[0].sky}
      data-on={first || undefined}
      className="lap-slide lap-pony"
      style={{ "--sky": DEALT[0].sky, "--ink": DEALT[0].ink } as React.CSSProperties}
    >
      <div className="lap-rays" />
      <div className="lap-half" />
      <div className="lap-paper" />
      {DEALT.map((pack, n) => (
        <div key={pack.id} data-version data-deal={n} data-dealt={n === 0 || undefined} data-sky={pack.sky} data-ink={pack.ink} className="lap-fan">
          {CARDS.map((card) => (
            <Image
              key={card}
              src={`/hobby/pony/${pack.id}-${card}.webp`}
              alt=""
              width={172}
              height={241}
              sizes={size(0.14)}
              loading="eager"
              fetchPriority="low"
              className="lap-card"
              style={{ "--i": card - 4 } as React.CSSProperties}
            />
          ))}
          <Image src={`/hobby/pony/${pack.id}.webp`} alt="" width={230} height={403} sizes={size(0.18)} loading="eager" fetchPriority="low" className="lap-pack" />
        </div>
      ))}
      <h2>{project.name}</h2>
      <p>{project.page?.lead}</p>
      <div className="lap-actions">
        <span className="lap-btn">{project.demoLabel ?? labels.demo}</span>
        <span className="lap-link">{labels.details}</span>
      </div>
      {DEALT.map((pack, n) => (
        <div key={pack.id} data-deal={n} data-dealt={n === 0 || undefined} className="lap-packname">
          {nameOf(pack)}
          <small>
            {pack.count} {t.cards}
          </small>
        </div>
      ))}
      <div className="lap-shelf">
        {packs.map((pack) => {
          const n = DEALT.indexOf(pack);
          return (
            <Image
              key={pack.id}
              src={`/hobby/pony/${pack.id}.webp`}
              alt=""
              width={64}
              height={112}
              sizes={size(0.05)}
              loading="eager"
              fetchPriority="low"
              data-deal={n < 0 ? undefined : n}
              data-dealt={n === 0 || undefined}
            />
          );
        })}
      </div>
    </section>
  );
}

// the middle phone comes last, so it sits in front
const PHONES = ["despensa", "cardapio", "hoje"];

function Toca({ project, content, first }: Props) {
  const labels = content.projects;
  return (
    <section data-slide data-effect="drop" data-ground="#d9b38c" data-on={first || undefined} className="lap-slide lap-toca">
      <Image src="/hobby/toca-dia.webp" alt="" fill sizes={size(1)} loading="eager" fetchPriority="low" className="lap-wall" />
      {PHONES.map((name) => (
        <div key={name} className={`lap-phone lap-phone-${name}`}>
          <Image src={`/projects/toca/light-${name}.webp`} alt="" width={244} height={529} sizes={size(0.2)} loading="eager" fetchPriority="low" />
        </div>
      ))}
      <h2>{project.name}</h2>
      <p>{project.page?.lead}</p>
      <div className="lap-actions">
        <span className="lap-btn">{project.demoLabel ?? labels.demo}</span>
        <span className="lap-link">{labels.details}</span>
      </div>
    </section>
  );
}

const screens: Record<string, React.ComponentType<Props>> = { terrassic: Terrassic, "pony-tcg": Pony, toca: Toca };

export function LaptopScreens({ lang, projects }: { lang: Locale; projects: Project[] }) {
  const content = getContent(lang);
  return projects.map((project, i) => {
    const Screen = screens[project.slug];
    if (!Screen) throw new Error(`No laptop screen for ${project.slug}`);
    return <Screen key={project.slug} project={project} content={content} first={i === 0} />;
  });
}
