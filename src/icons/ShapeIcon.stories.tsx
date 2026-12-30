import preview from "#.storybook/preview";

import ShapeIcon, { type Shape, type ShapeIconProps } from "./ShapeIcon";

const SHAPES: Shape[] = [
  "circle",
  "ring",
  "square",
  "triangle",
  "cross",
  "stripes",
];

const COLORS = ["orange", "yellow", "green", "blue", "purple", "pink"];

const meta = preview.meta({
  title: "Icons/ShapeIcon",
  component: ShapeIcon,
  tags: ["autodocs"],
  args: { shape: "circle", size: 48, color: "var(--color-orange)" },
  argTypes: {
    size: { control: "number" },
    fill: { control: "color" },
    stroke: { control: "color" },
    strokeWidth: { control: "number" },
  },
});

export const Default = meta.story({});

const renderShapes = (props: Omit<ShapeIconProps, "shape">) => (
  <div style={{ display: "grid", gap: "1.5rem", fontSize: "0.75rem" }}>
    {SHAPES.map((shape) => (
      <div
        key={shape}
        style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
      >
        <span style={{ width: "5rem" }}>{shape}</span>
        {COLORS.map((color) => (
          <ShapeIcon
            key={color}
            {...props}
            shape={shape}
            color={`var(--color-${color})`}
          />
        ))}
      </div>
    ))}
  </div>
);

/** Every `shape`, in every shape color. */
export const Outline = meta.story({
  render: ({ size }) => renderShapes({ size }),
});

/** With `fill="currentColor"`, as the site uses them. */
export const Solid = meta.story({
  render: ({ size }) => renderShapes({ size, fill: "currentColor" }),
});
