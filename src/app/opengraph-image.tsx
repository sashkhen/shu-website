import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import data from "@/constants/data.json";
import { DEFAULT_THEME_VARIANT, THEME_COLORS } from "@/user-preferences/theme";

export const alt = `${data.name}, ${data.position}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// the light page, with the dark page's color as text (redesigned in B6)
const background = THEME_COLORS.light[DEFAULT_THEME_VARIANT];
const foreground = THEME_COLORS.dark[DEFAULT_THEME_VARIANT];

const logo = await readFile(join(process.cwd(), "src/app/icon.svg"), "base64");
const website = new URL(data.contact.website).host;

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        background,
        color: foreground,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
        {/* biome-ignore lint/performance/noImgElement: rendered to a PNG by ImageResponse, next/image doesn't apply */}
        <img
          src={`data:image/svg+xml;base64,${logo}`}
          width={220}
          height={220}
          alt=""
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 76, fontWeight: 700 }}>{data.name}</div>
          <div style={{ fontSize: 44 }}>{data.position}</div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 96,
          bottom: 72,
          fontSize: 36,
        }}
      >
        {website}
      </div>
    </div>,
    size
  );
}
