import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import data from "@/constants/data.json";
import { DEFAULT_THEME_VARIANT, THEME_COLORS } from "@/user-preferences/theme";

export const alt = `${data.name}, ${data.position.toLowerCase()}: "hi, my name is Sasha" in big blue letters among colorful shapes.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The hero, light theme. Colors mirror globals.css.
const PAGE = THEME_COLORS.light[DEFAULT_THEME_VARIANT];
const INK = "#1f1b16";
const MUTED = "#5e5648";
const BLUE = "#2b44d6";
const SHAPE = {
  orange: "#ff6a2b",
  yellow: "#ffc21a",
  green: "#1f9e6e",
  blue: "#2b44d6",
  pink: "#ff8fb1",
  purple: "#7b4fd6",
};

// literal paths: a variable one makes the build trace the whole project
const [anton, mono, logo] = await Promise.all([
  readFile(join(process.cwd(), "src/assets/fonts/og/Anton-Regular-latin.woff")),
  readFile(
    join(process.cwd(), "src/assets/fonts/og/JetBrainsMono-Regular-latin.woff")
  ),
  readFile(join(process.cwd(), "src/app/icon.svg")),
]);
const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;
const website = new URL(data.contact.website).host;

// Dorka, 7×6 pixels of 15: 1 = body, 2 = nose (page color), 0 = empty
const PX = 15;
const DORKA = ["1000001", "1100011", "1111111", "1011101", "1112111", "0111110"]
  .flatMap((row, y) => [...row].map((v, x) => ({ v, x, y })))
  .filter(({ v }) => v !== "0")
  .map(({ v, x, y }) => ({
    id: `${x},${y}`,
    x: x * PX,
    y: y * PX,
    fill: v === "1" ? SHAPE.orange : PAGE,
  }));

type ShapeProps = {
  left: number;
  top: number;
  width: number;
  height: number;
  rotate: number;
  viewBox: string;
  children: React.ReactNode;
};

const Shape = ({
  left,
  top,
  width,
  height,
  rotate,
  viewBox,
  children,
}: ShapeProps) => (
  <svg
    width={width}
    height={height}
    viewBox={viewBox}
    aria-hidden="true"
    style={{
      position: "absolute",
      left,
      top,
      transform: `rotate(${rotate}deg)`,
    }}
  >
    {children}
  </svg>
);

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: PAGE,
        color: INK,
        fontFamily: "JetBrains Mono",
      }}
    >
      {/* header line, like the site's */}
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 48,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 22,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {/* biome-ignore lint/performance/noImgElement: rendered to a PNG by ImageResponse, next/image doesn't apply */}
        <img src={logoSrc} width={44} height={44} alt="" />
        <span>{website}</span>
      </div>

      {/* name */}
      <div
        style={{
          position: "absolute",
          left: 176,
          top: 136,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <span style={{ fontSize: 28, marginLeft: 8, marginBottom: 16 }}>
          hi, my name is
        </span>
        <span
          style={{
            fontFamily: "Anton",
            fontSize: 250,
            lineHeight: 0.86,
            textTransform: "uppercase",
            color: BLUE,
          }}
        >
          Sasha
        </span>
        <span
          style={{
            marginTop: 32,
            marginLeft: 8,
            display: "flex",
            flexDirection: "column",
            fontSize: 22,
            lineHeight: 1.6,
            color: MUTED,
          }}
        >
          <span>Building web apps</span>
          <span>people use every day.</span>
        </span>
      </div>

      {/* Dorka */}
      <svg
        width={105}
        height={90}
        viewBox="0 0 105 90"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 780,
          top: 230,
          transform: "rotate(-4deg)",
        }}
      >
        {DORKA.map((p) => (
          <rect
            key={p.id}
            x={p.x}
            y={p.y}
            width={PX}
            height={PX}
            fill={p.fill}
          />
        ))}
      </svg>

      {/* label: the bar turns −3°, its text −1° */}
      <div
        style={{
          position: "absolute",
          right: 136,
          top: 418,
          display: "flex",
          padding: "6px 0",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 40,
            right: -32,
            background: SHAPE.yellow,
            transform: "rotate(-3deg)",
          }}
        />
        <span
          style={{
            fontFamily: "Anton",
            fontSize: 84,
            lineHeight: 1,
            textTransform: "uppercase",
            transform: "rotate(-1deg)",
          }}
        >
          Front-end dev
        </span>
      </div>

      {/* shapes */}
      <Shape
        left={60}
        top={176}
        width={64}
        height={64}
        rotate={14}
        viewBox="0 0 80 80"
      >
        <rect x="4" y="4" width="72" height="72" fill={SHAPE.pink} />
      </Shape>
      <Shape
        left={1000}
        top={112}
        width={104}
        height={104}
        rotate={0}
        viewBox="0 0 150 150"
      >
        <path
          d="M75 5a70 70 0 1 0 0.01 0Z M75 45a30 30 0 1 1 -0.01 0Z"
          fill={SHAPE.purple}
          fillRule="evenodd"
        />
      </Shape>
      <Shape
        left={52}
        top={400}
        width={84}
        height={84}
        rotate={-10}
        viewBox="0 0 140 140"
      >
        <path d="M50 5h40v45h45v40H90v45H50V90H5V50h45Z" fill={SHAPE.green} />
      </Shape>
      <Shape
        left={1064}
        top={286}
        width={84}
        height={78}
        rotate={-8}
        viewBox="0 0 100 92"
      >
        <path d="M50 4 96 88H4Z" fill={SHAPE.yellow} />
      </Shape>
      <Shape
        left={300}
        top={530}
        width={120}
        height={86}
        rotate={-6}
        viewBox="0 0 180 130"
      >
        <g fill={SHAPE.blue}>
          <rect x="0" y="0" width="110" height="22" />
          <rect x="20" y="36" width="110" height="22" />
          <rect x="40" y="72" width="110" height="22" />
          <rect x="60" y="108" width="110" height="22" />
        </g>
      </Shape>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Anton", data: anton, style: "normal", weight: 400 },
        { name: "JetBrains Mono", data: mono, style: "normal", weight: 400 },
      ],
    }
  );
}
