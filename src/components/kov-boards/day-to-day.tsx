// Generated from the Kov design canvas (Aplicacoes2). Edit the copy in src/content/kov-boards.ts.
/* eslint-disable @next/next/no-img-element */
import type { KovBoardText } from "@/content/kov-boards";
import { ChatScreen } from "./chat-screen";

export const DayToDaySize = { width: 1440, height: 1260 };

export function DayToDay({ t }: { t: KovBoardText }) {
  return (
    <div style={{width: "calc(1440 * var(--u))", height: "calc(1260 * var(--u))", boxSizing: "border-box", background: "#0B0917", color: "#DCD5F6", fontFamily: "var(--font-inter), sans-serif", padding: "calc(96 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(28 * var(--u))"}}>
      <div style={{display: "flex", alignItems: "center"}}>
        <span style={{width: "calc(48 * var(--u))", height: "calc(48 * var(--u))", borderRadius: "50%", background: "#1A1530", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(15 * var(--u))"}}>{"03"}</span>
        <span style={{height: "calc(48 * var(--u))", padding: "0 calc(22 * var(--u))", marginLeft: "calc(-6 * var(--u))", borderRadius: "calc(999 * var(--u))", background: "#F36AFF", color: "#0B0917", display: "inline-flex", alignItems: "center", fontWeight: "600", fontSize: "calc(16 * var(--u))"}}>{t.dailyPill}</span>
      </div>
      <h3 style={{margin: "0", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(72 * var(--u))", lineHeight: "1.02", color: "#FFFFFF"}}>{t.dailyTitle}</h3>
      <p style={{margin: "0", maxWidth: "calc(980 * var(--u))", fontSize: "calc(20 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>{t.dailyLead}</p>
      <div style={{display: "grid", gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 1fr)", gridTemplateRows: "calc(380 * var(--u)) calc(380 * var(--u))", gap: "calc(24 * var(--u))", marginTop: "calc(20 * var(--u))"}}>
        <div style={{gridRow: "1 / span 2", borderRadius: "calc(24 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447", position: "relative"}}>
          <div style={{position: "absolute", inset: "0", background: "radial-gradient(ellipse 70% 55% at 50% 42%, #7E36B8 0%, #3A1768 45%, #0B0917 100%)"}} />
          {"\n"}
          <div style={{position: "absolute", left: "50%", top: "calc(186 * var(--u))", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center"}}>
            <div style={{width: "calc(566 * var(--u))", height: "calc(366 * var(--u))", boxSizing: "border-box", padding: "calc(14 * var(--u)) calc(14 * var(--u)) calc(16 * var(--u))", background: "#0A090D", borderRadius: "calc(22 * var(--u)) calc(22 * var(--u)) calc(6 * var(--u)) calc(6 * var(--u))", border: "calc(2 * var(--u)) solid #3B3743", boxShadow: "0 calc(40 * var(--u)) calc(80 * var(--u)) rgba(0, 0, 0, 0.6)"}}>
              {"\n"}
              <div style={{width: "calc(538 * var(--u))", height: "calc(333 * var(--u))", overflow: "hidden", borderRadius: "calc(6 * var(--u))"}}>
                <div style={{width: "calc(1344 * var(--u))", height: "calc(832 * var(--u))", transform: "scale(0.4)", transformOrigin: "0 0"}}>
                  <ChatScreen t={t} />
                </div>
              </div>
              {"\n"}
            </div>
            <div style={{width: "calc(658 * var(--u))", height: "calc(18 * var(--u))", background: "linear-gradient(180deg, #C9C6D1 0%, #8E8A99 60%, #5B5866 100%)", borderRadius: "calc(2 * var(--u)) calc(2 * var(--u)) calc(18 * var(--u)) calc(18 * var(--u))", position: "relative"}}>
              <div style={{position: "absolute", left: "50%", top: "0", width: "calc(120 * var(--u))", height: "calc(7 * var(--u))", transform: "translateX(-50%)", background: "#6E6A78", borderRadius: "0 0 calc(8 * var(--u)) calc(8 * var(--u))"}} />
            </div>
            <div style={{width: "calc(598 * var(--u))", height: "calc(30 * var(--u))", background: "radial-gradient(ellipse at 50% 0%, rgba(0, 0, 0, 0.65), transparent 70%)"}} />
          </div>
          {"\n"}
          <div style={{position: "absolute", left: "calc(32 * var(--u))", bottom: "calc(28 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", letterSpacing: "0.16em", textTransform: "uppercase", color: "#DCD5F6"}}>{t.chatDiffTab}</div>
        </div>
        <div style={{borderRadius: "calc(24 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447", position: "relative"}}>
          <div style={{position: "absolute", inset: "0", background: "linear-gradient(135deg, #F36AFF 0%, #A24FD0 40%, #3A1768 100%)"}} />
          {"\n"}
          <div style={{position: "absolute", left: "calc(-40 * var(--u))", top: "calc(-60 * var(--u))", width: "calc(360 * var(--u))", height: "calc(360 * var(--u))", borderRadius: "50%", background: "rgba(255, 255, 255, 0.18)", filter: "blur(calc(60 * var(--u)))"}} />
          {"\n"}
          <div style={{position: "absolute", left: "50%", top: "calc(118 * var(--u))", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "calc(8 * var(--u))"}}>
            <span style={{padding: "calc(6 * var(--u)) calc(12 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "rgba(20, 16, 30, 0.78)", color: "#FFFFFF", fontSize: "calc(14 * var(--u))", fontWeight: "500"}}>{"Kov"}</span>
            <span style={{width: "calc(10 * var(--u))", height: "calc(10 * var(--u))", transform: "rotate(45deg)", marginTop: "calc(-13 * var(--u))", background: "rgba(20, 16, 30, 0.78)"}} />
          </div>
          {"\n"}
          <div style={{position: "absolute", left: "50%", bottom: "calc(70 * var(--u))", transform: "translateX(-50%)", display: "flex", alignItems: "flex-end", gap: "calc(12 * var(--u))", padding: "calc(12 * var(--u)) calc(16 * var(--u)) calc(16 * var(--u))", borderRadius: "calc(26 * var(--u))", background: "rgba(255, 255, 255, 0.22)", boxShadow: "inset 0 0 0 calc(1 * var(--u)) rgba(255, 255, 255, 0.35), 0 calc(20 * var(--u)) calc(50 * var(--u)) rgba(11, 9, 23, 0.35)"}}>
            <div style={{width: "calc(64 * var(--u))", height: "calc(64 * var(--u))", borderRadius: "calc(16 * var(--u))", background: "linear-gradient(180deg, #4C4A55, #2A2830)", boxShadow: "inset 0 0 0 calc(1 * var(--u)) rgba(255, 255, 255, 0.12)", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(30 * var(--u))", height: "calc(30 * var(--u))"}}>
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </div>
            <div style={{width: "calc(64 * var(--u))", height: "calc(64 * var(--u))", borderRadius: "calc(16 * var(--u))", background: "linear-gradient(180deg, #2B2A33, #111015)", boxShadow: "inset 0 0 0 calc(1 * var(--u)) rgba(255, 255, 255, 0.12)", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#4CC38A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(30 * var(--u))", height: "calc(30 * var(--u))"}}>
                <path d="m4 17 6-6-6-6" />
                <path d="M12 19h8" />
              </svg>
            </div>
            <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "calc(6 * var(--u))"}}>
              <img src="/kov/icons/padrao.png" alt={t.altDock} loading="lazy" decoding="async" style={{width: "calc(92 * var(--u))", height: "calc(92 * var(--u))", borderRadius: "calc(22 * var(--u))", objectFit: "cover", boxShadow: "0 calc(12 * var(--u)) calc(30 * var(--u)) rgba(11, 9, 23, 0.5)"}} />
              <span style={{width: "calc(5 * var(--u))", height: "calc(5 * var(--u))", borderRadius: "50%", background: "#FFFFFF"}} />
            </div>
            <div style={{width: "calc(64 * var(--u))", height: "calc(64 * var(--u))", borderRadius: "calc(16 * var(--u))", background: "linear-gradient(180deg, #5E4A9E, #2E2257)", boxShadow: "inset 0 0 0 calc(1 * var(--u)) rgba(255, 255, 255, 0.12)", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(30 * var(--u))", height: "calc(30 * var(--u))"}}>
                <ellipse cx="12" cy="5" rx="8" ry="3" />
                <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
                <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
              </svg>
            </div>
            <div style={{width: "calc(64 * var(--u))", height: "calc(64 * var(--u))", borderRadius: "calc(16 * var(--u))", background: "linear-gradient(180deg, #4C4A55, #2A2830)", boxShadow: "inset 0 0 0 calc(1 * var(--u)) rgba(255, 255, 255, 0.12)", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(30 * var(--u))", height: "calc(30 * var(--u))"}}>
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18" />
                <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18" />
              </svg>
            </div>
          </div>
        </div>
        <div style={{borderRadius: "calc(24 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447", position: "relative"}}>
          <div style={{position: "absolute", inset: "0", background: "radial-gradient(ellipse 80% 70% at 80% 100%, rgba(126, 54, 184, 0.55), transparent 70%), #0F0C19"}} />
          {"\n"}
          <div style={{position: "absolute", right: "calc(-30 * var(--u))", bottom: "calc(-40 * var(--u))", opacity: "0.18"}}>
            <svg viewBox="0 0 515 404" aria-hidden="true" style={{width: "calc(300 * var(--u))", height: "calc(235 * var(--u))"}}>
              <path fill="#A56BE0" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14ZM454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15ZM380 116 L380 136 L402 136 L402 116Z" />
            </svg>
          </div>
          {"\n"}
          <div style={{position: "absolute", left: "calc(40 * var(--u))", right: "calc(40 * var(--u))", top: "calc(50 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(12 * var(--u))"}}>
            <div style={{display: "flex", gap: "calc(12 * var(--u))", alignItems: "flex-start", padding: "calc(14 * var(--u)) calc(16 * var(--u))", borderRadius: "calc(18 * var(--u))", background: "rgba(30, 27, 38, 0.82)", boxShadow: "inset 0 0 0 calc(1 * var(--u)) rgba(255, 255, 255, 0.08), 0 calc(16 * var(--u)) calc(40 * var(--u)) rgba(0, 0, 0, 0.4)"}}>
              <img src="/kov/icons/padrao.png" alt="" loading="lazy" decoding="async" style={{width: "calc(38 * var(--u))", height: "calc(38 * var(--u))", borderRadius: "calc(9 * var(--u))", objectFit: "cover", flexShrink: "0"}} />
              <div style={{flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "calc(2 * var(--u))"}}>
                <div style={{display: "flex", justifyContent: "space-between", gap: "calc(8 * var(--u))"}}>
                  <span style={{fontSize: "calc(14 * var(--u))", fontWeight: "600", color: "#ECEAF2"}}>{"loja-api · Done"}</span>
                  <span style={{fontSize: "calc(12 * var(--u))", color: "#8E8A99", whiteSpace: "nowrap"}}>{t.now}</span>
                </div>
                <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.4", color: "#B9B5C4"}}>{t.notifyDone}</span>
              </div>
            </div>
            <div style={{display: "flex", gap: "calc(12 * var(--u))", alignItems: "flex-start", padding: "calc(14 * var(--u)) calc(16 * var(--u))", borderRadius: "calc(18 * var(--u))", background: "rgba(30, 27, 38, 0.82)", boxShadow: "inset 0 0 0 calc(1 * var(--u)) rgba(255, 255, 255, 0.08), 0 calc(16 * var(--u)) calc(40 * var(--u)) rgba(0, 0, 0, 0.4)"}}>
              <img src="/kov/icons/padrao.png" alt="" loading="lazy" decoding="async" style={{width: "calc(38 * var(--u))", height: "calc(38 * var(--u))", borderRadius: "calc(9 * var(--u))", objectFit: "cover", flexShrink: "0"}} />
              <div style={{flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "calc(2 * var(--u))"}}>
                <div style={{display: "flex", justifyContent: "space-between", gap: "calc(8 * var(--u))"}}>
                  <span style={{fontSize: "calc(14 * var(--u))", fontWeight: "600", color: "#ECEAF2"}}>{"loja-api · Database"}</span>
                  <span style={{fontSize: "calc(12 * var(--u))", color: "#8E8A99", whiteSpace: "nowrap"}}>{"2 min"}</span>
                </div>
                <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.4", color: "#B9B5C4"}}>{t.notifyDatabase}</span>
              </div>
            </div>
            <div style={{display: "flex", gap: "calc(12 * var(--u))", alignItems: "flex-start", padding: "calc(14 * var(--u)) calc(16 * var(--u))", borderRadius: "calc(18 * var(--u))", background: "rgba(30, 27, 38, 0.82)", boxShadow: "inset 0 0 0 calc(1 * var(--u)) rgba(255, 255, 255, 0.08), 0 calc(16 * var(--u)) calc(40 * var(--u)) rgba(0, 0, 0, 0.4)"}}>
              <img src="/kov/icons/padrao.png" alt="" loading="lazy" decoding="async" style={{width: "calc(38 * var(--u))", height: "calc(38 * var(--u))", borderRadius: "calc(9 * var(--u))", objectFit: "cover", flexShrink: "0"}} />
              <div style={{flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "calc(2 * var(--u))"}}>
                <div style={{display: "flex", justifyContent: "space-between", gap: "calc(8 * var(--u))"}}>
                  <span style={{fontSize: "calc(14 * var(--u))", fontWeight: "600", color: "#ECEAF2"}}>{"portfolio · Limited"}</span>
                  <span style={{fontSize: "calc(12 * var(--u))", color: "#8E8A99", whiteSpace: "nowrap"}}>{"8 min"}</span>
                </div>
                <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.4", color: "#B9B5C4"}}>{t.notifyLimited}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
