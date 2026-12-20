// Generated from the Kov design canvas (Construcao). Edit the copy in src/content/kov-boards.ts.
import type { KovBoardText } from "@/content/kov-boards";

export const ConstructionSize = { width: 1440, height: 1120 };

export function Construction({ t }: { t: KovBoardText }) {
  return (
    <div style={{width: "calc(1440 * var(--u))", height: "calc(1120 * var(--u))", boxSizing: "border-box", background: "#0B0917", color: "#DCD5F6", fontFamily: "var(--font-inter), sans-serif", padding: "calc(56 * var(--u)) calc(80 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(32 * var(--u))"}}>
      <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
        <div style={{display: "flex", flexDirection: "column", gap: "calc(8 * var(--u))"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(13 * var(--u))", letterSpacing: "0.2em", textTransform: "uppercase", color: "#8F86B0"}}>{t.buildKicker}</span>
          <h3 style={{margin: "0", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(56 * var(--u))", lineHeight: "1.05"}}>{t.buildTitle}</h3>
        </div>
        <p style={{margin: "0", maxWidth: "calc(460 * var(--u))", fontSize: "calc(15 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>{t.buildLead}</p>
      </div>
      <div style={{display: "grid", gridTemplateColumns: "calc(666 * var(--u)) minmax(0, 1fr)", gap: "calc(24 * var(--u))"}}>
        <div style={{background: "#07060D", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(32 * var(--u))", display: "flex", flexDirection: "column", gap: "calc(16 * var(--u))", position: "relative"}}>
          <svg viewBox="-2 -2 519 408" role="img" aria-label={t.altGrid} style={{width: "calc(600 * var(--u))", height: "calc(472 * var(--u))"}}>
            <g stroke="#2C2447" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none">
              <path d="M0 0V404" />
              <path d="M16 0V404" />
              <path d="M32 0V404" />
              <path d="M48 0V404" />
              <path d="M64 0V404" />
              <path d="M80 0V404" />
              <path d="M96 0V404" />
              <path d="M112 0V404" />
              <path d="M128 0V404" />
              <path d="M144 0V404" />
              <path d="M160 0V404" />
              <path d="M176 0V404" />
              <path d="M192 0V404" />
              <path d="M208 0V404" />
              <path d="M224 0V404" />
              <path d="M240 0V404" />
              <path d="M256 0V404" />
              <path d="M272 0V404" />
              <path d="M288 0V404" />
              <path d="M304 0V404" />
              <path d="M320 0V404" />
              <path d="M336 0V404" />
              <path d="M352 0V404" />
              <path d="M368 0V404" />
              <path d="M384 0V404" />
              <path d="M400 0V404" />
              <path d="M416 0V404" />
              <path d="M432 0V404" />
              <path d="M448 0V404" />
              <path d="M464 0V404" />
              <path d="M480 0V404" />
              <path d="M496 0V404" />
              <path d="M512 0V404" />
              <path d="M0 0H515" />
              <path d="M0 16H515" />
              <path d="M0 32H515" />
              <path d="M0 48H515" />
              <path d="M0 64H515" />
              <path d="M0 80H515" />
              <path d="M0 96H515" />
              <path d="M0 112H515" />
              <path d="M0 128H515" />
              <path d="M0 144H515" />
              <path d="M0 160H515" />
              <path d="M0 176H515" />
              <path d="M0 192H515" />
              <path d="M0 208H515" />
              <path d="M0 224H515" />
              <path d="M0 240H515" />
              <path d="M0 256H515" />
              <path d="M0 272H515" />
              <path d="M0 288H515" />
              <path d="M0 304H515" />
              <path d="M0 320H515" />
              <path d="M0 336H515" />
              <path d="M0 352H515" />
              <path d="M0 368H515" />
              <path d="M0 384H515" />
              <path d="M0 400H515" />
            </g>
            <path fill="#A56BE0" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14Z" />
            <path fill="#F36AFF" d="M454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15Z" />
            <path fill="#F36AFF" d="M380 116 L380 136 L402 136 L402 116Z" />
            <rect x="-1" y="-1" width="40" height="57" fill="none" stroke="#F36AFF" strokeWidth="2" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
            <rect x="452" y="355" width="36" height="51" fill="none" stroke="#F36AFF" strokeWidth="2" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
          </svg>
          <div style={{display: "flex", justifyContent: "space-between", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#8F86B0"}}>
            <span>{t.gridWidth}</span>
            <span>
              <span style={{color: "#F36AFF"}}>{"■"}</span>
              {" "}{t.gridHighlight}
            </span>
            <span>{t.gridHeight}</span>
          </div>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gridTemplateRows: "repeat(2, minmax(0, 1fr))", gap: "calc(16 * var(--u))"}}>
          <div style={{background: "#120F20", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(20 * var(--u))", display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#F36AFF"}}>{t.stepGrid}</span>
            <div style={{height: "calc(120 * var(--u))", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <div style={{height: "calc(120 * var(--u))", width: "100%", backgroundImage: "linear-gradient(#2C2447 calc(1 * var(--u)), transparent calc(1 * var(--u))), linear-gradient(90deg, #2C2447 calc(1 * var(--u)), transparent calc(1 * var(--u)))", backgroundSize: "calc(12 * var(--u)) calc(12 * var(--u))", borderRadius: "calc(6 * var(--u))"}} />
            </div>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.45", color: "#A79FC6"}}>{t.stepGridNote}</span>
          </div>
          <div style={{background: "#120F20", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(20 * var(--u))", display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#F36AFF"}}>{t.stepStroke}</span>
            <div style={{height: "calc(120 * var(--u))", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 515 404" aria-hidden="true" style={{width: "calc(150 * var(--u))", height: "calc(118 * var(--u))"}}>
                <path fill="#DCD5F6" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14ZM454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15ZM380 116 L380 136 L402 136 L402 116Z" />
              </svg>
            </div>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.45", color: "#A79FC6"}}>{t.stepStrokeNote}</span>
          </div>
          <div style={{background: "#120F20", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(20 * var(--u))", display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#F36AFF"}}>{"03 · Tags"}</span>
            <div style={{height: "calc(120 * var(--u))", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg viewBox="0 0 515 404" aria-hidden="true" style={{width: "calc(150 * var(--u))", height: "calc(118 * var(--u))"}}>
                <path fill="#3A2D63" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14ZM380 116 L380 136 L402 136 L402 116Z" />
                <path fill="#F36AFF" d="M454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15Z" />
              </svg>
            </div>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.45", color: "#A79FC6"}}>{t.stepTagsNote}</span>
          </div>
          <div style={{background: "#120F20", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(20 * var(--u))", display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
            <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", color: "#F36AFF"}}>{t.stepIcon}</span>
            <div style={{height: "calc(120 * var(--u))", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <div style={{width: "calc(120 * var(--u))", height: "calc(120 * var(--u))", borderRadius: "calc(28 * var(--u))", background: "linear-gradient(180deg, #2A1F4A, #120A24)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 0 0 calc(1 * var(--u)) #3A2D63"}}>
                <svg viewBox="0 0 515 404" aria-hidden="true" style={{width: "calc(84 * var(--u))", height: "calc(66 * var(--u))"}}>
                  <path fill="#9B6CFF" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14ZM454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15ZM380 116 L380 136 L402 136 L402 116Z" />
                </svg>
              </div>
            </div>
            <span style={{fontSize: "calc(13 * var(--u))", lineHeight: "1.45", color: "#A79FC6"}}>{t.stepIconNote}</span>
          </div>
        </div>
      </div>
      <div style={{background: "#120F20", border: "calc(1 * var(--u)) solid #2C2447", borderRadius: "calc(14 * var(--u))", padding: "calc(40 * var(--u)) calc(48 * var(--u))", display: "grid", gridTemplateColumns: "minmax(0, 1fr) calc(360 * var(--u))", gap: "calc(48 * var(--u))", alignItems: "center"}}>
        <div style={{position: "relative", height: "calc(240 * var(--u))", display: "flex", alignItems: "center", gap: "calc(40 * var(--u))"}}>
          <div style={{position: "absolute", left: "0", right: "0", top: "calc(54 * var(--u))", borderTop: "calc(1 * var(--u)) dashed #F36AFF"}} />
          <div style={{position: "absolute", left: "0", right: "0", top: "calc(186 * var(--u))", borderTop: "calc(1 * var(--u)) dashed #F36AFF"}} />
          <span style={{position: "absolute", right: "0", top: "calc(34 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#F36AFF"}}>{t.kHeight}</span>
          <span style={{position: "absolute", right: "0", top: "calc(192 * var(--u))", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#F36AFF"}}>{t.baseline}</span>
          <svg viewBox="0 0 515 404" aria-hidden="true" style={{position: "relative", width: "calc(200 * var(--u))", height: "calc(157 * var(--u))"}}>
            <path fill="#DCD5F6" fillRule="evenodd" d="M277 314 L277 329 L320 329 L320 341 L360 341 L360 356 L381 356 L381 370 L404 370 L404 386 L428 386 L428 397 L443 397 L443 372 L418 372 L418 356 L394 356 L394 341 L373 341 L373 328 L334 328 L334 314ZM112 297 L112 306 L142 306 L142 295 L112 295ZM364 234 L364 248 L416 248 L416 264 L434 264 L434 279 L416 279 L416 305 L417 308 L432 308 L432 334 L448 334 L448 351 L464 351 L464 324 L448 324 L448 298 L432 298 L432 282 L448 282 L448 248 L432 248 L432 234ZM40 47 L40 82 L60 82 L60 100 L78 100 L78 122 L95 122 L95 146 L115 146 L115 174 L136 174 L136 202 L159 202 L159 237 L157 239 L140 239 L140 256 L117 256 L117 284 L134 284 L134 270 L156 270 L156 251 L176 251 L176 186 L152 186 L152 160 L132 160 L130 158 L130 131 L110 131 L110 108 L92 108 L92 86 L75 86 L75 70 L58 70 L58 47ZM152 298 L168 298 L168 289 L186 289 L186 312 L205 312 L205 328 L190 328 L190 356 L233 356 L236 355 L236 340 L251 340 L251 316 L268 316 L268 296 L290 296 L290 278 L307 278 L310 276 L310 260 L328 260 L328 241 L348 241 L348 224 L369 224 L369 203 L371 201 L392 201 L392 182 L513 182 L513 145 L496 145 L496 134 L479 134 L476 129 L476 119 L455 119 L455 106 L434 106 L434 86 L412 86 L412 72 L363 72 L360 70 L360 56 L342 56 L342 41 L291 41 L291 56 L277 56 L277 79 L295 79 L295 93 L308 93 L310 96 L310 109 L326 109 L326 148 L310 148 L310 163 L290 163 L290 148 L274 148 L274 124 L257 124 L257 100 L241 100 L241 42 L209 42 L209 57 L225 57 L225 114 L240 114 L243 116 L243 139 L260 139 L260 162 L276 162 L276 176 L324 176 L324 159 L342 159 L342 107 L326 107 L326 93 L310 93 L310 78 L295 78 L295 57 L305 57 L328 57 L328 70 L330 72 L346 72 L346 86 L402 86 L402 102 L420 102 L420 119 L442 119 L442 132 L463 132 L463 145 L482 145 L482 157 L499 157 L499 168 L378 168 L378 188 L354 188 L354 210 L334 210 L334 228 L313 228 L313 248 L296 248 L296 265 L276 265 L276 283 L254 283 L254 303 L236 303 L236 329 L225 329 L225 342 L206 342 L206 335 L216 335 L218 332 L218 298 L204 298 L200 298 L200 273 L166 273 L166 284 L152 284ZM87 30 L87 43 L139 43 L142 45 L142 57 L168 57 L168 73 L207 73 L207 60 L183 60 L183 43 L156 43 L156 30ZM45 14 L45 26 L85 26 L86 24 L86 14ZM454 357 L454 369 L470 377 L456 390 L456 403 L485 380 L485 373ZM34 0 L0 22 L0 26 L0 33 L30 53 L30 39 L16 27 L34 15ZM380 116 L380 136 L402 136 L402 116Z" />
          </svg>
          <div style={{position: "relative", width: "calc(40 * var(--u))", height: "calc(1 * var(--u))", background: "#A56BE0"}}>
            <span style={{position: "absolute", top: "calc(8 * var(--u))", left: "0", fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(11 * var(--u))", color: "#A56BE0", whiteSpace: "nowrap"}}>{"¼ H"}</span>
          </div>
          <span style={{position: "relative", fontFamily: "var(--font-chakra), sans-serif", fontWeight: "700", fontSize: "calc(190 * var(--u))", lineHeight: "1", color: "#DCD5F6"}}>{"KOV"}</span>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "calc(16 * var(--u))"}}>
          <span style={{fontFamily: "var(--font-jetbrains), monospace", fontSize: "calc(12 * var(--u))", letterSpacing: "0.16em", textTransform: "uppercase", color: "#F36AFF"}}>{t.lockupTitle}</span>
          <p style={{margin: "0", fontSize: "calc(14 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>
            <strong style={{color: "#DCD5F6"}}>{t.markRatioTitle}</strong>
            {" "}{t.markRatio}
          </p>
          <p style={{margin: "0", fontSize: "calc(14 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>
            <strong style={{color: "#DCD5F6"}}>{t.gapTitle}</strong>
            {" "}{t.gap}
          </p>
          <p style={{margin: "0", fontSize: "calc(14 * var(--u))", lineHeight: "1.55", color: "#A79FC6"}}>
            <strong style={{color: "#DCD5F6"}}>{t.chamfersTitle}</strong>
            {" "}{t.chamfers}
          </p>
        </div>
      </div>
    </div>
  );
}
