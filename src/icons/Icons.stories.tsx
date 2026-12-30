import type { ReactNode } from "react";
import { expect } from "storybook/test";
import preview from "#.storybook/preview";

import ArrowIcon from "./ArrowIcon";
import AutoIcon from "./AutoIcon";
import CloseIcon from "./CloseIcon";
import DorkaIcon from "./DorkaIcon";
import MoonIcon from "./MoonIcon";
import ShapeIcon from "./ShapeIcon";
import ShuIcon from "./ShuIcon";
import SunIcon from "./SunIcon";
import type { IconProps } from "./Svg";

const ICONS: [string, (props: IconProps) => ReactNode][] = [
  ["ArrowIcon right", (props) => <ArrowIcon {...props} direction="right" />],
  [
    "ArrowIcon up-right",
    (props) => <ArrowIcon {...props} direction="up-right" />,
  ],
  ["ArrowIcon up", (props) => <ArrowIcon {...props} direction="up" />],
  ["CloseIcon", (props) => <CloseIcon {...props} />],
  ["AutoIcon", (props) => <AutoIcon {...props} />],
  ["SunIcon", (props) => <SunIcon {...props} />],
  ["MoonIcon", (props) => <MoonIcon {...props} />],
  ["ShapeIcon circle", (props) => <ShapeIcon {...props} shape="circle" />],
  ["ShapeIcon ring", (props) => <ShapeIcon {...props} shape="ring" />],
  ["ShapeIcon square", (props) => <ShapeIcon {...props} shape="square" />],
  ["ShapeIcon triangle", (props) => <ShapeIcon {...props} shape="triangle" />],
  ["ShapeIcon cross", (props) => <ShapeIcon {...props} shape="cross" />],
  ["ShapeIcon stripes", (props) => <ShapeIcon {...props} shape="stripes" />],
  ["DorkaIcon", (props) => <DorkaIcon {...props} />],
  ["ShuIcon", (props) => <ShuIcon {...props} />],
];

const COLORS = ["orange", "yellow", "green", "blue", "purple", "pink"];

const PAINTS: Pick<IconProps, "color" | "fill" | "stroke">[] = [
  {},
  { color: "var(--color-blue)" },
  { fill: "var(--color-yellow)" },
  { stroke: "var(--color-orange)" },
  { fill: "var(--color-yellow)", stroke: "var(--color-orange)" },
];

const row = { display: "flex", alignItems: "center", gap: "1.5rem" };

const meta = preview.meta({
  title: "Icons/All icons",
  component: SunIcon,
  tags: ["autodocs"],
  args: { size: 32 },
  argTypes: {
    size: { control: "number" },
    color: { control: "color" },
    fill: { control: "color" },
    stroke: { control: "color" },
    strokeWidth: { control: "number" },
  },
});

/** Change the controls to see each prop on every icon. */
export const All = meta.story({
  render: (args) => (
    <ul
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(10rem, 1fr))",
        gap: "2rem",
        width: "min(48rem, 80vw)",
        listStyle: "none",
        fontSize: "0.75rem",
      }}
    >
      {ICONS.map(([name, render]) => (
        <li
          key={name}
          style={{ display: "grid", justifyItems: "center", gap: "0.75rem" }}
        >
          {render(args)}
          {name}
        </li>
      ))}
    </ul>
  ),
});

/** Without `size`, an icon is as big as the text around it. */
export const Size = meta.story({
  render: () => (
    <div style={row}>
      <span style={{ fontSize: "1rem" }}>
        Text <SunIcon />
      </span>
      <span style={{ fontSize: "2rem" }}>
        Text <SunIcon />
      </span>
      <SunIcon size={48} />
      <SunIcon size="4rem" />
    </div>
  ),
});

/** Without `color`, an icon has the color of the text around it. */
export const Color = meta.story({
  render: ({ size }) => (
    <div style={row}>
      <ShapeIcon shape="cross" size={size} fill="currentColor" />
      {COLORS.map((color) => (
        <ShapeIcon
          key={color}
          shape="cross"
          size={size}
          fill="currentColor"
          color={`var(--color-${color})`}
        />
      ))}
    </div>
  ),
});

/** 1.5 by default on line icons. The line scales with the icon. */
export const StrokeWidth = meta.story({
  render: ({ size }) => (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      {[1, 1.5, 2, 3].map((strokeWidth) => (
        <div key={strokeWidth} style={row}>
          <ArrowIcon size={size} strokeWidth={strokeWidth} />
          <AutoIcon size={size} strokeWidth={strokeWidth} />
          <SunIcon size={size} strokeWidth={strokeWidth} />
          <MoonIcon size={size} strokeWidth={strokeWidth} />
          {strokeWidth}
        </div>
      ))}
    </div>
  ),
});

/** `fill` and `stroke` work as on an `<svg>`, each with its own color. */
export const FillAndStroke = meta.story({
  render: ({ size }) => (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      {PAINTS.map((paint) => (
        <div key={JSON.stringify(paint)} style={row}>
          <SunIcon size={size} {...paint} />
          <MoonIcon size={size} {...paint} />
          <AutoIcon size={size} {...paint} />
          <ShapeIcon size={size} shape="triangle" {...paint} />
          <code>{JSON.stringify(paint)}</code>
        </div>
      ))}
    </div>
  ),
});

/** `title` is for an icon that stands alone. The others are skipped by screen readers. */
export const Named = meta.story({
  args: { title: "Light theme" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("img", { name: "Light theme" })
    ).toBeVisible();
  },
});
