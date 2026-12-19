import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getContent, hasLocale, siteUrl } from "@/content";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = "Rodrigo Gomes";

const fontDir = join(process.cwd(), "src/assets/fonts");
const [interRegular, interSemiBold, mono] = await Promise.all([
  readFile(join(fontDir, "Inter-Regular.woff")),
  readFile(join(fontDir, "Inter-SemiBold.woff")),
  readFile(join(fontDir, "JetBrainsMono-Regular.woff")),
]);

// Dot grid as an SVG pattern (satori does not tile radial gradients reliably).
const dotGrid =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ogSize.width}" height="${ogSize.height}">` +
      `<defs><pattern id="d" width="24" height="24" patternUnits="userSpaceOnUse">` +
      `<circle cx="12" cy="12" r="1.3" fill="#2c2c2c"/></pattern></defs>` +
      `<rect width="100%" height="100%" fill="url(#d)"/></svg>`,
  );

/** Social card shared by opengraph-image and twitter-image: graphite card on a dot grid. */
export async function renderOgImage(lang: string) {
  const { hero } = getContent(hasLocale(lang) ? lang : "en");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 56,
          background: "#070707",
          backgroundImage: `url("${dotGrid}")`,
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 64px",
            border: "1px solid #1f1f1f",
            borderRadius: 28,
            background: "rgba(15, 15, 15, 0.86)",
          }}
        >
          <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 22, color: "#777" }}>
            <span style={{ color: "#3a3a3a", marginRight: 12 }}>{"//"}</span>
            rodrigogomesdev
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 104, fontWeight: 600, letterSpacing: -3, color: "#e8e8e8", lineHeight: 1.05 }}>
              Rodrigo Gomes
            </div>
            <div style={{ marginTop: 24, fontFamily: "JetBrains Mono", fontSize: 30, color: "#aaaaaa" }}>
              {hero.role}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "JetBrains Mono",
              fontSize: 22,
              color: "#777",
            }}
          >
            <span>{siteUrl.replace(/^https:\/\//, "")}</span>
            <span>{hero.location}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Inter", data: interRegular, weight: 400, style: "normal" },
        { name: "Inter", data: interSemiBold, weight: 600, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
