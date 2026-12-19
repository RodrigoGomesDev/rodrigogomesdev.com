import { join } from "node:path";
import { Document, Font, Link, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import { getContent, links, siteUrl, type Locale } from "@/content";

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
Font.registerHyphenationCallback((word) => [word]);

const ink = "#111111";
const graphite = "#4a4a4a";
const muted = "#7a7a7a";
const rule = "#dddddd";

const s = StyleSheet.create({
  page: { paddingTop: 40, paddingBottom: 44, paddingHorizontal: 46, fontFamily: "Inter", fontSize: 9.5, color: ink, lineHeight: 1.45 },
  name: { fontSize: 24, fontWeight: 600, letterSpacing: -0.6, lineHeight: 1.2 },
  role: { marginTop: 2, fontFamily: "JetBrains Mono", fontSize: 9.5, color: graphite },
  contact: { marginTop: 10, flexDirection: "row", flexWrap: "wrap", fontFamily: "JetBrains Mono", fontSize: 8, color: graphite },
  contactItem: { marginRight: 14, marginBottom: 2 },
  link: { color: graphite, textDecoration: "none" },
  section: { marginTop: 18 },
  sectionTitle: {
    fontFamily: "JetBrains Mono",
    fontSize: 8,
    letterSpacing: 1.6,
    textTransform: "uppercase",
    color: muted,
    paddingBottom: 4,
    marginBottom: 8,
    borderBottomWidth: 0.6,
    borderBottomColor: rule,
  },
  slash: { color: "#b5b5b5" },
  paragraph: { color: graphite, marginBottom: 4 },
  job: { marginBottom: 11 },
  jobHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
  jobTitle: { fontWeight: 600, fontSize: 10.5 },
  period: { fontFamily: "JetBrains Mono", fontSize: 8, color: muted },
  about: { fontSize: 8.5, color: muted, marginTop: 1 },
  bullet: { flexDirection: "row", marginTop: 2.5, color: graphite },
  bulletDot: { width: 10, color: muted },
  bulletText: { flex: 1 },
  stack: { marginTop: 4, fontFamily: "JetBrains Mono", fontSize: 7.5, color: muted },
  row: { flexDirection: "row", marginBottom: 3 },
  rowLabel: { width: 92, color: muted, fontSize: 8.5 },
  rowValue: { flex: 1, color: graphite },
  eduRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle} minPresenceAhead={40}>
        <Text style={s.slash}>{"// "}</Text>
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
          {c.experience.jobs.map((job) => (
            <View key={job.company} style={s.job} wrap={false}>
              <View style={s.jobHead}>
                <Text style={s.jobTitle}>
                  {job.role}
                  <Text style={{ color: muted, fontWeight: 400 }}> · </Text>
                  {job.company}
                </Text>
                <Text style={s.period}>{job.period}</Text>
              </View>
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
          {c.projects.items.map((p) => (
            <View key={p.slug} style={s.job} wrap={false}>
              <View style={s.jobHead}>
                <Text style={s.jobTitle}>{p.name}</Text>
                <Link style={[s.period, s.link]} src={p.codeUrl}>
                  {strip(p.codeUrl)}
                </Link>
              </View>
              <Text style={[s.paragraph, { marginTop: 2 }]}>{p.description}</Text>
              <Text style={s.stack}>{p.stack.join(" · ")}</Text>
            </View>
          ))}
        </Section>

        <Section title={c.skills.title}>
          {c.skills.groups.map((g) => (
            <View key={g.name} style={s.row}>
              <Text style={s.rowLabel}>{g.name}</Text>
              <Text style={s.rowValue}>{g.items.join(" · ")}</Text>
            </View>
          ))}
        </Section>

        <View wrap={false}>
          <Section title={c.education.title}>
            {c.education.items.map((item) => (
              <View key={item.course} style={s.eduRow}>
                <Text>
                  <Text style={{ fontWeight: 600 }}>{item.course}</Text>
                  <Text style={{ color: muted }}> · {item.school}</Text>
                </Text>
                <Text style={s.period}>{item.period}</Text>
              </View>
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
