// Generated from the Kov design canvas (TelaConversa). Edit the copy in src/content/kov-boards.ts.
import type { KovBoardText } from "@/content/kov-boards";

export const ChatScreenSize = { width: 1344, height: 832 };

export function ChatScreen({ t }: { t: KovBoardText }) {
  return (
    <div style={{width: "calc(1344 * var(--u))", height: "calc(832 * var(--u))", boxSizing: "border-box", background: "#111015", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(16 * var(--u))", overflow: "hidden", display: "grid", gridTemplateColumns: "calc(260 * var(--u)) minmax(0, 1fr) calc(540 * var(--u))", fontFamily: "var(--font-inter), sans-serif", color: "#ECEAF2"}}>
      <div style={{background: "#0F0C19", borderRight: "calc(1 * var(--u)) solid #26252C", display: "flex", flexDirection: "column", minHeight: "0"}}>
        <div style={{height: "calc(52 * var(--u))", display: "flex", alignItems: "center", gap: "calc(12 * var(--u))", padding: "0 calc(16 * var(--u))"}}>
          <div aria-hidden="true" style={{display: "flex", gap: "calc(8 * var(--u))"}}>
            <span style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))", borderRadius: "50%", background: "#FF5F57"}} />
            <span style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))", borderRadius: "50%", background: "#FEBC2E"}} />
            <span style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))", borderRadius: "50%", background: "#28C840"}} />
          </div>
          <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M9 4v16" />
          </svg>
          <span style={{display: "flex", alignItems: "center", gap: "calc(7 * var(--u))"}}>
            <svg viewBox="0 0 515 404" aria-hidden="true" style={{width: "calc(34 * var(--u))", height: "calc(27 * var(--u))"}}>
              <path fill="#A56BE0" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14ZM454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15ZM380 116 L380 136 L402 136 L402 116Z" />
            </svg>
            <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(19 * var(--u))", color: "#ECEAF2"}}>{"KOV"}</span>
          </span>
          <span style={{flex: "1"}} />
          <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(14 * var(--u))", height: "calc(14 * var(--u))"}}>
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(14 * var(--u))", height: "calc(14 * var(--u))"}}>
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>
        <div style={{padding: "calc(6 * var(--u)) calc(12 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(2 * var(--u))", flex: "1", minHeight: "0"}}>
          <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", height: "calc(34 * var(--u))", padding: "0 calc(6 * var(--u))", fontSize: "calc(14 * var(--u))", color: "#B9B5C4"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span style={{flex: "1"}}>{"Search"}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
            </svg>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", height: "calc(30 * var(--u))", padding: "0 calc(6 * var(--u))", fontSize: "calc(12 * var(--u))", color: "#8E8A99"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(14 * var(--u))", height: "calc(14 * var(--u))"}}>
              <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z" />
            </svg>
            <span style={{flex: "1", minWidth: "0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>{"Tools: APIs, databases and access"}</span>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))"}}>{"⇧⌘Y"}</span>
          </div>
          <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", height: "calc(30 * var(--u))", padding: "0 calc(6 * var(--u))", fontSize: "calc(12 * var(--u))", color: "#B9B5C4"}}>
            <span>{"Areas"}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(14 * var(--u))", height: "calc(14 * var(--u))"}}>
              <path d="m9 6 6 6-6 6" />
            </svg>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(6 * var(--u))", padding: "calc(16 * var(--u)) calc(6 * var(--u)) calc(6 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", fontWeight: "500", letterSpacing: "0.12em", color: "#8E8A99"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))"}}>
              <path d="m6 9 6 6 6-6" />
            </svg>
            {t.groupClients}
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", height: "calc(34 * var(--u))", padding: "0 calc(6 * var(--u))", fontSize: "calc(14 * var(--u))", color: "#ECEAF2"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(10 * var(--u))", fontWeight: "500", width: "calc(22 * var(--u))", height: "calc(18 * var(--u))", borderRadius: "calc(4 * var(--u))", background: "#1F3A2C", color: "#6FD49B", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>{"LA"}</span>
            <span style={{flex: "1"}}>{"loja-api"}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(14 * var(--u))", height: "calc(14 * var(--u))"}}>
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
          <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "calc(8 * var(--u))", height: "calc(32 * var(--u))", padding: "0 calc(8 * var(--u)) 0 calc(38 * var(--u))", borderRadius: "calc(8 * var(--u))", fontSize: "calc(13 * var(--u))", background: "#1B1925", color: "#ECEAF2"}}>
            <span style={{whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>{"Paginate GET /orders"}</span>
            <span style={{display: "flex", alignItems: "center", gap: "calc(6 * var(--u))", fontSize: "calc(12 * var(--u))", color: "#4CC38A"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#4CC38A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))"}}>
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {"Done"}
            </span>
          </div>
          <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "calc(8 * var(--u))", height: "calc(32 * var(--u))", padding: "0 calc(8 * var(--u)) 0 calc(38 * var(--u))", borderRadius: "calc(8 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#B9B5C4"}}>
            <span style={{whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>{t.threadSales}</span>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#8E8A99"}}>{"17m"}</span>
          </div>
          <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "calc(8 * var(--u))", height: "calc(32 * var(--u))", padding: "0 calc(8 * var(--u)) 0 calc(38 * var(--u))", borderRadius: "calc(8 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#B9B5C4"}}>
            <span style={{whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>{t.threadWebhook}</span>
            <span style={{display: "flex", alignItems: "center", gap: "calc(6 * var(--u))", fontSize: "calc(12 * var(--u))", color: "#B9B5C4"}}>
              <span style={{width: "calc(9 * var(--u))", height: "calc(9 * var(--u))", border: "calc(1.5 * var(--u)) solid #8E8A99", borderRightColor: "transparent", borderRadius: "50%"}} />
              {"Working"}
            </span>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", height: "calc(34 * var(--u))", padding: "0 calc(6 * var(--u))", fontSize: "calc(14 * var(--u))", color: "#ECEAF2"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(10 * var(--u))", fontWeight: "500", width: "calc(22 * var(--u))", height: "calc(18 * var(--u))", borderRadius: "calc(4 * var(--u))", background: "#1E2A45", color: "#7FA8F0", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>{"LW"}</span>
            <span style={{flex: "1"}}>{"loja-web"}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(14 * var(--u))", height: "calc(14 * var(--u))"}}>
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
          <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "calc(8 * var(--u))", height: "calc(32 * var(--u))", padding: "0 calc(8 * var(--u)) 0 calc(38 * var(--u))", borderRadius: "calc(8 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#B9B5C4"}}>
            <span style={{whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>{t.threadCheckout}</span>
            <span style={{display: "flex", alignItems: "center", gap: "calc(6 * var(--u))", fontSize: "calc(12 * var(--u))", color: "#4CC38A"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#4CC38A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))"}}>
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {"Done"}
            </span>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(6 * var(--u))", padding: "calc(16 * var(--u)) calc(6 * var(--u)) calc(6 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", fontWeight: "500", letterSpacing: "0.12em", color: "#8E8A99"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))"}}>
              <path d="m6 9 6 6 6-6" />
            </svg>
            {t.groupPersonal}
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", height: "calc(34 * var(--u))", padding: "0 calc(6 * var(--u))", fontSize: "calc(14 * var(--u))", color: "#ECEAF2"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(10 * var(--u))", fontWeight: "500", width: "calc(22 * var(--u))", height: "calc(18 * var(--u))", borderRadius: "calc(4 * var(--u))", background: "#33203F", color: "#C79BEA", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>{"PO"}</span>
            <span style={{flex: "1"}}>{"portfolio"}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(14 * var(--u))", height: "calc(14 * var(--u))"}}>
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
          <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "calc(8 * var(--u))", height: "calc(32 * var(--u))", padding: "0 calc(8 * var(--u)) 0 calc(38 * var(--u))", borderRadius: "calc(8 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#B9B5C4"}}>
            <span style={{whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>{t.threadKov}</span>
            <span style={{display: "flex", alignItems: "center", gap: "calc(6 * var(--u))", fontSize: "calc(12 * var(--u))", color: "#EFCA84"}}>
              <span style={{width: "calc(8 * var(--u))", height: "calc(8 * var(--u))", borderRadius: "50%", background: "#EFCA84"}} />
              {"Limited"}
            </span>
          </div>
          <span style={{flex: "1"}} />
          <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", height: "calc(30 * var(--u))", padding: "0 calc(6 * var(--u))", fontSize: "calc(12 * var(--u))", color: "#B9B5C4"}}>
            <span>{"Settled"}</span>
            <span style={{display: "flex", alignItems: "center", gap: "calc(6 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))"}}>
              {"2"}{" "}
              <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))"}}>
                <path d="m9 6 6 6-6 6" />
              </svg>
            </span>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(18 * var(--u))", height: "calc(44 * var(--u))", padding: "0 calc(6 * var(--u))"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
              <circle cx="6" cy="6" r="2.5" />
              <circle cx="18" cy="18" r="2.5" />
              <path d="M6 8.5V15a3 3 0 0 0 3 3h6.5" />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
              <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z" />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
              <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />
            </svg>
          </div>
        </div>
      </div>
      <div style={{display: "flex", flexDirection: "column", minWidth: "0", minHeight: "0"}}>
        <div style={{height: "calc(52 * var(--u))", flexShrink: "0", display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", padding: "0 calc(16 * var(--u))", borderBottom: "calc(1 * var(--u)) solid #26252C"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(10 * var(--u))", fontWeight: "500", width: "calc(22 * var(--u))", height: "calc(18 * var(--u))", borderRadius: "calc(4 * var(--u))", background: "#1F3A2C", color: "#6FD49B", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>{"LA"}</span>
          <span style={{fontSize: "calc(14 * var(--u))", color: "#B9B5C4"}}>{"loja-api"}</span>
          <span style={{color: "#8E8A99"}}>{"/"}</span>
          <span style={{fontSize: "calc(14 * var(--u))", fontWeight: "500", color: "#ECEAF2", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flex: "1", minWidth: "0"}}>{"Paginate GET /orders"}</span>
          <span style={{display: "flex", gap: "calc(6 * var(--u))"}}>
            <span style={{width: "calc(28 * var(--u))", height: "calc(28 * var(--u))", borderRadius: "calc(7 * var(--u))", background: "#1A191F", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
              </svg>
            </span>
            <span style={{width: "calc(28 * var(--u))", height: "calc(28 * var(--u))", borderRadius: "calc(7 * var(--u))", background: "#1A191F", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
                <circle cx="6" cy="6" r="2.5" />
                <circle cx="18" cy="18" r="2.5" />
                <path d="M6 8.5V15a3 3 0 0 0 3 3h6.5" />
              </svg>
            </span>
            <span style={{width: "calc(28 * var(--u))", height: "calc(28 * var(--u))", borderRadius: "calc(7 * var(--u))", background: "#1A191F", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18" />
                <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18" />
              </svg>
            </span>
            <span style={{width: "calc(28 * var(--u))", height: "calc(28 * var(--u))", borderRadius: "calc(7 * var(--u))", background: "#1A191F", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
                <ellipse cx="12" cy="5" rx="8" ry="3" />
                <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
                <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
              </svg>
            </span>
            <span style={{width: "calc(28 * var(--u))", height: "calc(28 * var(--u))", borderRadius: "calc(7 * var(--u))", background: "#1A191F", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
                <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z" />
              </svg>
            </span>
            <span style={{width: "calc(28 * var(--u))", height: "calc(28 * var(--u))", borderRadius: "calc(7 * var(--u))", background: "#1A191F", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
                <circle cx="10" cy="8" r="4" />
                <path d="M3 21a7 7 0 0 1 14 0" />
              </svg>
            </span>
          </span>
          <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
            <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
          </svg>
        </div>
        <div style={{flex: "1", minHeight: "0", overflow: "hidden", padding: "calc(20 * var(--u)) calc(22 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(14 * var(--u))", fontSize: "calc(14 * var(--u))", lineHeight: "1.6", color: "#ECEAF2"}}>
          <div style={{alignSelf: "flex-end", maxWidth: "88%", background: "#1E1B26", borderRadius: "calc(16 * var(--u))", padding: "calc(12 * var(--u)) calc(16 * var(--u))", fontSize: "calc(14 * var(--u))", lineHeight: "1.55"}}>
            {t.chatAsk1}{" "}
            <code style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", background: "#1E1B26", color: "#ECEAF2", padding: "calc(2 * var(--u)) calc(6 * var(--u))", borderRadius: "calc(4 * var(--u))"}}>{"data"}</code>
            {" "}{t.chatAsk2}
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(6 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#8E8A99", paddingTop: "calc(4 * var(--u))"}}>
            {"Worked for 6.6s"}
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(13 * var(--u))", height: "calc(13 * var(--u))"}}>
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#B9B5C4"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
              <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
            </svg>
            <span>{"Tasks 5/5"}</span>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#B9B5C4"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span>{"Read 1 file and searched code 1 time"}</span>
          </div>
          <p style={{margin: "0"}}>
            {t.chatReply1}{" "}
            <code style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", background: "#1E1B26", color: "#ECEAF2", padding: "calc(2 * var(--u)) calc(6 * var(--u))", borderRadius: "calc(4 * var(--u))"}}>{"data"}</code>
            {t.chatReply2}{" "}
            <code style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", background: "#1E1B26", color: "#ECEAF2", padding: "calc(2 * var(--u)) calc(6 * var(--u))", borderRadius: "calc(4 * var(--u))"}}>{"nextCursor"}</code>
            {" "}{t.chatReply3}
          </p>
          <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#B9B5C4"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
            </svg>
            <span>{"Changed 2 files and ran 1 command"}</span>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#B9B5C4"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
              <path d="m4 17 6-6-6-6" />
              <path d="M12 19h8" />
            </svg>
            <span>{"npm test"}</span>
          </div>
          <div style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(20 * var(--u))"}}>{"Done"}</div>
          <ul style={{margin: "0", paddingLeft: "calc(18 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(4 * var(--u))"}}>
            <li>
              <code style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", background: "#1E1B26", color: "#ECEAF2", padding: "calc(2 * var(--u)) calc(6 * var(--u))", borderRadius: "calc(4 * var(--u))"}}>{"limit"}</code>
              {" "}{t.chatLimit}
            </li>
            <li>
              <code style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", background: "#1E1B26", color: "#ECEAF2", padding: "calc(2 * var(--u)) calc(6 * var(--u))", borderRadius: "calc(4 * var(--u))"}}>{"nextCursor"}</code>
              {" "}{t.chatCursor}{" "}
              <code style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", background: "#1E1B26", color: "#ECEAF2", padding: "calc(2 * var(--u)) calc(6 * var(--u))", borderRadius: "calc(4 * var(--u))"}}>{"null"}</code>
            </li>
            <li>
              {t.chatInvalid}{" "}
              <strong>{"400"}</strong>
            </li>
          </ul>
        </div>
        <div style={{display: "flex", alignItems: "center", gap: "calc(8 * var(--u))", padding: "0 calc(22 * var(--u)) calc(12 * var(--u))", fontSize: "calc(12 * var(--u))", color: "#8E8A99"}}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(13 * var(--u))", height: "calc(13 * var(--u))"}}>
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span>{"Settled 2m ago"}</span>
          <span>{"·"}</span>
          <span style={{color: "#B9B5C4"}}>{"Un-settle"}</span>
        </div>
        <div style={{margin: "0 calc(18 * var(--u)) calc(16 * var(--u))", background: "#18171D", border: "calc(1 * var(--u)) solid #26252C", borderRadius: "calc(16 * var(--u))", padding: "calc(14 * var(--u)) calc(16 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(22 * var(--u))"}}>
          <span style={{fontSize: "calc(14 * var(--u))", color: "#8E8A99"}}>{"Ask anything. @ files, $ skills, / commands"}</span>
          <div style={{display: "flex", alignItems: "center", gap: "calc(14 * var(--u))"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
              <path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5" />
            </svg>
            <span style={{flex: "1"}} />
            <span style={{fontSize: "calc(13 * var(--u))", color: "#B9B5C4"}}>{"Opus 5.5 High"}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(16 * var(--u))", height: "calc(16 * var(--u))"}}>
              <rect x="9" y="3" width="6" height="12" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
            <span style={{width: "calc(32 * var(--u))", height: "calc(32 * var(--u))", borderRadius: "50%", background: "#2C2A33", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#ECEAF2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
                <path d="M12 19V5" />
                <path d="m5 12 7-7 7 7" />
              </svg>
            </span>
          </div>
        </div>
      </div>
      <div style={{borderLeft: "calc(1 * var(--u)) solid #26252C", display: "flex", flexDirection: "column", minWidth: "0", minHeight: "0"}}>
        <div style={{height: "calc(52 * var(--u))", flexShrink: "0", display: "flex", alignItems: "center", gap: "calc(2 * var(--u))", padding: "0 calc(12 * var(--u))", borderBottom: "calc(1 * var(--u)) solid #26252C"}}>
          <span style={{display: "inline-flex", alignItems: "center", gap: "calc(6 * var(--u))", height: "calc(28 * var(--u))", padding: "0 calc(10 * var(--u))", borderRadius: "calc(7 * var(--u))", fontSize: "calc(13 * var(--u))", background: "#231B30", color: "#ECEAF2"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#ECEAF2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(13 * var(--u))", height: "calc(13 * var(--u))"}}>
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
            </svg>
            {"Diff"}
          </span>
          <span style={{display: "inline-flex", alignItems: "center", gap: "calc(6 * var(--u))", height: "calc(28 * var(--u))", padding: "0 calc(10 * var(--u))", borderRadius: "calc(7 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#8E8A99"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(13 * var(--u))", height: "calc(13 * var(--u))"}}>
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18" />
              <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18" />
            </svg>
            {"HTTP"}
          </span>
          <span style={{display: "inline-flex", alignItems: "center", gap: "calc(6 * var(--u))", height: "calc(28 * var(--u))", padding: "0 calc(10 * var(--u))", borderRadius: "calc(7 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#8E8A99"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(13 * var(--u))", height: "calc(13 * var(--u))"}}>
              <ellipse cx="12" cy="5" rx="8" ry="3" />
              <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
              <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
            </svg>
            {"Database"}
          </span>
          <span style={{display: "inline-flex", alignItems: "center", gap: "calc(6 * var(--u))", height: "calc(28 * var(--u))", padding: "0 calc(10 * var(--u))", borderRadius: "calc(7 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#8E8A99"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(13 * var(--u))", height: "calc(13 * var(--u))"}}>
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
            </svg>
            {"orders.ts"}
          </span>
          <span style={{display: "inline-flex", alignItems: "center", gap: "calc(6 * var(--u))", height: "calc(28 * var(--u))", padding: "0 calc(10 * var(--u))", borderRadius: "calc(7 * var(--u))", fontSize: "calc(13 * var(--u))", color: "#8E8A99"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(13 * var(--u))", height: "calc(13 * var(--u))"}}>
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
            {"Files"}
          </span>
          <span style={{padding: "0 calc(8 * var(--u))"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(14 * var(--u))", height: "calc(14 * var(--u))"}}>
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          <span style={{flex: "1"}} />
          <span style={{display: "flex", gap: "calc(12 * var(--u))"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(15 * var(--u))", height: "calc(15 * var(--u))"}}>
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M15 4v16" />
            </svg>
          </span>
        </div>
        <div style={{flex: "1", minHeight: "0", overflow: "hidden", display: "flex", flexDirection: "column"}}>
          <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", padding: "calc(12 * var(--u)) calc(16 * var(--u))", fontSize: "calc(13 * var(--u))", borderBottom: "calc(1 * var(--u)) solid #26252C"}}>
            <span style={{color: "#B9B5C4"}}>{"Changes"}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))"}}>
              <path d="m6 9 6 6 6-6" />
            </svg>
            <span style={{color: "#8E8A99"}}>{"vs"}</span>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#B9B5C4"}}>{"main"}</span>
            <span style={{flex: "1"}} />
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))"}}>
              <span style={{color: "#4CC38A"}}>{"+40"}</span>
              {" "}
              <span style={{color: "#F0786A"}}>{"−3"}</span>
            </span>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "calc(10 * var(--u))", padding: "calc(10 * var(--u)) calc(16 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#ECEAF2"}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#8E8A99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width: "calc(12 * var(--u))", height: "calc(12 * var(--u))"}}>
              <path d="m6 9 6 6 6-6" />
            </svg>
            {"src/routes/orders.ts"}
            <span style={{flex: "1"}} />
            <span style={{color: "#4CC38A"}}>{"+19"}</span>
            <span style={{color: "#F0786A"}}>{"−3"}</span>
          </div>
          <div style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12.5 * var(--u))", lineHeight: "calc(22 * var(--u))", color: "#DCD5F6", padding: "calc(10 * var(--u)) 0"}}>
            <div style={{display: "flex"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#7A7686"}}>{"1"}</span>
              <span style={{whiteSpace: "pre"}}>
                <span style={{color: "#F36AFF"}}>{"import"}</span>
                {" "}{"{ Router }"}{" "}
                <span style={{color: "#F36AFF"}}>{"from"}</span>
                {" "}
                <span style={{color: "#9EE6C0"}}>{"\"express\""}</span>
                {";"}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"2"}</span>
              <span style={{whiteSpace: "pre"}}>
                <span style={{color: "#F36AFF"}}>{"import"}</span>
                {" "}{"{ z }"}{" "}
                <span style={{color: "#F36AFF"}}>{"from"}</span>
                {" "}
                <span style={{color: "#9EE6C0"}}>{"\"zod\""}</span>
                {";"}
              </span>
            </div>
            <div style={{display: "flex"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#7A7686"}}>{"3"}</span>
              <span style={{whiteSpace: "pre"}}>
                <span style={{color: "#F36AFF"}}>{"import"}</span>
                {" "}{"{ db }"}{" "}
                <span style={{color: "#F36AFF"}}>{"from"}</span>
                {" "}
                <span style={{color: "#9EE6C0"}}>{"\"../db\""}</span>
                {";"}
              </span>
            </div>
            <div style={{display: "flex"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#7A7686"}}>{"4"}</span>
              <span style={{whiteSpace: "pre"}} />
            </div>
            <div style={{display: "flex"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#7A7686"}}>{"5"}</span>
              <span style={{whiteSpace: "pre"}}>
                <span style={{color: "#F36AFF"}}>{"export const"}</span>
                {" "}{"orders ="}{" "}
                <span style={{color: "#B48AEB"}}>{"Router"}</span>
                {"();"}
              </span>
            </div>
            <div style={{display: "flex"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#7A7686"}}>{"6"}</span>
              <span style={{whiteSpace: "pre"}} />
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"7"}</span>
              <span style={{whiteSpace: "pre"}}>
                <span style={{color: "#F36AFF"}}>{"const"}</span>
                {" "}{"Query = z."}
                <span style={{color: "#B48AEB"}}>{"object"}</span>
                {"({"}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"8"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"  "}{"cursor: z.coerce."}
                <span style={{color: "#B48AEB"}}>{"number"}</span>
                {"()."}
                <span style={{color: "#B48AEB"}}>{"optional"}</span>
                {"(),"}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"9"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"  "}{"limit: z.coerce."}
                <span style={{color: "#B48AEB"}}>{"number"}</span>
                {"()."}
                <span style={{color: "#B48AEB"}}>{"max"}</span>
                {"("}
                <span style={{color: "#F5C26B"}}>{"100"}</span>
                {")."}
                <span style={{color: "#B48AEB"}}>{"default"}</span>
                {"("}
                <span style={{color: "#F5C26B"}}>{"20"}</span>
                {"),"}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"10"}</span>
              <span style={{whiteSpace: "pre"}}>{"});"}</span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"11"}</span>
              <span style={{whiteSpace: "pre"}} />
            </div>
            <div style={{display: "flex"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#7A7686"}}>{"12"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"orders."}
                <span style={{color: "#B48AEB"}}>{"get"}</span>
                {"("}
                <span style={{color: "#9EE6C0"}}>{"\"/orders\""}</span>
                {","}{" "}
                <span style={{color: "#F36AFF"}}>{"async"}</span>
                {" "}{"(req, res) => {"}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"13"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"  "}
                <span style={{color: "#F36AFF"}}>{"const"}</span>
                {" "}{"parsed = Query."}
                <span style={{color: "#B48AEB"}}>{"safeParse"}</span>
                {"(req.query);"}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"14"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"  "}
                <span style={{color: "#F36AFF"}}>{"if"}</span>
                {" "}{"(!parsed.success)"}{" "}
                <span style={{color: "#F36AFF"}}>{"return"}</span>
                {" "}{"res."}
                <span style={{color: "#B48AEB"}}>{"status"}</span>
                {"("}
                <span style={{color: "#F5C26B"}}>{"400"}</span>
                {");"}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"15"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"  "}
                <span style={{color: "#F36AFF"}}>{"const"}</span>
                {" "}{"rows ="}{" "}
                <span style={{color: "#F36AFF"}}>{"await"}</span>
                {" "}{"db."}
                <span style={{color: "#B48AEB"}}>{"query"}</span>
                {"("}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(240, 120, 106, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #F0786A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#F0786A"}}>{"16"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"    "}
                <span style={{color: "#9EE6C0"}}>{"\"SELECT * FROM orders ORDER BY id DESC\""}</span>
                {","}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"16"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"    "}
                <span style={{color: "#9EE6C0"}}>{"`SELECT * FROM orders WHERE id < $1`"}</span>
                {","}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"17"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"    "}{"[cursor, limit +"}{" "}
                <span style={{color: "#F5C26B"}}>{"1"}</span>
                {"],"}
              </span>
            </div>
            <div style={{display: "flex"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#7A7686"}}>{"18"}</span>
              <span style={{whiteSpace: "pre"}}>{"  "}{");"}</span>
            </div>
            <div style={{display: "flex", background: "rgba(240, 120, 106, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #F0786A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#F0786A"}}>{"19"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"  "}{"res."}
                <span style={{color: "#B48AEB"}}>{"json"}</span>
                {"({ data: rows });"}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"19"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"  "}
                <span style={{color: "#F36AFF"}}>{"const"}</span>
                {" "}{"page = rows."}
                <span style={{color: "#B48AEB"}}>{"slice"}</span>
                {"("}
                <span style={{color: "#F5C26B"}}>{"0"}</span>
                {", limit);"}
              </span>
            </div>
            <div style={{display: "flex", background: "rgba(76, 195, 138, 0.10)", boxShadow: "inset calc(3 * var(--u)) 0 0 #4CC38A"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#4CC38A"}}>{"20"}</span>
              <span style={{whiteSpace: "pre"}}>
                {"  "}{"res."}
                <span style={{color: "#B48AEB"}}>{"json"}</span>
                {"({ data: page, nextCursor });"}
              </span>
            </div>
            <div style={{display: "flex"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#7A7686"}}>{"21"}</span>
              <span style={{whiteSpace: "pre"}}>{"});"}</span>
            </div>
            <div style={{display: "flex"}}>
              <span style={{width: "calc(44 * var(--u))", flexShrink: "0", textAlign: "right", paddingRight: "calc(14 * var(--u))", color: "#7A7686"}}>{"22"}</span>
              <span style={{whiteSpace: "pre"}}>
                <span style={{color: "#6E6690"}}>{t.chatTestComment}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
