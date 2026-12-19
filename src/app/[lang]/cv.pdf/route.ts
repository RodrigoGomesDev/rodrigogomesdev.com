import { hasLocale, locales } from "@/content";
import { renderCv } from "@/lib/cv";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

async function cvFor(lang: Promise<string>) {
  "use cache";
  const value = await lang;
  if (!hasLocale(value)) return null;
  return new Uint8Array(await renderCv(value));
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/cv.pdf">) {
  const pdf = await cvFor(params.then((p) => p.lang));
  if (!pdf) return new Response("Not found", { status: 404 });
  const lang = (await params).lang;
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="Rodrigo-Gomes-CV-${lang}.pdf"`,
    },
  });
}
