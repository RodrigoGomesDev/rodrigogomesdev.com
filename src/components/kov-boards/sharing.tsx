// Generated from the Kov design canvas (Aplicacoes3). Edit the copy in src/content/kov-boards.ts.
/* eslint-disable @next/next/no-img-element */
import type { KovBoardText } from "@/content/kov-boards";

export const SharingSize = { width: 1440, height: 1260 };

export function Sharing({ t }: { t: KovBoardText }) {
  return (
    <div style={{width: "calc(1440 * var(--u))", height: "calc(1260 * var(--u))", boxSizing: "border-box", background: "#0B0917", color: "#DCD5F6", fontFamily: "var(--font-inter), sans-serif", padding: "calc(96 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(28 * var(--u))"}}>
      <div style={{display: "flex", alignItems: "center"}}>
        <span style={{width: "calc(48 * var(--u))", height: "calc(48 * var(--u))", borderRadius: "50%", background: "#1A1530", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(15 * var(--u))"}}>{"04"}</span>
        <span style={{height: "calc(48 * var(--u))", padding: "0 calc(22 * var(--u))", marginLeft: "calc(-6 * var(--u))", borderRadius: "calc(999 * var(--u))", background: "#F36AFF", color: "#0B0917", display: "inline-flex", alignItems: "center", fontWeight: "600", fontSize: "calc(16 * var(--u))"}}>{t.sharePill}</span>
      </div>
      <h3 style={{margin: "0", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(72 * var(--u))", lineHeight: "1.02", color: "#FFFFFF"}}>{t.shareTitle}</h3>
      <p style={{margin: "0", maxWidth: "calc(980 * var(--u))", fontSize: "calc(20 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>{t.shareLead}</p>
      <div style={{display: "grid", gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 1fr)", gridTemplateRows: "calc(380 * var(--u)) calc(380 * var(--u))", gap: "calc(24 * var(--u))", marginTop: "calc(20 * var(--u))"}}>
        <div style={{gridRow: "1 / span 2", borderRadius: "calc(24 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447", position: "relative"}}>
          <div style={{position: "absolute", inset: "0", background: "radial-gradient(ellipse 80% 60% at 20% 0%, rgba(243, 106, 255, 0.35), transparent 60%), radial-gradient(ellipse 70% 60% at 100% 100%, rgba(126, 54, 184, 0.5), transparent 70%), #0B0917"}} />
          {"\n"}
          <div style={{position: "absolute", left: "calc(44 * var(--u))", right: "calc(44 * var(--u))", top: "calc(70 * var(--u))", bottom: "calc(70 * var(--u))", background: "rgba(15, 12, 25, 0.92)", borderRadius: "calc(14 * var(--u))", boxShadow: "inset 0 0 0 calc(1 * var(--u)) #2C2447, 0 calc(40 * var(--u)) calc(90 * var(--u)) rgba(0, 0, 0, 0.6)", display: "flex", flexDirection: "column", overflow: "hidden"}}>
            <div style={{height: "calc(40 * var(--u))", flexShrink: "0", display: "flex", alignItems: "center", gap: "calc(8 * var(--u))", padding: "0 calc(16 * var(--u))", borderBottom: "calc(1 * var(--u)) solid #1E1B26"}}>
              <span style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))", borderRadius: "50%", background: "#FF5F57"}} />
              <span style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))", borderRadius: "50%", background: "#FEBC2E"}} />
              <span style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))", borderRadius: "50%", background: "#28C840"}} />
              <span style={{flex: "1", textAlign: "center", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8E8A99", marginRight: "calc(52 * var(--u))"}}>{"loja-api — zsh"}</span>
            </div>
            <div style={{padding: "calc(24 * var(--u)) calc(26 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(18 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(14 * var(--u))", lineHeight: "1.6", color: "#DCD5F6"}}>
              <div>
                <span style={{color: "#A56BE0"}}>{"loja-api"}</span>
                {" "}
                <span style={{color: "#8E8A99"}}>{"feat/orders-pagination"}</span>
                {" "}
                <span style={{color: "#F36AFF"}}>{"%"}</span>
                {" "}{"kov ."}
              </div>
              <div style={{display: "flex", alignItems: "center", gap: "calc(22 * var(--u))", padding: "calc(8 * var(--u)) 0"}}>
                <svg viewBox="0 0 515 404" aria-hidden="true" style={{width: "calc(150 * var(--u))", height: "calc(118 * var(--u))"}}>
                  <path fill="#F36AFF" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14ZM454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15ZM380 116 L380 136 L402 136 L402 116Z" />
                </svg>
                <div style={{display: "flex", flexDirection: "column", gap: "calc(2 * var(--u))"}}>
                  <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(64 * var(--u))", lineHeight: "1", color: "#DCD5F6"}}>{"KOV"}</span>
                  <span style={{fontSize: "calc(12 * var(--u))", color: "#8E8A99"}}>{t.terminalTagline}</span>
                </div>
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: "calc(2 * var(--u))", fontSize: "calc(13 * var(--u))"}}>
                <span>
                  <span style={{color: "#4CC38A"}}>{"✓"}</span>
                  {" "}{t.termProject}{" "}
                  <span style={{color: "#ECEAF2"}}>{"loja-api"}</span>
                  {" "}{t.termLoaded}
                </span>
                <span>
                  <span style={{color: "#4CC38A"}}>{"✓"}</span>
                  {" "}{t.termPostgres}{" "}
                  <span style={{color: "#8E8A99"}}>{t.termReadOnly}</span>
                </span>
                <span>
                  <span style={{color: "#4CC38A"}}>{"✓"}</span>
                  {" "}{t.termRequests}
                </span>
                <span>
                  <span style={{color: "#4CC38A"}}>{"✓"}</span>
                  {" "}{t.termMcp}{" "}
                  <span style={{color: "#B48AEB"}}>{"localhost:4310"}</span>
                </span>
                <span>
                  <span style={{color: "#EFCA84"}}>{"●"}</span>
                  {" "}{t.termRunning}
                </span>
              </div>
              <div>
                <span style={{color: "#8E8A99"}}>{"→"}</span>
                {" "}{t.termOpening}{" "}
                <span style={{display: "inline-block", width: "calc(9 * var(--u))", height: "calc(17 * var(--u))", background: "#F36AFF", verticalAlign: "calc(-3 * var(--u))"}} />
              </div>
            </div>
          </div>
        </div>
        <div style={{borderRadius: "calc(24 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447", position: "relative"}}>
          <div style={{position: "absolute", inset: "0", background: "#111015"}} />
          {"\n"}
          <div style={{position: "absolute", left: "calc(40 * var(--u))", right: "calc(40 * var(--u))", top: "calc(36 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(10 * var(--u))"}}>
            <div style={{alignSelf: "flex-end", maxWidth: "80%", padding: "calc(10 * var(--u)) calc(14 * var(--u))", borderRadius: "calc(16 * var(--u)) calc(16 * var(--u)) calc(4 * var(--u)) calc(16 * var(--u))", background: "#7E36B8", color: "#FFFFFF", fontSize: "calc(14 * var(--u))"}}>{t.shareMessage}</div>
            <div style={{alignSelf: "flex-end", width: "calc(360 * var(--u))", borderRadius: "calc(14 * var(--u))", overflow: "hidden", background: "#1E1B26", boxShadow: "inset 0 0 0 calc(1 * var(--u)) #2C2447"}}>
              {"\n"}
              <div style={{height: "calc(189 * var(--u))", position: "relative", overflow: "hidden", backgroundColor: "#0B0917", backgroundImage: "radial-gradient(#2C2447 calc(1 * var(--u)), transparent calc(1.5 * var(--u)))", backgroundSize: "calc(12 * var(--u)) calc(12 * var(--u))", display: "flex", alignItems: "center", padding: "0 calc(26 * var(--u))", gap: "calc(16 * var(--u))"}}>
                <div style={{position: "absolute", right: "calc(-60 * var(--u))", bottom: "calc(-70 * var(--u))", width: "calc(240 * var(--u))", height: "calc(240 * var(--u))", borderRadius: "50%", background: "rgba(126, 54, 184, 0.5)", filter: "blur(calc(40 * var(--u)))"}} />
                <div style={{position: "relative"}}>
                  <svg viewBox="0 0 515 404" aria-hidden="true" style={{width: "calc(96 * var(--u))", height: "calc(75 * var(--u))"}}>
                    <path fill="#F36AFF" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14ZM454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15ZM380 116 L380 136 L402 136 L402 116Z" />
                  </svg>
                </div>
                <div style={{position: "relative", display: "flex", flexDirection: "column", gap: "calc(4 * var(--u))"}}>
                  <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(44 * var(--u))", lineHeight: "1", color: "#DCD5F6"}}>{"KOV"}</span>
                  <span style={{fontSize: "calc(12 * var(--u))", lineHeight: "1.35", color: "#A79FC6"}}>
                    {t.cardLine1}
                    <br />
                    {t.cardLine2}
                  </span>
                </div>
              </div>
              {"\n"}
              <div style={{padding: "calc(10 * var(--u)) calc(14 * var(--u)) calc(12 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(2 * var(--u))"}}>
                <span style={{fontSize: "calc(12 * var(--u))", color: "#8E8A99"}}>{"rodrigogomesdev-com.vercel.app"}</span>
                <span style={{fontSize: "calc(14 * var(--u))", fontWeight: "600", color: "#ECEAF2"}}>{t.cardTitle}</span>
              </div>
              {"\n"}
            </div>
          </div>
        </div>
        <div style={{borderRadius: "calc(24 * var(--u))", overflow: "hidden", border: "calc(1 * var(--u)) solid #2C2447", position: "relative"}}>
          <div style={{position: "absolute", inset: "0", background: "linear-gradient(160deg, #8B3FC6, #561F85)"}} />
          {"\n"}
          <div style={{position: "absolute", left: "calc(34 * var(--u))", top: "calc(36 * var(--u))"}}>
            <div style={{transform: "rotate(-8deg)", filter: "drop-shadow(0 calc(10 * var(--u)) calc(16 * var(--u)) rgba(0, 0, 0, 0.45))"}}>
              <div style={{padding: "calc(18 * var(--u)) calc(20 * var(--u))", borderRadius: "calc(26 * var(--u))", background: "#0B0917", border: "calc(5 * var(--u)) solid #FFFFFF"}}>
                <svg viewBox="0 0 515 404" aria-hidden="true" style={{width: "calc(150 * var(--u))", height: "calc(118 * var(--u))"}}>
                  <path fill="#F36AFF" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14ZM454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15ZM380 116 L380 136 L402 136 L402 116Z" />
                </svg>
              </div>
            </div>
          </div>
          {"\n"}
          <div style={{position: "absolute", left: "calc(266 * var(--u))", top: "calc(40 * var(--u))"}}>
            <div style={{transform: "rotate(6deg)", filter: "drop-shadow(0 calc(10 * var(--u)) calc(16 * var(--u)) rgba(0, 0, 0, 0.45))"}}>
              <div style={{padding: "calc(12 * var(--u)) calc(22 * var(--u))", borderRadius: "calc(16 * var(--u))", background: "#DCD5F6", border: "calc(5 * var(--u)) solid #FFFFFF", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(46 * var(--u))", lineHeight: "1", color: "#0B0917"}}>{"<KOV/>"}</div>
            </div>
          </div>
          {"\n"}
          <div style={{position: "absolute", left: "calc(310 * var(--u))", top: "calc(200 * var(--u))"}}>
            <div style={{transform: "rotate(-5deg)", filter: "drop-shadow(0 calc(10 * var(--u)) calc(16 * var(--u)) rgba(0, 0, 0, 0.45))"}}>
              <div style={{padding: "calc(10 * var(--u)) calc(18 * var(--u))", borderRadius: "calc(999 * var(--u))", background: "#F36AFF", border: "calc(5 * var(--u)) solid #FFFFFF", fontFamily: "var(--font-jetbrains), monospace", fontWeight: "500", fontSize: "calc(20 * var(--u))", color: "#0B0917"}}>{"// ship it"}</div>
            </div>
          </div>
          {"\n"}
          <div style={{position: "absolute", left: "calc(70 * var(--u))", top: "calc(236 * var(--u))"}}>
            <div style={{transform: "rotate(10deg)", filter: "drop-shadow(0 calc(10 * var(--u)) calc(16 * var(--u)) rgba(0, 0, 0, 0.45))"}}>
              <div style={{width: "calc(104 * var(--u))", height: "calc(104 * var(--u))", borderRadius: "calc(26 * var(--u))", border: "calc(5 * var(--u)) solid #FFFFFF", overflow: "hidden"}}>
                <img src="/kov/icons/padrao.png" alt={t.altSticker} loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"}} />
              </div>
            </div>
          </div>
          {"\n"}
          <div style={{position: "absolute", left: "calc(210 * var(--u))", top: "calc(262 * var(--u))"}}>
            <div style={{transform: "rotate(-12deg)", filter: "drop-shadow(0 calc(10 * var(--u)) calc(16 * var(--u)) rgba(0, 0, 0, 0.45))"}}>
              <div style={{display: "grid", gridTemplateColumns: "repeat(3, calc(22 * var(--u)))", padding: "calc(6 * var(--u))", background: "#FFFFFF", borderRadius: "calc(6 * var(--u))"}}>
                <div style={{width: "calc(22 * var(--u))", height: "calc(22 * var(--u))"}} />
                <div style={{width: "calc(22 * var(--u))", height: "calc(22 * var(--u))"}} />
                <div style={{width: "calc(22 * var(--u))", height: "calc(22 * var(--u))", background: "#7E36B8"}} />
                <div style={{width: "calc(22 * var(--u))", height: "calc(22 * var(--u))"}} />
                <div style={{width: "calc(22 * var(--u))", height: "calc(22 * var(--u))", background: "#F36AFF"}} />
                <div style={{width: "calc(22 * var(--u))", height: "calc(22 * var(--u))"}} />
                <div style={{width: "calc(22 * var(--u))", height: "calc(22 * var(--u))", background: "#561F85"}} />
                <div style={{width: "calc(22 * var(--u))", height: "calc(22 * var(--u))"}} />
                <div style={{width: "calc(22 * var(--u))", height: "calc(22 * var(--u))"}} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
