import { NextResponse, type NextRequest } from "next/server";

const preferred = (request: NextRequest) => (/^\s*pt\b/i.test(request.headers.get("accept-language") ?? "") ? "pt" : "en");

export function proxy(request: NextRequest) {
  const locale = preferred(request);
  // "/" has no page of its own: send visitors to the language their browser prefers.
  if (request.nextUrl.pathname === "/") return NextResponse.redirect(new URL(`/${locale}`, request.url));
  // Any other path outside /pt and /en does not exist: show the 404 page.
  return NextResponse.rewrite(new URL(`/${locale}/_not-found`, request.url));
}

// "/" and paths that are not under a language, Next's own files or a file with an extension.
export const config = { matcher: ["/", "/((?!pt(?:/|$)|en(?:/|$)|_next/|_vercel/|.*\\..*).+)"] };
