// Generated from the Kov design canvas (Aplicacoes). Edit the copy in src/content/kov-boards.ts.
/* eslint-disable @next/next/no-img-element */
import type { KovBoardText } from "@/content/kov-boards";

export const ApplicationsSize = { width: 1440, height: 1260 };

export function Applications({ t }: { t: KovBoardText }) {
  return (
    <div style={{width: "calc(1440 * var(--u))", height: "calc(1260 * var(--u))", boxSizing: "border-box", background: "#0B0917", color: "#DCD5F6", fontFamily: "var(--font-inter), sans-serif", padding: "calc(96 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(28 * var(--u))"}}>
      <div style={{display: "flex", alignItems: "center"}}>
        <span style={{width: "calc(48 * var(--u))", height: "calc(48 * var(--u))", borderRadius: "50%", background: "#1A1530", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(15 * var(--u))"}}>{"02"}</span>
        <span style={{height: "calc(48 * var(--u))", padding: "0 calc(22 * var(--u))", marginLeft: "calc(-6 * var(--u))", borderRadius: "calc(999 * var(--u))", background: "#F36AFF", color: "#0B0917", display: "inline-flex", alignItems: "center", fontWeight: "600", fontSize: "calc(16 * var(--u))"}}>{t.appsPill}</span>
      </div>
      <h3 style={{margin: "0", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(72 * var(--u))", lineHeight: "1.02", color: "#FFFFFF"}}>{t.appsTitle}</h3>
      <p style={{margin: "0", maxWidth: "calc(980 * var(--u))", fontSize: "calc(20 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>{t.appsLead}</p>
      <div style={{display: "grid", gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 1fr)", gridTemplateRows: "calc(380 * var(--u)) calc(380 * var(--u))", gap: "calc(24 * var(--u))", marginTop: "calc(20 * var(--u))"}}>
        <div style={{gridRow: "1 / span 2", borderRadius: "calc(24 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447"}}>
          <img src="/kov/photos/browser.jpg" alt={t.altBrowser} loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "0% 50%", display: "block"}} />
        </div>
        <div style={{borderRadius: "calc(24 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447"}}>
          <img src="/kov/photos/iphone.jpg" alt={t.altPhone} loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "75% 40%", display: "block"}} />
        </div>
        <div style={{borderRadius: "calc(24 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447"}}>
          <img src="/kov/photos/keys.jpg" alt={t.altKeys} loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"}} />
        </div>
      </div>
    </div>
  );
}
