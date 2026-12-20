// Generated from the Kov design canvas (Prints). Edit the copy in src/content/kov-boards.ts.
import type { KovBoardText } from "@/content/kov-boards";
import { ChatScreen } from "./chat-screen";

export const ScreenshotsSize = { width: 1440, height: 1160 };

export function Screenshots({ t }: { t: KovBoardText }) {
  return (
    <div style={{width: "calc(1440 * var(--u))", height: "calc(1160 * var(--u))", boxSizing: "border-box", background: "#0B0917", color: "#DCD5F6", fontFamily: "var(--font-inter), sans-serif", padding: "calc(56 * var(--u)) calc(80 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(32 * var(--u))"}}>
      <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
        <div style={{display: "flex", flexDirection: "column", gap: "calc(8 * var(--u))"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", letterSpacing: "0.2em", textTransform: "uppercase", color: "#8F86B0"}}>{t.shotsKicker}</span>
          <h3 style={{margin: "0", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(56 * var(--u))", lineHeight: "1.05"}}>{t.shotsTitle}</h3>
        </div>
        <p style={{margin: "0", maxWidth: "calc(480 * var(--u))", fontSize: "calc(15 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>{t.shotsLead}</p>
      </div>
      <div style={{display: "grid", gridTemplateColumns: "calc(760 * var(--u)) minmax(0, 1fr)", gap: "calc(32 * var(--u))"}}>
        <div style={{display: "flex", flexDirection: "column", gap: "calc(12 * var(--u))"}}>
          <div style={{position: "relative", height: "calc(475 * var(--u))", borderRadius: "calc(14 * var(--u))", overflow: "hidden", backgroundColor: "#0B0917", backgroundImage: "radial-gradient(#2C2447 calc(1 * var(--u)), transparent calc(1.5 * var(--u)))", backgroundSize: "calc(24 * var(--u)) calc(24 * var(--u))", border: "calc(1 * var(--u)) solid #2C2447"}}>
            {"\n"}
            <div style={{position: "absolute", left: "calc(40 * var(--u))", top: "calc(28 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontWeight: "500", fontSize: "calc(12 * var(--u))", letterSpacing: "0.18em", textTransform: "uppercase", color: "#8F86B0"}}>{t.chatTab}</div>
            {"\n"}
            <div aria-hidden="true" style={{position: "absolute", right: "calc(40 * var(--u))", top: "calc(24 * var(--u))", display: "grid", gridTemplateColumns: "repeat(3, calc(10 * var(--u)))"}}>
              <div style={{width: "calc(10 * var(--u))", height: "calc(10 * var(--u))"}} />
              <div style={{width: "calc(10 * var(--u))", height: "calc(10 * var(--u))"}} />
              <div style={{width: "calc(10 * var(--u))", height: "calc(10 * var(--u))", background: "#7E36B8"}} />
              <div style={{width: "calc(10 * var(--u))", height: "calc(10 * var(--u))"}} />
              <div style={{width: "calc(10 * var(--u))", height: "calc(10 * var(--u))", background: "#561F85"}} />
              <div style={{width: "calc(10 * var(--u))", height: "calc(10 * var(--u))"}} />
            </div>
            {"\n"}
            <div style={{position: "absolute", left: "calc(40 * var(--u))", top: "calc(64 * var(--u))", width: "calc(680 * var(--u))", height: "calc(421 * var(--u))", borderRadius: "calc(16 * var(--u))", boxShadow: "0 calc(30 * var(--u)) calc(100 * var(--u)) rgba(126, 54, 184, 0.35)"}}>
              <div style={{width: "calc(1344 * var(--u))", height: "calc(832 * var(--u))", transform: "scale(0.506)", transformOrigin: "0 0"}}>
                <ChatScreen t={t} />
              </div>
            </div>
            {"\n"}
          </div>
          <span style={{fontSize: "calc(13 * var(--u))", color: "#8F86B0"}}>{t.shotsExample}</span>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "0"}}>
          <div style={{display: "grid", gridTemplateColumns: "calc(120 * var(--u)) minmax(0, 1fr)", gap: "calc(16 * var(--u))", padding: "calc(12 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#A56BE0"}}>{t.formats}</span>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.5"}}>{"1920×1200 site · 1600×1000 card · 1200×630 OG · 1080×1350 post"}</span>
          </div>
          <div style={{display: "grid", gridTemplateColumns: "calc(120 * var(--u)) minmax(0, 1fr)", gap: "calc(16 * var(--u))", padding: "calc(12 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#A56BE0"}}>{t.background}</span>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.5"}}>{t.backgroundSpec}</span>
          </div>
          <div style={{display: "grid", gridTemplateColumns: "calc(120 * var(--u)) minmax(0, 1fr)", gap: "calc(16 * var(--u))", padding: "calc(12 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#A56BE0"}}>{t.window}</span>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.5"}}>{t.windowSpec}</span>
          </div>
          <div style={{display: "grid", gridTemplateColumns: "calc(120 * var(--u)) minmax(0, 1fr)", gap: "calc(16 * var(--u))", padding: "calc(12 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#A56BE0"}}>{t.label}</span>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.5"}}>{t.labelSpecShots}</span>
          </div>
          <div style={{display: "grid", gridTemplateColumns: "calc(120 * var(--u)) minmax(0, 1fr)", gap: "calc(16 * var(--u))", padding: "calc(12 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#A56BE0"}}>{t.content}</span>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.5"}}>{t.contentSpec}</span>
          </div>
          <div style={{display: "grid", gridTemplateColumns: "calc(120 * var(--u)) minmax(0, 1fr)", gap: "calc(16 * var(--u))", padding: "calc(12 * var(--u)) 0", borderTop: "calc(1 * var(--u)) solid #2C2447", borderBottom: "calc(1 * var(--u)) solid #2C2447"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#F36AFF"}}>{t.reference}</span>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.5"}}>{t.referenceSpec}</span>
          </div>
        </div>
      </div>
      <div style={{display: "flex", flexDirection: "column", gap: "calc(12 * var(--u))"}}>
        <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", letterSpacing: "0.16em", textTransform: "uppercase", color: "#F36AFF"}}>{t.briefTitle}</span>
        <div style={{background: "#07060D", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(24 * var(--u)) calc(28 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", lineHeight: "calc(21 * var(--u))", color: "#DCD5F6", whiteSpace: "pre-wrap", columns: "2", columnGap: "calc(48 * var(--u))"}}>
          <span style={{color: "#6E6690"}}>{t.briefHeader}</span>
          {"\n"}{":root {"}{"\n  "}
          <span style={{color: "#B48AEB"}}>{"--kov-violet"}</span>
          {": #7E36B8;"}{"  "}
          <span style={{color: "#6E6690"}}>{t.briefBrand}</span>
          {"\n  "}
          <span style={{color: "#B48AEB"}}>{"--kov-violet-300"}</span>
          {": #A56BE0;"}{"  "}
          <span style={{color: "#6E6690"}}>{t.briefText}</span>
          {"\n  "}
          <span style={{color: "#B48AEB"}}>{"--kov-lavender"}</span>
          {": #DCD5F6;"}{"  "}
          <span style={{color: "#6E6690"}}>{t.briefLogo}</span>
          {"\n  "}
          <span style={{color: "#B48AEB"}}>{"--kov-pink"}</span>
          {": #F36AFF;"}{"  "}
          <span style={{color: "#6E6690"}}>{t.briefHighlight}</span>
          {"\n  "}
          <span style={{color: "#B48AEB"}}>{"--bg"}</span>
          {": #111015;"}{"  "}
          <span style={{color: "#6E6690"}}>{t.briefPanels}</span>
          {"\n  "}
          <span style={{color: "#B48AEB"}}>{"--sidebar"}</span>
          {": #0F0C19;"}{"\n  "}
          <span style={{color: "#B48AEB"}}>{"--surface"}</span>
          {": #18171D;"}{"  "}
          <span style={{color: "#6E6690"}}>{"/* composer */"}</span>
          {"\n  "}
          <span style={{color: "#B48AEB"}}>{"--raised"}</span>
          {": #1E1B26;"}{"  "}
          <span style={{color: "#6E6690"}}>{t.briefBubble}</span>
          {"\n  "}
          <span style={{color: "#B48AEB"}}>{"--tab-active"}</span>
          {": #231B30;"}{"\n  "}
          <span style={{color: "#B48AEB"}}>{"--line"}</span>
          {": #26252C;"}{"\n  "}
          <span style={{color: "#B48AEB"}}>{"--ok"}</span>
          {": #4CC38A;"}{" "}
          <span style={{color: "#B48AEB"}}>{"--warn"}</span>
          {": #EFCA84;"}{" "}
          <span style={{color: "#B48AEB"}}>{"--err"}</span>
          {": #F0786A;"}{"\n  "}
          <span style={{color: "#B48AEB"}}>{"--font-brand"}</span>
          {": \"Chakra Petch\" 700;"}{"\n  "}
          <span style={{color: "#B48AEB"}}>{"--font-ui"}</span>
          {": \"Inter\" 400–600;"}{"\n  "}
          <span style={{color: "#B48AEB"}}>{"--font-code"}</span>
          {": \"JetBrains Mono\" 400–500;\n}"}{"\n"}
          <span style={{color: "#6E6690"}}>{t.briefRules}</span>
          {"\n"}
          <span style={{color: "#F36AFF"}}>{"1."}</span>
          {" "}{t.brief1}{"\n"}
          <span style={{color: "#F36AFF"}}>{"2."}</span>
          {" "}{t.brief2}{"\n"}
          <span style={{color: "#F36AFF"}}>{"3."}</span>
          {" "}{t.brief3}{"\n"}
          <span style={{color: "#F36AFF"}}>{"4."}</span>
          {" "}{t.brief4}{"\n"}
          <span style={{color: "#F36AFF"}}>{"5."}</span>
          {" "}{t.brief5}{"\n"}
          <span style={{color: "#F36AFF"}}>{"6."}</span>
          {" "}{t.brief6}
        </div>
      </div>
    </div>
  );
}
