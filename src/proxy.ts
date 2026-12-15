import { NextResponse, type NextRequest } from "next/server";

// "/" has no page of its own: send visitors to the language their browser prefers.
export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept-language") ?? "";
  const locale = /^\s*pt\b/i.test(accept) ? "pt" : "en";
  return NextResponse.redirect(new URL(`/${locale}`, request.url));
}

export const config = { matcher: "/" };
