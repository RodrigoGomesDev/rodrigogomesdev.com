// Generated from the Kov design canvas (Apresentacao). Edit the copy in src/content/kov-boards.ts.
import type { KovBoardText } from "@/content/kov-boards";
import { ChatScreen } from "./chat-screen";
import { DatabaseScreen } from "./database-screen";
import { HttpScreen } from "./http-screen";

export const OverviewSize = { width: 1440, height: 1400 };

export function Overview({ t }: { t: KovBoardText }) {
  return (
    <div style={{width: "calc(1440 * var(--u))", height: "calc(1400 * var(--u))", boxSizing: "border-box", position: "relative", overflow: "hidden", background: "radial-gradient(ellipse calc(900 * var(--u)) calc(600 * var(--u)) at 70% 75%, rgba(126, 54, 184, 0.28), transparent 70%), #0B0917", fontFamily: "var(--font-inter), sans-serif", color: "#DCD5F6"}}>
      {"\n"}
      {"\n"}
      <div style={{position: "absolute", left: "calc(720 * var(--u))", top: "calc(960 * var(--u))", width: "0", height: "0", perspective: "calc(4000 * var(--u))"}}>
        {"\n"}
        <div style={{position: "absolute", left: "calc(-1404 * var(--u))", top: "calc(-872 * var(--u))", width: "calc(2808 * var(--u))", height: "calc(1744 * var(--u))", display: "grid", gridTemplateColumns: "calc(1344 * var(--u)) calc(1344 * var(--u))", gridTemplateRows: "calc(832 * var(--u)) calc(832 * var(--u))", gap: "calc(80 * var(--u)) calc(120 * var(--u))", transform: "scale(0.52) rotateX(52deg) rotateZ(-36deg)", transformOrigin: "50% 50%"}}>
          <div style={{width: "calc(1344 * var(--u))", height: "calc(832 * var(--u))", borderRadius: "calc(16 * var(--u))", boxShadow: "calc(-40 * var(--u)) calc(60 * var(--u)) calc(120 * var(--u)) rgba(0, 0, 0, 0.7), 0 0 0 calc(1 * var(--u)) #2C2447", overflow: "hidden"}}>
            <DatabaseScreen t={t} />
          </div>
          <div style={{width: "calc(1344 * var(--u))", height: "calc(832 * var(--u))", borderRadius: "calc(16 * var(--u))", boxShadow: "calc(-40 * var(--u)) calc(60 * var(--u)) calc(120 * var(--u)) rgba(0, 0, 0, 0.7), 0 0 0 calc(1 * var(--u)) #2C2447", overflow: "hidden"}}>
            <ChatScreen t={t} />
          </div>
          <div style={{width: "calc(1344 * var(--u))", height: "calc(832 * var(--u))", borderRadius: "calc(16 * var(--u))", boxShadow: "calc(-40 * var(--u)) calc(60 * var(--u)) calc(120 * var(--u)) rgba(0, 0, 0, 0.7), 0 0 0 calc(1 * var(--u)) #2C2447", overflow: "hidden"}}>
            <div style={{width: "calc(1344 * var(--u))", height: "calc(832 * var(--u))", background: "linear-gradient(160deg, #9A4FD6 0%, #7E36B8 45%, #4A1B73 100%)", display: "flex", alignItems: "center", justifyContent: "center", gap: "calc(64 * var(--u))"}}>
              <svg viewBox="0 0 515 404" aria-hidden="true" style={{width: "calc(380 * var(--u))", height: "calc(298 * var(--u))"}}>
                <path fill="#DCD5F6" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14ZM454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15ZM380 116 L380 136 L402 136 L402 116Z" />
              </svg>
              <span style={{fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(260 * var(--u))", lineHeight: "1", color: "#DCD5F6"}}>{"KOV"}</span>
            </div>
          </div>
          <div style={{width: "calc(1344 * var(--u))", height: "calc(832 * var(--u))", borderRadius: "calc(16 * var(--u))", boxShadow: "calc(-40 * var(--u)) calc(60 * var(--u)) calc(120 * var(--u)) rgba(0, 0, 0, 0.7), 0 0 0 calc(1 * var(--u)) #2C2447", overflow: "hidden"}}>
            <HttpScreen t={t} />
          </div>
        </div>
        {"\n"}
      </div>
      {"\n"}
    </div>
  );
}
