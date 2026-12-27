import { join } from "node:path";
import { Document, Font, Link, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import { getContent, links, projectHref, siteUrl, type Locale } from "@/content";

const fontDir = join(process.cwd(), "src/assets/fonts");
Font.register({
  family: "Inter",
  fonts: [
    { src: join(fontDir, "Inter-Regular.woff"), fontWeight: 400 },
    { src: join(fontDir, "Inter-SemiBold.woff"), fontWeight: 600 },
  ],
});
Font.register({ family: "JetBrains Mono", src: join(fontDir, "JetBrainsMono-Regular.woff") });
// Keep words whole: no automatic hyphenation.
// Parser-friendly layout: every line that belongs together (role, company and period; skill label and
// items) is one text run, never two boxes side by side, so text extractors keep them in order.
Font.registerHyphenationCallback((word) => [word]);

const ink = "#111111";
const graphite = "#4a4a4a";
const muted = "#7a7a7a";
const rule = "#dddddd";

const s = StyleSheet.create({
  page: { paddingTop: 36, paddingBottom: 36, paddingHorizontal: 46, fontFamily: "Inter", fontSize: 9.3, color: ink, lineHeight: 1.38 },
  name: { fontSize: 24, fontWeight: 600, letterSpacing: -0.6, lineHeight: 1.2 },
  role: { marginTop: 2, fontFamily: "JetBrains Mono", fontSize: 9.5, color: graphite },
  contact: { marginTop: 10, flexDirection: "row", flexWrap: "wrap", fontFamily: "JetBrains Mono", fontSize: 8, color: graphite },
  contactItem: { marginRight: 14, marginBottom: 2 },
  link: { color: graphite, textDecoration: "none" },
  section: { marginTop: 13 },
  sectionTitle: {
    fontFamily: "JetBrains Mono",
    fontSize: 8.5,
    textTransform: "uppercase",
    color: muted,
    paddingBottom: 4,
    marginBottom: 8,
    borderBottomWidth: 0.6,
    borderBottomColor: rule,
  },
  paragraph: { color: graphite, marginBottom: 3 },
  job: { marginBottom: 8 },
  jobTitle: { fontWeight: 600, fontSize: 10.5 },
  period: { fontFamily: "JetBrains Mono", fontSize: 8, fontWeight: 400, color: muted },
  sep: { color: muted, fontWeight: 400 },
  about: { fontSize: 8.5, color: muted, marginTop: 1 },
  bullet: { flexDirection: "row", marginTop: 1.5, color: graphite },
  bulletDot: { width: 10, color: muted },
  bulletText: { flex: 1 },
  stack: { marginTop: 4, fontFamily: "JetBrains Mono", fontSize: 7.5, color: muted },
  row: { marginBottom: 3, color: graphite },
  rowLabel: { color: ink, fontWeight: 600 },
  rowValue: { color: graphite },
  eduRow: { marginBottom: 4 },
  project: { marginBottom: 3 },
  projectName: { color: ink, fontWeight: 600, textDecoration: "none" },
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle} minPresenceAhead={40}>
        {title}
      </Text>
      {children}
    </View>
  );
}

function Cv({ lang }: { lang: Locale }) {
  const c = getContent(lang);
  const email = links.email.replace(/^mailto:/, "");
  const portfolio = `${siteUrl}/${lang}`;
  const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  // The personal projects that say the most about the AI work, strongest first.
  const bySlug = (slug: string) => c.projects.items.find((p) => p.slug === slug)!;
  const projects = [
    { ...bySlug("kiev"), href: `${siteUrl}${projectHref(lang, "kiev")}` },
    { name: c.kov.title, kicker: c.kov.kicker, description: c.kov.description, href: `${portfolio}/kov` },
    { ...bySlug("koklo"), href: `${siteUrl}${projectHref(lang, "koklo")}` },
  ];

  return (
    <Document title={`Rodrigo Gomes · ${c.hero.role}`} author="Rodrigo Gomes" subject={c.meta.description} language={lang === "pt" ? "pt-BR" : "en"}>
      <Page size="A4" style={s.page}>
        <Text style={s.name}>Rodrigo Gomes</Text>
        <Text style={s.role}>{c.hero.role}</Text>
        <View style={s.contact}>
          <Text style={s.contactItem}>{c.hero.location}</Text>
          <Link style={[s.contactItem, s.link]} src={links.email}>
            {email}
          </Link>
          <Link style={[s.contactItem, s.link]} src={links.linkedin}>
            {strip(links.linkedin)}
          </Link>
          <Link style={[s.contactItem, s.link]} src={links.github}>
            {strip(links.github)}
          </Link>
          <Link style={[s.contactItem, s.link]} src={portfolio}>
            {strip(portfolio)}
          </Link>
        </View>

        <Section title={c.cv.summary}>
          {c.hero.summary.map((p) => (
            <Text key={p} style={s.paragraph}>
              {p}
            </Text>
          ))}
        </Section>

        <Section title={c.experience.title}>
          {c.experience.engagement && (
            <View style={s.job} wrap={false}>
              <Text style={s.jobTitle}>
                {c.experience.engagement.role}
                <Text style={s.sep}> · </Text>
                <Text style={s.period}>{c.experience.engagement.period}</Text>
              </Text>
              <Text style={s.about}>{c.experience.engagement.text}</Text>
            </View>
          )}
          {c.experience.jobs.map((job) => (
            <View key={job.company} style={s.job} wrap={false}>
              <Text style={s.jobTitle}>
                {job.role}
                <Text style={s.sep}> · </Text>
                {job.company}
                <Text style={s.sep}> · </Text>
                <Text style={s.period}>{job.period}</Text>
              </Text>
              <Text style={s.about}>{job.about}</Text>
              {job.highlights.map((h) => (
                <View key={h} style={s.bullet}>
                  <Text style={s.bulletDot}>•</Text>
                  <Text style={s.bulletText}>{h}</Text>
                </View>
              ))}
              {job.stack.length > 0 && <Text style={s.stack}>{job.stack.join(" · ")}</Text>}
            </View>
          ))}
        </Section>

        <Section title={c.projects.title}>
          {projects.map((p) => (
            <View key={p.name} style={s.project} wrap={false}>
              <Text>
                <Link style={s.projectName} src={p.href}>
                  {p.name}
                </Link>
                <Text style={s.sep}> · </Text>
                <Text style={s.period}>{p.kicker}</Text>
              </Text>
              <Text style={s.paragraph}>{p.description}</Text>
            </View>
          ))}
        </Section>

        <Section title={c.cv.skills}>
          {c.skills.groups.map((g) => (
            <Text key={g.name} style={s.row}>
              <Text style={s.rowLabel}>{g.name}: </Text>
              {g.items.join(" · ")}
            </Text>
          ))}
        </Section>

        <View wrap={false}>
          <Section title={c.education.title}>
            {c.education.items.map((item) => (
              <Text key={item.course} style={s.eduRow}>
                <Text style={{ fontWeight: 600 }}>{item.course}</Text>
                <Text style={{ color: muted }}> · {item.school} · </Text>
                <Text style={s.period}>{item.period}</Text>
              </Text>
            ))}
          </Section>

          <Section title={c.education.languagesTitle}>
            <Text style={s.rowValue}>{c.education.languages.join(" · ")}</Text>
          </Section>
        </View>

      </Page>
    </Document>
  );
}

/** Renders the CV for one locale from the same content files as the site. */
export function renderCv(lang: Locale): Promise<Buffer> {
  return renderToBuffer(<Cv lang={lang} />);
}
