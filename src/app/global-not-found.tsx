import type { Metadata } from "next";
import { getContent } from "@/content";
import { NotFoundView } from "@/components/not-found-view";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 · ${getContent("pt").notFound.title}`,
  robots: { index: false },
};

// The address has no page, so its language comes from its first segment, else from the browser.
const pickLanguage = `(function(){var p=location.pathname,en=/^\\/en(\\/|$)/.test(p)||(!/^\\/pt(\\/|$)/.test(p)&&!/^pt/i.test(navigator.language));if(en)document.documentElement.lang="en";})();`;

/** Any address that matches no page. */
export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`${fontVariables} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
      </head>
      <body>
        <NotFoundView pt={getContent("pt").notFound} en={getContent("en").notFound} />
      </body>
    </html>
  );
}
