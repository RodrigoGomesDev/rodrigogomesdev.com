// Generated from the Kov design canvas (Tipografia). Edit the copy in src/content/kov-boards.ts.
import type { KovBoardText } from "@/content/kov-boards";

export const TypeSize = { width: 1440, height: 1240 };

export function Type({ t }: { t: KovBoardText }) {
  return (
    <div style={{width: "calc(1440 * var(--u))", height: "calc(1240 * var(--u))", boxSizing: "border-box", background: "#0B0917", color: "#DCD5F6", fontFamily: "var(--font-inter), sans-serif", padding: "calc(56 * var(--u)) calc(80 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(28 * var(--u))"}}>
      <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
        <div style={{display: "flex", flexDirection: "column", gap: "calc(8 * var(--u))"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", letterSpacing: "0.2em", textTransform: "uppercase", color: "#8F86B0"}}>{t.typeKicker}</span>
          <h3 style={{margin: "0", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(56 * var(--u))", lineHeight: "1.05"}}>{t.typeTitle}</h3>
        </div>
        <p style={{margin: "0", maxWidth: "calc(460 * var(--u))", fontSize: "calc(15 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>{t.typeLead}</p>
      </div>
      <div style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "calc(16 * var(--u))"}}>
        <div style={{background: "#120F20", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(28 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(14 * var(--u))"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", letterSpacing: "0.16em", textTransform: "uppercase", color: "#F36AFF"}}>{t.typeBrandRole}</span>
          <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(72 * var(--u))", lineHeight: "1", color: "#DCD5F6"}}>{"Aa"}</span>
          <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))"}}>{"Chakra Petch"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"Bold 700 · SemiBold 600"}</span>
          <p style={{margin: "0", fontSize: "calc(14 * var(--u))", lineHeight: "1.5", color: "#A79FC6"}}>{t.typeBrandUse}</p>
        </div>
        <div style={{background: "#120F20", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(28 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(14 * var(--u))"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", letterSpacing: "0.16em", textTransform: "uppercase", color: "#F36AFF"}}>{t.typeUiRole}</span>
          <span style={{fontFamily: "var(--font-inter), sans-serif", fontWeight: "600", fontSize: "calc(72 * var(--u))", lineHeight: "1", letterSpacing: "-0.03em", color: "#DCD5F6"}}>{"Aa"}</span>
          <span style={{fontFamily: "var(--font-inter), sans-serif", fontWeight: "600", fontSize: "calc(26 * var(--u))"}}>{"Inter"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"Regular 400 · Medium 500 · SemiBold 600"}</span>
          <p style={{margin: "0", fontSize: "calc(14 * var(--u))", lineHeight: "1.5", color: "#A79FC6"}}>{t.typeUiUse}</p>
        </div>
        <div style={{background: "#120F20", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(28 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(14 * var(--u))"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", letterSpacing: "0.16em", textTransform: "uppercase", color: "#F36AFF"}}>{t.typeCodeRole}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontWeight: "500", fontSize: "calc(72 * var(--u))", lineHeight: "1", color: "#DCD5F6"}}>{"Aa"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontWeight: "500", fontSize: "calc(26 * var(--u))"}}>{"JetBrains Mono"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"Regular 400 · Medium 500"}</span>
          <p style={{margin: "0", fontSize: "calc(14 * var(--u))", lineHeight: "1.5", color: "#A79FC6"}}>{t.typeCodeUse}</p>
        </div>
      </div>
      <div style={{display: "flex", flexDirection: "column"}}>
        <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", letterSpacing: "0.16em", textTransform: "uppercase", color: "#F36AFF", paddingBottom: "calc(12 * var(--u))"}}>{t.typeScale}</span>
        <div style={{display: "grid", gridTemplateColumns: "calc(140 * var(--u)) calc(300 * var(--u)) minmax(0, 1fr)", alignItems: "baseline", gap: "calc(24 * var(--u))", padding: "calc(14 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", color: "#A56BE0"}}>{"display"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"Chakra 700 · 72/76 · −2%"}</span>
          <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(72 * var(--u))", lineHeight: "1.05", letterSpacing: "-0.02em"}}>{t.sampleDisplay}</span>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "calc(140 * var(--u)) calc(300 * var(--u)) minmax(0, 1fr)", alignItems: "baseline", gap: "calc(24 * var(--u))", padding: "calc(14 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", color: "#A56BE0"}}>{"h1"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"Chakra 700 · 48/54 · −1%"}</span>
          <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(48 * var(--u))", lineHeight: "1.12", letterSpacing: "-0.01em"}}>{t.sampleH1}</span>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "calc(140 * var(--u)) calc(300 * var(--u)) minmax(0, 1fr)", alignItems: "baseline", gap: "calc(24 * var(--u))", padding: "calc(14 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", color: "#A56BE0"}}>{"h2"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"Chakra 700 · 36/42"}</span>
          <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(36 * var(--u))", lineHeight: "1.17"}}>{t.sampleH2}</span>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "calc(140 * var(--u)) calc(300 * var(--u)) minmax(0, 1fr)", alignItems: "baseline", gap: "calc(24 * var(--u))", padding: "calc(14 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", color: "#A56BE0"}}>{"h3"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"Chakra 600 · 22/28"}</span>
          <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "600", fontSize: "calc(22 * var(--u))", lineHeight: "1.27"}}>{t.sampleH3}</span>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "calc(140 * var(--u)) calc(300 * var(--u)) minmax(0, 1fr)", alignItems: "baseline", gap: "calc(24 * var(--u))", padding: "calc(14 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", color: "#A56BE0"}}>{"body-lg"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"Inter 400 · 18/28"}</span>
          <span style={{fontSize: "calc(18 * var(--u))", lineHeight: "1.55", color: "#DCD5F6"}}>{t.sampleBodyLg}</span>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "calc(140 * var(--u)) calc(300 * var(--u)) minmax(0, 1fr)", alignItems: "baseline", gap: "calc(24 * var(--u))", padding: "calc(14 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", color: "#A56BE0"}}>{"body / ui"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"Inter 400–500 · 14/22"}</span>
          <span style={{fontSize: "calc(14 * var(--u))", lineHeight: "1.57", color: "#DCD5F6"}}>{t.sampleBody}</span>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "calc(140 * var(--u)) calc(300 * var(--u)) minmax(0, 1fr)", alignItems: "baseline", gap: "calc(24 * var(--u))", padding: "calc(14 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", color: "#A56BE0"}}>{"code"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"Mono 400 · 13/20"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", lineHeight: "1.54"}}>
            <span style={{color: "#F36AFF"}}>{"const"}</span>
            {" "}{"page = rows."}
            <span style={{color: "#B48AEB"}}>{"slice"}</span>
            {"("}
            <span style={{color: "#F5C26B"}}>{"0"}</span>
            {", limit);"}
          </span>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "calc(140 * var(--u)) calc(300 * var(--u)) minmax(0, 1fr)", alignItems: "baseline", gap: "calc(24 * var(--u))", padding: "calc(14 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447", borderBottom: "calc(1 * var(--u)) solid #2C2447"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", color: "#A56BE0"}}>{"label"}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{t.labelSpec}</span>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontWeight: "500", fontSize: "calc(12 * var(--u))", letterSpacing: "0.18em", textTransform: "uppercase", color: "#8F86B0"}}>{t.sampleLabel}</span>
        </div>
      </div>
      <div style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "calc(32 * var(--u))"}}>
        <p style={{margin: "0", fontSize: "calc(14 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>
          <strong style={{color: "#DCD5F6"}}>{t.ruleOneWordTitle}</strong>
          {" "}{t.ruleOneWord}
        </p>
        <p style={{margin: "0", fontSize: "calc(14 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>
          <strong style={{color: "#DCD5F6"}}>{t.ruleChakraTitle}</strong>
          {" "}{t.ruleChakra}
        </p>
        <p style={{margin: "0", fontSize: "calc(14 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>
          <strong style={{color: "#DCD5F6"}}>{t.ruleMonoTitle}</strong>
          {" "}{t.ruleMono}
        </p>
      </div>
    </div>
  );
}
