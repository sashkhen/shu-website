import Svg, { type IconProps } from "./Svg";

export type Shape = "circle" | "square" | "triangle" | "cross";

export type ShapeIconProps = IconProps & {
  shape: Shape;
};

// inset by half the default line, so the outline ends at the edge of the box
const PATHS: Record<Shape, string> = {
  circle: "M8 .75a7.25 7.25 0 1 0 0 14.5A7.25 7.25 0 1 0 8 .75Z",
  square: "M.75 .75h14.5v14.5H.75Z",
  triangle: "M8 2.57 14.7 14.18H1.3Z",
  cross: "M6.25 .75h3.5v5.5h5.5v3.5h-5.5v5.5h-3.5v-5.5H.75v-3.5h5.5Z",
};

const ShapeIcon: React.FC<ShapeIconProps> = ({
  shape,
  stroke = "currentColor",
  strokeWidth = 1.5,
  ...props
}) => {
  return (
    <Svg
      viewBox="0 0 16 16"
      stroke={stroke}
      strokeWidth={strokeWidth}
      {...props}
    >
      <path d={PATHS[shape]} />
    </Svg>
  );
};

export default ShapeIcon;
