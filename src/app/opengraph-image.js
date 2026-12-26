import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Abdi Guna Setiawan, front-end web developer in Medan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Cached so the image can be generated once, at build time.
async function readPortrait() {
  "use cache";
  return readFile(join(process.cwd(), "src/assets/abdi-portrait.png"), "base64");
}

export default async function Image() {
  const portrait = await readPortrait();

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#191919", color: "#f3f3f3", padding: "0 90px" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ fontSize: 68, letterSpacing: "-0.04em", lineHeight: 1.1 }}>Abdi Guna Setiawan</div>
          <div style={{ marginTop: 24, fontSize: 32, color: "#a6a6a6", lineHeight: 1.35 }}>Front-end web developer in Medan, Indonesia</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={`data:image/png;base64,${portrait}`} width={448} height={520} style={{ position: "absolute", right: 60, bottom: 0 }} />
      </div>
    ),
    size,
  );
}
