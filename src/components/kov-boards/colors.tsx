// Generated from the Kov design canvas (Cores). Edit the copy in src/content/kov-boards.ts.
import type { KovBoardText } from "@/content/kov-boards";

export const ColorsSize = { width: 1440, height: 900 };

export function Colors({ t }: { t: KovBoardText }) {
  return (
    <div style={{width: "calc(1440 * var(--u))", height: "calc(900 * var(--u))", boxSizing: "border-box", background: "#0B0917", color: "#DCD5F6", fontFamily: "var(--font-inter), sans-serif", padding: "calc(56 * var(--u)) calc(80 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(32 * var(--u))"}}>
      <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
        <div style={{display: "flex", flexDirection: "column", gap: "calc(8 * var(--u))"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", letterSpacing: "0.2em", textTransform: "uppercase", color: "#8F86B0"}}>{t.colorsKicker}</span>
          <h3 style={{margin: "0", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(56 * var(--u))", lineHeight: "1.05"}}>{t.colorsTitle}</h3>
        </div>
        <p style={{margin: "0", maxWidth: "calc(460 * var(--u))", fontSize: "calc(15 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>{t.colorsLead}</p>
      </div>
      <div style={{display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "calc(16 * var(--u))"}}>
        <div style={{display: "flex", flexDirection: "column", borderRadius: "calc(14 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447", background: "#120F20"}}>
          <div style={{height: "calc(200 * var(--u))", background: "#7E36B8", padding: "calc(20 * var(--u))", boxSizing: "border-box", display: "flex", alignItems: "flex-end", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(28 * var(--u))", color: "#FFFFFF"}}>{t.violet}</div>
          <div style={{flex: "1", padding: "calc(16 * var(--u)) calc(20 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(15 * var(--u))", color: "#DCD5F6"}}>{"#7E36B8"}</span>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"RGB 126 54 184"}</span>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.45", color: "#A79FC6"}}>{t.violetUse}</span>
          </div>
        </div>
        <div style={{display: "flex", flexDirection: "column", borderRadius: "calc(14 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447", background: "#120F20"}}>
          <div style={{height: "calc(200 * var(--u))", background: "#0B0917", padding: "calc(20 * var(--u))", boxSizing: "border-box", display: "flex", alignItems: "flex-end", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(28 * var(--u))", color: "#DCD5F6", borderBottom: "calc(1 * var(--u)) solid #2C2447"}}>{t.nearBlack}</div>
          <div style={{flex: "1", padding: "calc(16 * var(--u)) calc(20 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(15 * var(--u))", color: "#DCD5F6"}}>{"#0B0917"}</span>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"RGB 11 9 23"}</span>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.45", color: "#A79FC6"}}>{t.nearBlackUse}</span>
          </div>
        </div>
        <div style={{display: "flex", flexDirection: "column", borderRadius: "calc(14 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447", background: "#120F20"}}>
          <div style={{height: "calc(200 * var(--u))", background: "#DCD5F6", padding: "calc(20 * var(--u))", boxSizing: "border-box", display: "flex", alignItems: "flex-end", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(28 * var(--u))", color: "#0B0917"}}>{t.lavender}</div>
          <div style={{flex: "1", padding: "calc(16 * var(--u)) calc(20 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(15 * var(--u))", color: "#DCD5F6"}}>{"#DCD5F6"}</span>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"RGB 220 213 246"}</span>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.45", color: "#A79FC6"}}>{t.lavenderUse}</span>
          </div>
        </div>
        <div style={{display: "flex", flexDirection: "column", borderRadius: "calc(14 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447", background: "#120F20"}}>
          <div style={{height: "calc(200 * var(--u))", background: "#F36AFF", padding: "calc(20 * var(--u))", boxSizing: "border-box", display: "flex", alignItems: "flex-end", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(28 * var(--u))", color: "#0B0917"}}>{t.pink}</div>
          <div style={{flex: "1", padding: "calc(16 * var(--u)) calc(20 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(15 * var(--u))", color: "#DCD5F6"}}>{"#F36AFF"}</span>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"RGB 243 106 255"}</span>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.45", color: "#A79FC6"}}>{t.pinkUse}</span>
          </div>
        </div>
      </div>
      <div style={{display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "calc(48 * var(--u))"}}>
        <div style={{display: "flex", flexDirection: "column", gap: "calc(14 * var(--u))"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", letterSpacing: "0.16em", textTransform: "uppercase", color: "#F36AFF"}}>{t.supportTitle}</span>
          <div style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "calc(10 * var(--u))"}}>
            <div style={{display: "flex", gap: "calc(10 * var(--u))", alignItems: "center"}}>
              <div style={{width: "calc(40 * var(--u))", height: "calc(40 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#A56BE0"}} />
              <div style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: "calc(13 * var(--u))", fontWeight: "600"}}>{t.violet300}</span>
                <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"#A56BE0"}</span>
              </div>
            </div>
            <div style={{display: "flex", gap: "calc(10 * var(--u))", alignItems: "center"}}>
              <div style={{width: "calc(40 * var(--u))", height: "calc(40 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#561F85"}} />
              <div style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: "calc(13 * var(--u))", fontWeight: "600"}}>{t.violet700}</span>
                <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"#561F85"}</span>
              </div>
            </div>
            <div style={{display: "flex", gap: "calc(10 * var(--u))", alignItems: "center"}}>
              <div style={{width: "calc(40 * var(--u))", height: "calc(40 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#8F86B0"}} />
              <div style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: "calc(13 * var(--u))", fontWeight: "600"}}>{t.mutedText}</span>
                <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"#8F86B0"}</span>
              </div>
            </div>
            <div style={{display: "flex", gap: "calc(10 * var(--u))", alignItems: "center"}}>
              <div style={{width: "calc(40 * var(--u))", height: "calc(40 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#120F20", border: "calc(1 * var(--u)) solid #2C2447", boxSizing: "border-box"}} />
              <div style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: "calc(13 * var(--u))", fontWeight: "600"}}>{t.surface1}</span>
                <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"#120F20"}</span>
              </div>
            </div>
            <div style={{display: "flex", gap: "calc(10 * var(--u))", alignItems: "center"}}>
              <div style={{width: "calc(40 * var(--u))", height: "calc(40 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#1A1530", border: "calc(1 * var(--u)) solid #2C2447", boxSizing: "border-box"}} />
              <div style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: "calc(13 * var(--u))", fontWeight: "600"}}>{t.surface2}</span>
                <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"#1A1530"}</span>
              </div>
            </div>
            <div style={{display: "flex", gap: "calc(10 * var(--u))", alignItems: "center"}}>
              <div style={{width: "calc(40 * var(--u))", height: "calc(40 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#2C2447"}} />
              <div style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: "calc(13 * var(--u))", fontWeight: "600"}}>{t.line}</span>
                <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>{"#2C2447"}</span>
              </div>
            </div>
          </div>
          <p style={{margin: "0", fontSize: "calc(13 * var(--u))", lineHeight: "1.5", color: "#A79FC6"}}>{t.supportNote}</p>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "calc(14 * var(--u))"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", letterSpacing: "0.16em", textTransform: "uppercase", color: "#F36AFF"}}>{t.contrastTitle}</span>
          <div style={{display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "calc(8 * var(--u))"}}>
            <div style={{background: "#0B0917", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(10 * var(--u))", padding: "calc(12 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(4 * var(--u))"}}>
              <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))", color: "#DCD5F6"}}>{"Aa"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6"}}>{t.ratio140}</span>
            </div>
            <div style={{background: "#0B0917", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(10 * var(--u))", padding: "calc(12 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(4 * var(--u))"}}>
              <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))", color: "#F36AFF"}}>{"Aa"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6"}}>{t.ratio78}</span>
            </div>
            <div style={{background: "#7E36B8", borderRadius: "calc(10 * var(--u))", padding: "calc(12 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(4 * var(--u))"}}>
              <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))", color: "#FFFFFF"}}>{"Aa"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#FFFFFF"}}>{t.ratio68}</span>
            </div>
            <div style={{background: "#F36AFF", borderRadius: "calc(10 * var(--u))", padding: "calc(12 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(4 * var(--u))"}}>
              <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))", color: "#0B0917"}}>{"Aa"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#0B0917"}}>{t.ratio78}</span>
            </div>
            <div style={{background: "#DCD5F6", borderRadius: "calc(10 * var(--u))", padding: "calc(12 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(4 * var(--u))"}}>
              <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))", color: "#561F85"}}>{"Aa"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#0B0917"}}>{t.ratio77}</span>
            </div>
            <div style={{background: "#0B0917", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(10 * var(--u))", padding: "calc(12 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(4 * var(--u))"}}>
              <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))", color: "#A56BE0"}}>{"Aa"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6"}}>{t.ratio54}</span>
            </div>
            <div style={{background: "#0B0917", border: "calc(1 * var(--u)) dashed #F36AFF", borderRadius: "calc(10 * var(--u))", padding: "calc(12 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(4 * var(--u))"}}>
              <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))", color: "#7E36B8"}}>{"Aa"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#F36AFF"}}>{t.ratio29}</span>
            </div>
            <div style={{background: "#F36AFF", border: "calc(1 * var(--u)) dashed #0B0917", borderRadius: "calc(10 * var(--u))", padding: "calc(12 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(4 * var(--u))"}}>
              <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))", color: "#FFFFFF"}}>{"Aa"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#0B0917"}}>{t.ratio25}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
