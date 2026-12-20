// Generated from the Kov design canvas (UI). Edit the copy in src/content/kov-boards.ts.
import type { KovBoardText } from "@/content/kov-boards";

export const InterfaceSize = { width: 1440, height: 2200 };

export function Interface({ t }: { t: KovBoardText }) {
  return (
    <div style={{width: "calc(1440 * var(--u))", height: "calc(2200 * var(--u))", boxSizing: "border-box", background: "linear-gradient(180deg, #0B0917 0%, #0B0917 34%, #3A1768 46%, #9B45D6 54%, #F36AFF 58%, #F36AFF 60%)", color: "#DCD5F6", fontFamily: "var(--font-inter), sans-serif", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden"}}>
      <div style={{padding: "calc(72 * var(--u)) calc(96 * var(--u)) 0", display: "flex", flexDirection: "column", gap: "calc(14 * var(--u))"}}>
        <h3 style={{margin: "0", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(72 * var(--u))", lineHeight: "1", color: "#F36AFF"}}>{t.uiTitle}</h3>
        <p style={{margin: "0", fontSize: "calc(24 * var(--u))", color: "#DCD5F6"}}>{t.uiSubtitle}</p>
      </div>
      <div style={{padding: "calc(56 * var(--u)) calc(96 * var(--u)) 0", display: "grid", gridTemplateColumns: "calc(480 * var(--u)) minmax(0, 1fr)", gap: "calc(32 * var(--u))"}}>
        <div style={{height: "calc(480 * var(--u))", borderRadius: "calc(20 * var(--u))", background: "#7E36B8", padding: "calc(28 * var(--u))", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-end"}}>
          <svg viewBox="0 0 515 404" aria-hidden="true" style={{alignSelf: "flex-start", width: "calc(120 * var(--u))", height: "calc(94 * var(--u))"}}>
            <path fill="#DCD5F6" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14ZM454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15ZM380 116 L380 136 L402 136 L402 116Z" />
          </svg>
          <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(30 * var(--u))", color: "#FFFFFF"}}>{"7E36B8"}</span>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "calc(200 * var(--u)) minmax(0, 1fr)", gridTemplateRows: "calc(224 * var(--u)) calc(224 * var(--u))", gap: "calc(32 * var(--u))"}}>
          <div style={{borderRadius: "calc(20 * var(--u))", background: "#0B0917", border: "calc(1 * var(--u)) solid #2C2447", padding: "calc(24 * var(--u))", boxSizing: "border-box", display: "flex", alignItems: "flex-end", justifyContent: "flex-end", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))", color: "#DCD5F6"}}>{"0B0917"}</div>
          <div style={{borderRadius: "calc(20 * var(--u))", background: "#DCD5F6", padding: "calc(24 * var(--u))", boxSizing: "border-box", display: "flex", alignItems: "flex-end", justifyContent: "flex-end", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))", color: "#0B0917"}}>{"DCD5F6"}</div>
          <div style={{gridColumn: "1 / span 2", borderRadius: "calc(20 * var(--u))", background: "#F36AFF", padding: "calc(24 * var(--u))", boxSizing: "border-box", display: "flex", alignItems: "flex-end", justifyContent: "flex-end", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(26 * var(--u))", color: "#0B0917"}}>{"F36AFF"}</div>
        </div>
      </div>
      <div style={{padding: "calc(96 * var(--u)) calc(96 * var(--u)) 0", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "calc(32 * var(--u))", height: "calc(560 * var(--u))", boxSizing: "border-box"}}>
        <div style={{display: "flex", flexDirection: "column", gap: "calc(48 * var(--u))"}}>
          <div style={{display: "flex", alignItems: "center", gap: "calc(20 * var(--u))", flexWrap: "wrap"}}>
            <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(52 * var(--u))", color: "#FFFFFF"}}>{"Chakra Petch"}</span>
            <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "600", fontSize: "calc(20 * var(--u))", padding: "calc(6 * var(--u)) calc(18 * var(--u))", border: "calc(1 * var(--u)) solid #DCD5F6", borderRadius: "calc(999 * var(--u))"}}>{"SemiBold"}</span>
            <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(20 * var(--u))", padding: "calc(6 * var(--u)) calc(18 * var(--u))", border: "calc(1 * var(--u)) solid #DCD5F6", borderRadius: "calc(999 * var(--u))"}}>{"Bold"}</span>
          </div>
          <p style={{margin: "0", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "600", fontSize: "calc(24 * var(--u))", lineHeight: "1.5", letterSpacing: "0.04em", color: "#FFFFFF", maxWidth: "calc(520 * var(--u))"}}>{"Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz"}</p>
          <p style={{margin: "0", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "600", fontSize: "calc(24 * var(--u))", letterSpacing: "0.2em", color: "#FFFFFF"}}>{"1234567890"}</p>
          <p style={{margin: "0", fontSize: "calc(16 * var(--u))", lineHeight: "1.5", color: "#FFFFFF", maxWidth: "calc(480 * var(--u))"}}>{t.uiFonts}</p>
        </div>
        <div style={{display: "flex", justifyContent: "flex-end", alignItems: "center"}}><span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(420 * var(--u))", lineHeight: "0.8", letterSpacing: "-0.03em", color: "#F36AFF", textShadow: "0 0 calc(80 * var(--u)) rgba(243, 106, 255, 0.35)"}}>{"Aa"}</span></div>
      </div>
      <div style={{flex: "1", marginTop: "calc(40 * var(--u))", background: "#07060D", borderRadius: "calc(64 * var(--u)) calc(64 * var(--u)) 0 0", padding: "calc(80 * var(--u)) calc(96 * var(--u)) calc(72 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(48 * var(--u))"}}>
        <h4 style={{margin: "0", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(72 * var(--u))", lineHeight: "1", color: "#F36AFF"}}>{"Design System"}</h4>
        <div style={{display: "grid", gridTemplateColumns: "calc(300 * var(--u)) calc(420 * var(--u)) minmax(0, 1fr)", gap: "calc(28 * var(--u))", alignItems: "start"}}>
          <div style={{display: "flex", flexDirection: "column", gap: "calc(28 * var(--u))"}}>
            <div style={{border: "calc(1 * var(--u)) dashed #7E36B8", borderRadius: "calc(6 * var(--u))", padding: "calc(18 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(10 * var(--u))"}}>
              <span style={{display: "inline-flex", alignItems: "center", justifyContent: "center", height: "calc(44 * var(--u))", border: "0", borderRadius: "calc(10 * var(--u))", background: "#7E36B8", color: "#FFFFFF", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(15 * var(--u))"}}>{t.primary}</span>
              <span style={{display: "inline-flex", alignItems: "center", justifyContent: "center", height: "calc(44 * var(--u))", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(10 * var(--u))", background: "#1E1B26", color: "#DCD5F6", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(15 * var(--u))"}}>{t.secondary}</span>
              <div style={{display: "flex", gap: "calc(10 * var(--u))"}}>
                <span style={{display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "1", height: "calc(36 * var(--u))", border: "0", borderRadius: "calc(8 * var(--u))", background: "#F36AFF", color: "#0F0C19", fontWeight: "600", fontSize: "calc(13 * var(--u))"}}>{"Open diff"}</span>
                <span style={{display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "1", height: "calc(36 * var(--u))", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(8 * var(--u))", background: "transparent", color: "#A79FC6", fontWeight: "500", fontSize: "calc(13 * var(--u))"}}>{t.cancel}</span>
              </div>
            </div>
            <div style={{border: "calc(1 * var(--u)) dashed #7E36B8", borderRadius: "calc(6 * var(--u))", padding: "calc(18 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))", background: "#0F0C19"}}>
              <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", height: "calc(40 * var(--u))", padding: "0 calc(12 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#18171D", border: "calc(1 * var(--u)) solid #2C2447", color: "#A79FC6", fontSize: "calc(14 * var(--u))"}}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <span style={{flex: "1", minWidth: "0", background: "transparent", color: "#8F86B0", fontSize: "calc(14 * var(--u))"}}>{"Search"}</span>
              </div>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", letterSpacing: "0.16em", textTransform: "uppercase", color: "#8F86B0", padding: "calc(12 * var(--u)) calc(4 * var(--u)) calc(4 * var(--u))"}}>{"loja-api"}</span>
              <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", height: "calc(36 * var(--u))", padding: "0 calc(10 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#1E1B26", boxShadow: "inset calc(2 * var(--u)) 0 0 #F36AFF"}}>
                <span style={{fontSize: "calc(14 * var(--u))", color: "#ECE8FA"}}>{"Paginate GET /orders"}</span>
                <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#8F86B0"}}>{"17m"}</span>
              </div>
              <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", height: "calc(36 * var(--u))", padding: "0 calc(10 * var(--u))"}}>
                <span style={{fontSize: "calc(14 * var(--u))", color: "#A79FC6"}}>{"Retry payment webh…"}</span>
                <span style={{display: "flex", alignItems: "center", gap: "calc(6 * var(--u))", fontSize: "calc(12 * var(--u))", color: "#B48AEB"}}>
                  <span style={{width: "calc(8 * var(--u))", height: "calc(8 * var(--u))", border: "calc(2 * var(--u)) solid #B48AEB", borderRightColor: "transparent", borderRadius: "50%"}} />
                  {"Working"}
                </span>
              </div>
              <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", height: "calc(36 * var(--u))", padding: "0 calc(10 * var(--u))"}}>
                <span style={{fontSize: "calc(14 * var(--u))", color: "#ECE8FA"}}>{"Best sellers this m…"}</span>
                <span style={{display: "flex", alignItems: "center", gap: "calc(6 * var(--u))", fontSize: "calc(12 * var(--u))", color: "#4CC38A"}}>
                  <span style={{width: "calc(8 * var(--u))", height: "calc(8 * var(--u))", background: "#4CC38A", borderRadius: "50%"}} />
                  {"Done"}
                </span>
              </div>
            </div>
            <div style={{border: "calc(1 * var(--u)) dashed #7E36B8", borderRadius: "calc(6 * var(--u))", padding: "calc(18 * var(--u))", display: "flex", flexWrap: "wrap", gap: "calc(8 * var(--u))"}}>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", fontWeight: "500", padding: "calc(4 * var(--u)) calc(8 * var(--u))", borderRadius: "calc(6 * var(--u))", background: "rgba(76, 195, 138, 0.12)", color: "#4CC38A"}}>{"GET"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", fontWeight: "500", padding: "calc(4 * var(--u)) calc(8 * var(--u))", borderRadius: "calc(6 * var(--u))", background: "rgba(180, 138, 235, 0.14)", color: "#B48AEB"}}>{"POST"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", fontWeight: "500", padding: "calc(4 * var(--u)) calc(8 * var(--u))", borderRadius: "calc(6 * var(--u))", background: "rgba(239, 202, 132, 0.12)", color: "#EFCA84"}}>{"PATCH"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", fontWeight: "500", padding: "calc(4 * var(--u)) calc(8 * var(--u))", borderRadius: "calc(6 * var(--u))", background: "rgba(240, 120, 106, 0.12)", color: "#F0786A"}}>{"DELETE"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", fontWeight: "500", padding: "calc(4 * var(--u)) calc(8 * var(--u))", borderRadius: "calc(6 * var(--u))", border: "calc(1 * var(--u)) solid #2C2447", color: "#4CC38A"}}>{"200 OK · 84 ms"}</span>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", fontWeight: "500", padding: "calc(4 * var(--u)) calc(8 * var(--u))", borderRadius: "calc(6 * var(--u))", border: "calc(1 * var(--u)) solid #2C2447", color: "#F0786A"}}>{"400 Bad Request"}</span>
            </div>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "calc(28 * var(--u))"}}>
            <div style={{border: "calc(1 * var(--u)) dashed #7E36B8", borderRadius: "calc(6 * var(--u))", padding: "calc(18 * var(--u))", display: "flex", gap: "calc(4 * var(--u))", background: "#0F0C19"}}>
              <span style={{display: "inline-flex", alignItems: "center", height: "calc(30 * var(--u))", padding: "0 calc(12 * var(--u))", borderRadius: "calc(7 * var(--u))", background: "#231B30", color: "#ECEAF2", fontSize: "calc(13 * var(--u))"}}>{"Diff"}</span>
              <span style={{display: "inline-flex", alignItems: "center", height: "calc(30 * var(--u))", padding: "0 calc(12 * var(--u))", color: "#8E8A99", fontSize: "calc(13 * var(--u))"}}>{"HTTP"}</span>
              <span style={{display: "inline-flex", alignItems: "center", height: "calc(30 * var(--u))", padding: "0 calc(12 * var(--u))", color: "#8E8A99", fontSize: "calc(13 * var(--u))"}}>{"Database"}</span>
              <span style={{display: "inline-flex", alignItems: "center", height: "calc(30 * var(--u))", padding: "0 calc(12 * var(--u))", color: "#8E8A99", fontSize: "calc(13 * var(--u))"}}>{"Files"}</span>
            </div>
            <div style={{border: "calc(1 * var(--u)) dashed #7E36B8", borderRadius: "calc(6 * var(--u))", padding: "calc(18 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(14 * var(--u))", background: "#111015"}}>
              <div style={{alignSelf: "flex-end", maxWidth: "calc(330 * var(--u))", background: "#1E1B26", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(12 * var(--u)) calc(14 * var(--u))", fontSize: "calc(13 * var(--u))", lineHeight: "1.5", color: "#ECE8FA"}}>{t.uiPrompt}</div>
              <div style={{display: "flex", flexDirection: "column", gap: "calc(8 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#A79FC6"}}>
                <span style={{display: "flex", alignItems: "center", gap: "calc(8 * var(--u))"}}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#B48AEB" strokeWidth="2" aria-hidden="true" style={{width: "calc(14 * var(--u))", height: "calc(14 * var(--u))"}}>
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                  {"Tasks 5/5"}
                </span>
                <span style={{display: "flex", alignItems: "center", gap: "calc(8 * var(--u))"}}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#B48AEB" strokeWidth="2" aria-hidden="true" style={{width: "calc(14 * var(--u))", height: "calc(14 * var(--u))"}}>
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                  </svg>
                  {"Changed 2 files and ran 1 command"}
                </span>
                <span style={{display: "flex", alignItems: "center", gap: "calc(8 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))"}}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#B48AEB" strokeWidth="2" aria-hidden="true" style={{width: "calc(14 * var(--u))", height: "calc(14 * var(--u))"}}>
                    <path d="m4 17 6-6-6-6" />
                    <path d="M12 19h8" />
                  </svg>
                  {"npm test"}
                </span>
              </div>
              <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(20 * var(--u))", color: "#ECE8FA"}}>{"Done"}</span>
              <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.5", color: "#A79FC6"}}>
                <code style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", background: "#1E1B26", color: "#ECE8FA", padding: "calc(2 * var(--u)) calc(6 * var(--u))", borderRadius: "calc(4 * var(--u))"}}>{"GET /orders"}</code>
                {" "}{t.uiPaginates}
              </span>
            </div>
            <div style={{border: "calc(1 * var(--u)) dashed #7E36B8", borderRadius: "calc(6 * var(--u))", padding: "calc(18 * var(--u))", background: "#111015"}}>
              {"\n"}
              <div style={{background: "#18171D", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(14 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(18 * var(--u))"}}>
                <span style={{fontSize: "calc(13 * var(--u))", color: "#8F86B0"}}>{"Ask anything. @ files, $ skills, / commands"}</span>
                <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#8F86B0" strokeWidth="2" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
                    <path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5" />
                  </svg>
                  <span style={{width: "calc(36 * var(--u))", height: "calc(36 * var(--u))", borderRadius: "50%", border: "0", background: "#2C2A33", display: "flex", alignItems: "center", justifyContent: "center"}}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
                      <path d="M12 19V5" />
                      <path d="m5 12 7-7 7 7" />
                    </svg>
                  </span>
                </div>
              </div>
              {"\n"}
            </div>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "calc(28 * var(--u))"}}>
            <div style={{border: "calc(1 * var(--u)) dashed #7E36B8", borderRadius: "calc(6 * var(--u))", padding: "calc(18 * var(--u))", background: "#111015", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", lineHeight: "calc(24 * var(--u))"}}>
              {"\n"}
              <div style={{display: "flex", justifyContent: "space-between", padding: "0 calc(4 * var(--u)) calc(10 * var(--u))", fontFamily: "var(--font-inter), sans-serif", fontSize: "calc(13 * var(--u))"}}>
                <span style={{color: "#ECE8FA"}}>{"src/routes/orders.ts"}</span>
                <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))"}}>
                  <span style={{color: "#4CC38A"}}>{"+19"}</span>
                  {" "}
                  <span style={{color: "#F0786A"}}>{"−3"}</span>
                </span>
              </div>
              {"\n"}
              <div style={{display: "flex", background: "rgba(240, 120, 106, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #F0786A"}}>
                <span style={{width: "calc(36 * var(--u))", textAlign: "right", paddingRight: "calc(12 * var(--u))", color: "#F0786A"}}>{"10"}</span>
                <span style={{color: "#DCD5F6"}}>
                  {"res."}
                  <span style={{color: "#B48AEB"}}>{"json"}</span>
                  {"({ data: rows });"}
                </span>
              </div>
              {"\n"}
              <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
                <span style={{width: "calc(36 * var(--u))", textAlign: "right", paddingRight: "calc(12 * var(--u))", color: "#4CC38A"}}>{"24"}</span>
                <span style={{color: "#DCD5F6"}}>
                  <span style={{color: "#F36AFF"}}>{"const"}</span>
                  {" "}{"page = rows."}
                  <span style={{color: "#B48AEB"}}>{"slice"}</span>
                  {"("}
                  <span style={{color: "#EFCA84"}}>{"0"}</span>
                  {", limit);"}
                </span>
              </div>
              {"\n"}
              <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
                <span style={{width: "calc(36 * var(--u))", textAlign: "right", paddingRight: "calc(12 * var(--u))", color: "#4CC38A"}}>{"25"}</span>
                <span style={{color: "#DCD5F6"}}>
                  <span style={{color: "#F36AFF"}}>{"const"}</span>
                  {" "}{"next = rows.length > limit;"}
                </span>
              </div>
              {"\n"}
              <div style={{display: "flex"}}>
                <span style={{width: "calc(36 * var(--u))", textAlign: "right", paddingRight: "calc(12 * var(--u))", color: "#6E6690"}}>{"26"}</span>
                <span style={{color: "#DCD5F6"}}>
                  {"res."}
                  <span style={{color: "#B48AEB"}}>{"json"}</span>
                  {"({ data: page,"}{" "}
                  <span style={{color: "#9EE6C0"}}>{"\"nextCursor\""}</span>
                  {" "}{"});"}
                </span>
              </div>
              {"\n"}
              <div style={{display: "flex"}}>
                <span style={{width: "calc(36 * var(--u))", textAlign: "right", paddingRight: "calc(12 * var(--u))", color: "#6E6690"}}>{"27"}</span>
                <span style={{color: "#6E6690"}}>{t.uiCursorComment}</span>
              </div>
              {"\n"}
            </div>
            <div style={{border: "calc(1 * var(--u)) dashed #7E36B8", borderRadius: "calc(6 * var(--u))", padding: "calc(18 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(14 * var(--u))"}}>
              <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", letterSpacing: "0.16em", textTransform: "uppercase", color: "#8F86B0"}}>{t.productTokens}</span>
              <div style={{display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "calc(10 * var(--u))"}}>
                <div style={{display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
                  <div style={{height: "calc(44 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#111015", border: "calc(1 * var(--u)) solid #2C2447"}} />
                  <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6"}}>{"bg #111015"}</span>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
                  <div style={{height: "calc(44 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#0F0C19", border: "calc(1 * var(--u)) solid #2C2447"}} />
                  <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6"}}>{"side #0F0C19"}</span>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
                  <div style={{height: "calc(44 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#18171D", border: "calc(1 * var(--u)) solid #2C2447"}} />
                  <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6"}}>{"box #18171D"}</span>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
                  <div style={{height: "calc(44 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#1E1B26", border: "calc(1 * var(--u)) solid #2C2447"}} />
                  <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6"}}>{"raised #1E1B26"}</span>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
                  <div style={{height: "calc(44 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#4CC38A"}} />
                  <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6"}}>{"success #4CC38A"}</span>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
                  <div style={{height: "calc(44 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#F0786A"}} />
                  <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6"}}>{"danger #F0786A"}</span>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
                  <div style={{height: "calc(44 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#EFCA84"}} />
                  <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6"}}>{"warn #EFCA84"}</span>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "calc(6 * var(--u))"}}>
                  <div style={{height: "calc(44 * var(--u))", borderRadius: "calc(8 * var(--u))", background: "#B48AEB"}} />
                  <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6"}}>{"info #B48AEB"}</span>
                </div>
              </div>
              <div style={{display: "flex", gap: "calc(14 * var(--u))", alignItems: "flex-end", paddingTop: "calc(6 * var(--u))"}}>
                <div style={{width: "calc(44 * var(--u))", height: "calc(44 * var(--u))", border: "calc(1 * var(--u)) solid #A56BE0", borderRadius: "calc(6 * var(--u))"}} />
                <div style={{width: "calc(44 * var(--u))", height: "calc(44 * var(--u))", border: "calc(1 * var(--u)) solid #A56BE0", borderRadius: "calc(10 * var(--u))"}} />
                <div style={{width: "calc(44 * var(--u))", height: "calc(44 * var(--u))", border: "calc(1 * var(--u)) solid #A56BE0", borderRadius: "calc(14 * var(--u))"}} />
                <div style={{width: "calc(44 * var(--u))", height: "calc(44 * var(--u))", border: "calc(1 * var(--u)) solid #A56BE0", borderRadius: "calc(20 * var(--u))"}} />
                <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A79FC6", lineHeight: "1.5"}}>
                  {t.radii}
                  <br />
                  {t.spacing}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
